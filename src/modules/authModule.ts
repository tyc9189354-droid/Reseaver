/**
 * Reseaver - 使用者認證、Google GIS SSO、個人雲端狀態與 API Key 管理模組
 */
import {
  STORAGE_KEY_GMAIL,
  STORAGE_KEY_GD_CLIENT_ID,
  STORAGE_KEY_GEMINI_KEY,
  STORAGE_KEY_AUTO_SYNC,
} from '../config/constants';
import { AuthService } from '../services/authService';
import { StorageService } from '../services/storageService';
import { isOwnerAdminUser, hashUserPassword } from '../utils/helpers';
import { showToast } from '../utils/toast';
import { applyDeviceEnvironment, getCurrentDeviceRole } from './navigation';
import {
  initGmailPeer,
  getGmailChannelHash,
  setupPeerEvents,
  getPeerInstance,
  setPeerInstance,
  setActiveSyncConn,
  checkAndSyncFromCloud,
  updateCloudSyncStatusUI,
} from './syncModule';
import { updatePaperApiKeyBadge } from './paperCapsuleModule';

let currentAuthTab: 'login' | 'register' = 'login';

/**
 * 更新頂端列帳號資訊 (訪客模式 vs 雲端已登入模式)
 */
export function updateHeaderAccountUI(): void {
  const email = StorageService.getGmail();
  const guestLabel = '本地安全儲存';

  const authGuestView = document.getElementById('authGuestView');
  const authUserView = document.getElementById('authUserView');
  const guestStorageDeviceLabel = document.getElementById('guestStorageDeviceLabel');

  if (guestStorageDeviceLabel) {
    guestStorageDeviceLabel.textContent = guestLabel;
  }

  if (email && email.trim()) {
    // 已登入狀態
    if (authGuestView) authGuestView.classList.add('hidden');
    if (authUserView) authUserView.classList.remove('hidden');

    const users = AuthService.getStoredUsers();
    const user: any = users[email] || {};

    const nameDisplay = document.getElementById('authUserNameDisplay');
    const avatarBadge = document.getElementById('authUserAvatarBadge');
    if (nameDisplay) nameDisplay.textContent = email;
    if (avatarBadge) {
      if (user.picture) {
        avatarBadge.innerHTML = `<img src="${user.picture}" class="w-full h-full rounded-full object-cover">`;
      } else {
        avatarBadge.textContent = email.charAt(0).toUpperCase();
      }
    }

    const profEmail = document.getElementById('profileEmailDisplay');
    const profAvatar = document.getElementById('profileBigAvatar');
    if (profEmail) profEmail.textContent = email;
    if (profAvatar) {
      if (user.picture) {
        profAvatar.innerHTML = `<img src="${user.picture}" class="w-full h-full rounded-2xl object-cover">`;
      } else {
        profAvatar.textContent = email.charAt(0).toUpperCase();
      }
    }

    const sidebarDot = document.getElementById('sidebarSyncDot');
    const sidebarDesc = document.getElementById('sidebarSyncStatusText');
    if (sidebarDot) sidebarDot.className = 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse';
    if (sidebarDesc) sidebarDesc.textContent = `🟢 個人雲端：${email}`;
  } else {
    // 訪客模式 (未綁定 Gmail，資料存本機/手機)
    if (authGuestView) authGuestView.classList.remove('hidden');
    if (authUserView) authUserView.classList.add('hidden');

    const sidebarDot = document.getElementById('sidebarSyncDot');
    const sidebarDesc = document.getElementById('sidebarSyncStatusText');
    if (sidebarDot) sidebarDot.className = 'w-2 h-2 rounded-full bg-slate-400';
    if (sidebarDesc) sidebarDesc.textContent = '本地安全儲存 · 點擊可連動雲端';
  }

  updatePersonalCloudStats();
  updatePaperApiKeyBadge();
  updateCloudSyncStatusUI();
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

/**
 * 更新個人雲端統計資訊
 */
export function updatePersonalCloudStats(): void {
  const logs = StorageService.getLogs().length;
  const meets = StorageService.getMeetings().length;
  const papers = StorageService.getPapers().length;
  const labs = StorageService.getLabLogs().length;
  const statsStr = `已記錄 ${logs} 則打卡 · ${meets} 個會議 · ${papers} 篇論文 · ${labs} 條實驗`;

  const statsEl = document.getElementById('personalCloudStats');
  if (statsEl) statsEl.textContent = statsStr;

  const profStats = document.getElementById('profileCloudStats');
  if (profStats) profStats.textContent = statsStr;
}

/**
 * 切換登入 / 註冊分頁
 */
export function switchAuthTab(tab: 'login' | 'register'): void {
  currentAuthTab = tab;
  const loginForm = document.getElementById('authFormLogin');
  const registerForm = document.getElementById('authFormRegister');
  const loginBtn = document.getElementById('authTabBtn-login');
  const registerBtn = document.getElementById('authTabBtn-register');
  const title = document.getElementById('authModalTitle');

  if (tab === 'login') {
    if (loginForm) loginForm.classList.remove('hidden');
    if (registerForm) registerForm.classList.add('hidden');
    if (loginBtn) {
      loginBtn.className =
        'flex-1 py-1.5 rounded-lg text-white bg-indigo-600 font-bold transition flex items-center justify-center gap-1';
    }
    if (registerBtn) {
      registerBtn.className =
        'flex-1 py-1.5 rounded-lg text-slate-400 hover:text-white transition flex items-center justify-center gap-1';
    }
    if (title) title.textContent = '登入 Reseaver 研究救星';
    setTimeout(() => {
      const input = document.getElementById('loginAccountInput') as HTMLInputElement | null;
      input?.focus();
    }, 50);
  } else {
    if (loginForm) loginForm.classList.add('hidden');
    if (registerForm) registerForm.classList.remove('hidden');
    if (loginBtn) {
      loginBtn.className =
        'flex-1 py-1.5 rounded-lg text-slate-400 hover:text-white transition flex items-center justify-center gap-1';
    }
    if (registerBtn) {
      registerBtn.className =
        'flex-1 py-1.5 rounded-lg text-white bg-indigo-600 font-bold transition flex items-center justify-center gap-1';
    }
    if (title) title.textContent = '註冊 Reseaver 新帳號';
    setTimeout(() => {
      const input = document.getElementById('registerAccountInput') as HTMLInputElement | null;
      input?.focus();
    }, 50);
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

/**
 * 密碼顯示/隱藏切換
 */
export function togglePasswordVisibility(inputId: string, btn?: HTMLElement): void {
  const input = document.getElementById(inputId) as HTMLInputElement | null;
  if (!input) return;
  const isPass = input.type === 'password';
  input.type = isPass ? 'text' : 'password';
  if (btn) {
    btn.innerHTML = isPass
      ? '<i data-lucide="eye-off" class="w-4 h-4"></i>'
      : '<i data-lucide="eye" class="w-4 h-4"></i>';
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

/**
 * 開啟登入彈窗
 */
export function openLoginModal(): void {
  const modal = document.getElementById('loginModal');
  if (modal) {
    modal.classList.remove('hidden');
    switchAuthTab('login');
    const input = document.getElementById('loginAccountInput') as HTMLInputElement | null;
    if (input) {
      input.value = StorageService.getGmail() || '';
      setTimeout(() => input.focus(), 50);
    }
    // 安靜預載 Google 憑證服務（triggerPrompt = false，絕不主動彈窗打擾使用者）
    initGoogleIdentityServices(false);
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

/**
 * 關閉登入彈窗
 */
export function closeLoginModal(): void {
  document.getElementById('loginModal')?.classList.add('hidden');
}

/**
 * 處理帳號密碼登入
 */
export async function handleAccountLogin(event?: Event): Promise<void> {
  if (event) event.preventDefault();
  const accountInput = document.getElementById('loginAccountInput') as HTMLInputElement | null;
  const passInput = document.getElementById('loginPasswordInput') as HTMLInputElement | null;

  const account = accountInput ? accountInput.value.trim().toLowerCase() : '';
  const password = passInput ? passInput.value : '';

  if (!account) return showToast('請輸入帳號或電子信箱！');
  if (!password) return showToast('請輸入密碼！');

  const users = AuthService.getStoredUsers();
  const user = users[account];

  if (!user) {
    // 若該帳號尚未在本地註冊，自動切換至註冊分頁並帶入帳號密碼
    const registerAccountInput = document.getElementById('registerAccountInput') as HTMLInputElement | null;
    const registerPassInput = document.getElementById('registerPasswordInput') as HTMLInputElement | null;
    if (registerAccountInput) registerAccountInput.value = account;
    if (registerPassInput) registerPassInput.value = password;
    switchAuthTab('register');
    return showToast('未找到該帳號，已自動為您切換至「註冊新帳號」！');
  }

  const passHash = await hashUserPassword(password);
  if (user.passwordHash !== passHash) {
    return showToast('❌ 密碼錯誤，請重新確認！');
  }

  // 登入成功
  user.lastLoginAt = new Date().toISOString();
  AuthService.saveStoredUsers(users);

  StorageService.setGmail(account);
  initGmailPeer(account);
  updateHeaderAccountUI();
  closeLoginModal();
  showToast(`🎉 登入成功！歡迎回來，${account}`);
  checkAndSyncFromCloud(false);
}

/**
 * 處理帳號密碼註冊
 */
export async function handleAccountRegister(event?: Event): Promise<void> {
  if (event) event.preventDefault();
  const accountInput = document.getElementById('registerAccountInput') as HTMLInputElement | null;
  const passInput = document.getElementById('registerPasswordInput') as HTMLInputElement | null;
  const confirmPassInput = document.getElementById('registerConfirmPasswordInput') as HTMLInputElement | null;

  const account = accountInput ? accountInput.value.trim().toLowerCase() : '';
  const password = passInput ? passInput.value : '';
  const confirmPassword = confirmPassInput ? confirmPassInput.value : '';

  if (!account) return showToast('請輸入帳號或電子信箱！');
  if (password.length < 6) return showToast('密碼長度至少需 6 個字元！');
  if (password !== confirmPassword) return showToast('兩次密碼輸入不一致，請重新檢查！');

  const users = AuthService.getStoredUsers();
  if (users[account]) {
    showToast('該帳號已經註冊過，已自動為您切換至登入！');
    const loginAccountInput = document.getElementById('loginAccountInput') as HTMLInputElement | null;
    if (loginAccountInput) loginAccountInput.value = account;
    switchAuthTab('login');
    return;
  }

  const passHash = await hashUserPassword(password);
  users[account] = {
    passwordHash: passHash,
    provider: 'local',
    createdAt: new Date().toISOString(),
    lastLoginAt: new Date().toISOString(),
  };
  AuthService.saveStoredUsers(users);

  // 自動完成登入
  StorageService.setGmail(account);
  initGmailPeer(account);
  updateHeaderAccountUI();
  closeLoginModal();
  showToast(`🎉 註冊成功！已自動為您登入：${account}`);
}

export function handleEmailLoginSubmit(event: Event): void {
  handleAccountLogin(event);
}

/**
 * 初始化 Google Identity Services (GIS)
 */
export function initGoogleIdentityServices(triggerPrompt: boolean = false): void {
  const clientId = StorageService.getGoogleClientId();
  if (!clientId) return;

  if (typeof google === 'undefined' || !google.accounts || !google.accounts.id) {
    setTimeout(() => initGoogleIdentityServices(triggerPrompt), 300);
    return;
  }

  try {
    google.accounts.id.initialize({
      client_id: clientId,
      callback: handleGoogleCredentialResponse,
      auto_select: false,
      cancel_on_tap_outside: true,
    });

    const btnDiv = document.getElementById('googleNativeButtonDiv');
    const customBtn = document.getElementById('googleCustomSignInBtn');
    if (btnDiv) {
      btnDiv.innerHTML = '';
      google.accounts.id.renderButton(btnDiv, {
        theme: 'outline',
        size: 'large',
        type: 'standard',
        shape: 'pill',
        text: 'continue_with',
        logo_alignment: 'left',
        width: 320,
      });
      if (customBtn) customBtn.classList.add('hidden');
    }

    const currentEmail = StorageService.getGmail();
    if (triggerPrompt && !currentEmail) {
      google.accounts.id.prompt((notification: any) => {
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          console.log(
            '[Google GIS One-Tap Prompt]',
            notification.getNotDisplayedReason() || notification.getSkippedReason()
          );
        }
      });
    }
  } catch (err) {
    console.warn('[Google GIS Init]', err);
  }
}

/**
 * Google 憑證回調
 */
export function handleGoogleCredentialResponse(response: any): void {
  if (!response || !response.credential) return;
  try {
    const payload = decodeJwtResponse(response.credential);
    if (payload && payload.email) {
      applyGoogleLoginSuccess(payload.email, payload.name, payload.picture);
      closeLoginModal();
      closeGoogleOAuthSetupModal();
    }
  } catch (e) {
    console.warn('Failed to parse Google JWT credential:', e);
  }
}

export function decodeJwtResponse(token: string): any {
  return AuthService.decodeJwtResponse(token);
}

/**
 * 觸發 Google SSO 登入
 */
export function loginWithGoogleSSO(): void {
  const clientId = StorageService.getGoogleClientId();

  if (clientId) {
    if (typeof google !== 'undefined' && google.accounts && google.accounts.id) {
      initGoogleIdentityServices(false);
      google.accounts.id.prompt((notification: any) => {
        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          console.log('[Google Prompt]', notification.getNotDisplayedReason() || notification.getSkippedReason());
        }
      });
      return;
    }
  }

  openGoogleOAuthSetupModal();
}

/**
 * Google OAuth 設定引導 Modal
 */
export function openGoogleOAuthSetupModal(): void {
  closeLoginModal();
  const modal = document.getElementById('googleOAuthSetupModal');
  if (modal) {
    modal.classList.remove('hidden');
    const originText = document.getElementById('currentOriginText');
    if (originText) {
      originText.textContent = window.location.origin;
    }
    const input = document.getElementById('setupGoogleClientIdInput') as HTMLInputElement | null;
    if (input) {
      input.value = StorageService.getGoogleClientId() || '';
      setTimeout(() => input.focus(), 50);
    }
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function closeGoogleOAuthSetupModal(): void {
  document.getElementById('googleOAuthSetupModal')?.classList.add('hidden');
}

export function copyCurrentOrigin(): void {
  const origin = window.location.origin;
  navigator.clipboard
    .writeText(origin)
    .then(() => {
      showToast('已複製網址來源：' + origin);
    })
    .catch(() => {
      showToast(origin);
    });
}

export function handleSaveGoogleClientId(event?: Event): void {
  if (event) event.preventDefault();
  const input = document.getElementById('setupGoogleClientIdInput') as HTMLInputElement | null;
  const clientId = input ? input.value.trim() : '';
  if (!clientId || !clientId.includes('.apps.googleusercontent.com')) {
    return showToast('請輸入正確的 Google Client ID (需含 .apps.googleusercontent.com)！');
  }

  localStorage.setItem(STORAGE_KEY_GD_CLIENT_ID, clientId);
  closeGoogleOAuthSetupModal();
  showToast('🎉 Google Client ID 儲存成功！正在啟動 Google 原生帳號選擇器...');

  initGoogleIdentityServices(false);
  openLoginModal();
}

export function applyGoogleLoginSuccess(email: string, name?: string, picture?: string): void {
  AuthService.applyGoogleLoginSuccess(email, name, picture);
  initGmailPeer(email);
  updateHeaderAccountUI();
  showToast(`🎉 Google 帳戶登入成功！已連線：${email}`);
  checkAndSyncFromCloud(false);
}

export function setupGoogleOAuthClientId(): void {
  openGoogleOAuthSetupModal();
}

/**
 * 個人資料設定與跨裝置同步 Modal
 */
export function openUserProfileModal(): void {
  const modal = document.getElementById('userProfileModal');
  if (!modal) return;
  modal.classList.remove('hidden');

  const email = StorageService.getGmail() || '';
  const profEmail = document.getElementById('profileEmailDisplay');
  const profAvatar = document.getElementById('profileBigAvatar');
  if (profEmail) profEmail.textContent = email || '未登入訪客';
  if (profAvatar) profAvatar.textContent = email ? email.charAt(0).toUpperCase() : 'G';

  const autoSyncSaved = localStorage.getItem(STORAGE_KEY_AUTO_SYNC);
  const autoSyncCheck = document.getElementById('profileAutoSyncCheck') as HTMLInputElement | null;
  if (autoSyncCheck) autoSyncCheck.checked = autoSyncSaved !== 'false';

  applyDeviceEnvironment();
  updatePersonalCloudStats();
  updatePaperApiKeyBadge();
  updateCloudSyncStatusUI();
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function closeUserProfileModal(): void {
  document.getElementById('userProfileModal')?.classList.add('hidden');
}

export function handleUserLogout(): void {
  if (
    confirm(
      '確定要登出帳號並切換為訪客模式嗎？\n您的本地研究資料仍會安全保存在本機中，不會被刪除。'
    )
  ) {
    AuthService.logout();
    const peer = getPeerInstance();
    if (peer) {
      try {
        peer.destroy();
      } catch {}
      setPeerInstance(null);
    }
    closeUserProfileModal();
    updateHeaderAccountUI();
    showToast('已登出帳號，目前處於訪客本地儲存模式');
  }
}

export async function triggerProfileDirectSync(): Promise<void> {
  const email = StorageService.getGmail();
  if (!email) {
    closeUserProfileModal();
    openLoginModal();
    return showToast('請先登入 Gmail 帳號以啟用跨裝置同步！');
  }

  const role = getCurrentDeviceRole();
  const targetRole = role === 'mob' ? 'pc' : 'mob';
  const hash = await getGmailChannelHash(email);
  const targetId = `res-gm-${hash}-${targetRole}`;

  const btn = document.getElementById('profileSyncBtn') as HTMLButtonElement | null;
  const btnText = document.getElementById('profileSyncBtnText');
  const origText = '⚡ 立即跨裝置同步';
  if (btnText) btnText.textContent = '跨裝置連線同步中...';
  if (btn) btn.disabled = true;

  showToast('正在與雲端及跨裝置比對版本並同步...');
  checkAndSyncFromCloud(false);

  let peer = getPeerInstance();
  if (!peer || peer.destroyed) {
    await initGmailPeer(email);
    peer = getPeerInstance();
  }

  if (!peer) {
    if (btnText) btnText.textContent = origText;
    if (btn) btn.disabled = false;
    return showToast('Peer 連線初始化失敗，請檢查網路連線！');
  }

  try {
    const conn = peer.connect(targetId);
    setActiveSyncConn(conn);
    setupPeerEvents(conn);

    let resolved = false;
    conn.on('open', () => {
      resolved = true;
      if (btnText) btnText.textContent = origText;
      if (btn) btn.disabled = false;
      showToast('🎉 成功連線另一端裝置，已完成雙向即時同步！');
      updatePersonalCloudStats();
      updatePaperApiKeyBadge();
    });

    setTimeout(() => {
      if (!resolved) {
        if (btnText) btnText.textContent = origText;
        if (btn) btn.disabled = false;
        showToast('未連上對端。請確認您的另一端裝置也同時打開了 Reseaver！');
      }
    }, 5000);
  } catch (err: any) {
    if (btnText) btnText.textContent = origText;
    if (btn) btn.disabled = false;
    showToast('連線失敗：' + (err?.message || err));
  }
}

export function bindGmailAccount(): void {
  const email = StorageService.getGmail();
  if (email) {
    initGmailPeer(email);
  }
}

/**
 * Gemini API Key 設定彈窗控制
 */
export function openGeminiApiKeyModal(): void {
  const input = document.getElementById('geminiApiKeyInput') as HTMLInputElement | null;
  if (input) input.value = localStorage.getItem(STORAGE_KEY_GEMINI_KEY) || '';
  const modal = document.getElementById('geminiApiKeyModal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.style.zIndex = '9999';
  }

  // 檢查是否為擁有者，若是則展示擁有者專屬尊榮橫幅
  const ownerBanner = document.getElementById('geminiOwnerBanner');
  if (ownerBanner) {
    if (isOwnerAdminUser()) {
      ownerBanner.classList.remove('hidden');
    } else {
      ownerBanner.classList.add('hidden');
    }
  }

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function closeGeminiApiKeyModal(): void {
  document.getElementById('geminiApiKeyModal')?.classList.add('hidden');
}

export function handleSaveGeminiApiKey(e: Event): void {
  e.preventDefault();
  const input = document.getElementById('geminiApiKeyInput') as HTMLInputElement | null;
  const key = input?.value.trim() || '';
  if (key) {
    localStorage.setItem(STORAGE_KEY_GEMINI_KEY, key);
    showToast('🔑 Gemini API Key 已成功儲存');
  } else {
    localStorage.removeItem(STORAGE_KEY_GEMINI_KEY);
    showToast('已清除 API Key，將使用內建離線學術語義引擎');
  }
  updatePaperApiKeyBadge();
  closeGeminiApiKeyModal();
}

export function clearGeminiApiKey(): void {
  localStorage.removeItem(STORAGE_KEY_GEMINI_KEY);
  const input = document.getElementById('geminiApiKeyInput') as HTMLInputElement | null;
  if (input) input.value = '';
  updatePaperApiKeyBadge();
  showToast('已清除 Gemini API Key');
}
