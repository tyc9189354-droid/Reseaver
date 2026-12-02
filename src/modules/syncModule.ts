import { ReseaverSyncPayload } from '../types';
import { StorageService } from '../services/storageService';
import { SyncService } from '../services/syncService';
import { currentDeviceRole, applyDeviceEnvironment } from './navigation';
import { showToast } from '../utils/toast';
import {
  STORAGE_KEY_GMAIL,
  STORAGE_KEY_DEVICE_ROLE,
  STORAGE_KEY_LOGS,
  STORAGE_KEY_MEETINGS,
  STORAGE_KEY_ACTIVE_MEETING,
  STORAGE_KEY_PAPERS,
  STORAGE_KEY_LABLOGS,
  STORAGE_KEY_ADMIN_SOPS,
  STORAGE_KEY_ADMIN_SNIPPETS,
  STORAGE_KEY_MINUTES,
  STORAGE_KEY_GH_TOKEN,
  STORAGE_KEY_GH_GIST_ID,
  STORAGE_KEY_GD_TOKEN,
  STORAGE_KEY_AUTO_SYNC,
  STORAGE_KEY_LOCAL_UPDATED_AT,
  STORAGE_KEY_CLOUD_LAST_SYNC,
} from '../config/constants';

export let currentGmail = '';
export let activeSyncConn: any = null;
export let peerInstance: any = null;
export let myPeerId: string | null = null;
export let googleDriveAccessToken =
  typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY_GD_TOKEN) || null : null;

export function getPeerInstance(): any {
  return peerInstance;
}
export function setPeerInstance(instance: any): void {
  peerInstance = instance;
}
export function setActiveSyncConn(conn: any): void {
  activeSyncConn = conn;
}

export function getAutoDeviceRole(): 'mob' | 'pc' {
  const isMob = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(
    navigator.userAgent
  );
  return isMob ? 'mob' : 'pc';
}

export function getCurrentDeviceRole(): 'mob' | 'pc' {
  return (localStorage.getItem(STORAGE_KEY_DEVICE_ROLE) as 'mob' | 'pc') || getAutoDeviceRole();
}

export function setDeviceRole(role: 'mob' | 'pc'): void {
  localStorage.setItem(STORAGE_KEY_DEVICE_ROLE, role);
  applyDeviceEnvironment();
  if (currentGmail) {
    initGmailPeer(currentGmail);
  }
  showToast(`已切換目前裝置身分為：${role === 'mob' ? '📱 手機端' : '💻 電腦端'}`);
}

export function updateDeviceRoleButtons(): void {
  const role = getCurrentDeviceRole();
  const mobBtn = document.getElementById('roleBtn-mob');
  const pcBtn = document.getElementById('roleBtn-pc');
  if (mobBtn && pcBtn) {
    if (role === 'mob') {
      mobBtn.className = 'px-2 py-0.5 rounded text-white bg-indigo-600 font-bold transition';
      pcBtn.className = 'px-2 py-0.5 rounded text-slate-400 hover:text-white transition';
    } else {
      pcBtn.className = 'px-2 py-0.5 rounded text-white bg-indigo-600 font-bold transition';
      mobBtn.className = 'px-2 py-0.5 rounded text-slate-400 hover:text-white transition';
    }
  }
}

export async function getGmailChannelHash(email: string): Promise<string> {
  if (!email) return '';
  const clean = email.trim().toLowerCase();
  try {
    const enc = new TextEncoder().encode(clean);
    const buf = await crypto.subtle.digest('SHA-256', enc);
    const hashArr = Array.from(new Uint8Array(buf));
    return hashArr
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
      .slice(0, 12);
  } catch (e) {
    let h = 0;
    for (let i = 0; i < clean.length; i++) {
      h = (h << 5) - h + clean.charCodeAt(i);
      h |= 0;
    }
    return Math.abs(h).toString(36).padStart(8, '0').slice(0, 8);
  }
}

let cloudUploadDebounceTimer: any = null;
let lastCloudCheckTime = 0;
let isCloudSyncing = false;
let hasAttemptedSilentToken = false;

export function markLocalDataUpdated(): string {
  const now = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY_LOCAL_UPDATED_AT, now);
  return now;
}

export function getLocalUpdatedAt(): number {
  const ts = localStorage.getItem(STORAGE_KEY_LOCAL_UPDATED_AT);
  return ts ? new Date(ts).getTime() : 0;
}

export function initGmailSyncOnStartup(): void {
  const savedGmail = localStorage.getItem(STORAGE_KEY_GMAIL);
  if (savedGmail) {
    currentGmail = savedGmail;
    initGmailPeer(savedGmail);
    updateGmailStatusUI();
    // 打開軟體或網頁時，立即與雲端確認版本，若雲端較新則自動同步
    checkAndSyncFromCloud(false);
  }
  applyDeviceEnvironment();
  updateCloudSyncStatusUI();

  // 當切回視窗或重新打開頁面時，自動與雲端確認版本（15 秒節流保護）
  const onAppResume = () => {
    const email = localStorage.getItem(STORAGE_KEY_GMAIL);
    if (!email) return;
    if (!peerInstance || peerInstance.destroyed) {
      initGmailPeer(email);
    } else {
      tryAutoConnectPeer();
    }
    if (Date.now() - lastCloudCheckTime > 15000) {
      checkAndSyncFromCloud(false);
    }
  };

  window.addEventListener('focus', onAppResume);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      onAppResume();
    }
  });
}

export async function initGmailPeer(email: string): Promise<void> {
  if (!email || !email.includes('@')) return;
  if (typeof Peer === 'undefined') return;

  currentGmail = email.trim().toLowerCase();
  const hash = await getGmailChannelHash(currentGmail);
  const role = getCurrentDeviceRole();
  const myId = `res-gm-${hash}-${role}`;

  if (peerInstance) {
    try {
      peerInstance.destroy();
    } catch {}
    peerInstance = null;
  }

  try {
    peerInstance = new Peer(myId);

    peerInstance.on('open', (id: string) => {
      myPeerId = id;
      updateGmailStatusUI();
      setTimeout(() => tryAutoConnectPeer(), 1000);
    });

    peerInstance.on('connection', (conn: any) => {
      setupPeerEvents(conn);
    });

    peerInstance.on('error', (err: any) => {
      console.warn('[Gmail Peer]', err);
    });
  } catch (err) {
    console.warn('PeerJS init failed:', err);
  }
}

export async function tryAutoConnectPeer(): Promise<void> {
  if (!currentGmail || !peerInstance || peerInstance.destroyed) return;
  if (activeSyncConn && activeSyncConn.open) return;

  const role = getCurrentDeviceRole();
  const targetRole = role === 'mob' ? 'pc' : 'mob';
  const hash = await getGmailChannelHash(currentGmail);
  const targetId = `res-gm-${hash}-${targetRole}`;

  try {
    const conn = peerInstance.connect(targetId);
    setupPeerEvents(conn);
  } catch (err) {}
}

export function setupPeerEvents(conn: any): void {
  conn.on('open', () => {
    activeSyncConn = conn;
    showToast('🔗 已連線至您的跨裝置設備，雙向同步中...');
    conn.send({ type: 'SYNC_DATA', payload: exportAllPayload() });
  });

  conn.on('data', (data: any) => {
    if (data && data.type === 'SYNC_DATA') {
      mergeRemotePayload(data.payload);
      if (typeof (window as any).renderAll === 'function') {
        (window as any).renderAll();
      }
      showToast('🎉 已與您的設備完成雙向即時同步！');
    }
  });

  conn.on('close', () => {
    if (activeSyncConn === conn) activeSyncConn = null;
  });
  conn.on('error', () => {
    if (activeSyncConn === conn) activeSyncConn = null;
  });
}

export function updateGmailStatusUI(): void {
  if (typeof (window as any).updateHeaderAccountUI === 'function') {
    (window as any).updateHeaderAccountUI();
  }
  if (typeof (window as any).updatePersonalCloudStats === 'function') {
    (window as any).updatePersonalCloudStats();
  }
  if (typeof (window as any).updatePaperApiKeyBadge === 'function') {
    (window as any).updatePaperApiKeyBadge();
  }
}

export function exportAllPayload(): ReseaverSyncPayload {
  return SyncService.exportPayload();
}

export function mergeRemotePayload(remote: any): boolean {
  if (!remote) return false;
  const res = SyncService.importAndMerge(remote);
  return res.hasUpdates;
}

export function triggerAutoSyncPush(): void {
  const isAuto = localStorage.getItem(STORAGE_KEY_AUTO_SYNC) !== 'false';
  if (!isAuto) return;
  if (activeSyncConn && activeSyncConn.open) {
    try {
      activeSyncConn.send({ type: 'SYNC_DATA', payload: exportAllPayload() });
    } catch {}
  }
}

export function updateCloudSyncStatusUI(state?: 'syncing' | 'synced' | 'need_auth' | 'guest'): void {
  const email = localStorage.getItem(STORAGE_KEY_GMAIL);
  const badge = document.getElementById('googleDriveBadge');
  const lastSyncEl = document.getElementById('cloudLastSyncText');
  const lastSyncIso = localStorage.getItem(STORAGE_KEY_CLOUD_LAST_SYNC);

  if (lastSyncEl) {
    if (!email) {
      lastSyncEl.textContent = '訪客模式（資料僅存本機）';
    } else if (lastSyncIso) {
      lastSyncEl.textContent = `上次雲端同步：${new Date(lastSyncIso).toLocaleTimeString()}`;
    } else {
      lastSyncEl.textContent = '尚未進行雲端備份';
    }
  }

  if (!badge) return;
  const resolvedState =
    state || (!email ? 'guest' : googleDriveAccessToken ? 'synced' : 'need_auth');

  if (resolvedState === 'syncing') {
    badge.className =
      'text-[10px] text-sky-300 bg-sky-950/60 border border-sky-500/40 px-2 py-0.5 rounded-full animate-pulse';
    badge.textContent = '🔄 雲端同步中...';
  } else if (resolvedState === 'synced') {
    badge.className =
      'text-[10px] text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 px-2 py-0.5 rounded-full';
    badge.textContent = '🟢 雲端即時同步中';
  } else if (resolvedState === 'need_auth') {
    badge.className =
      'text-[10px] text-amber-300 bg-amber-950/60 border border-amber-500/40 px-2 py-0.5 rounded-full';
    badge.textContent = '🟡 需授權 Google Drive';
  } else {
    badge.className =
      'text-[10px] text-slate-400 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded-full';
    badge.textContent = '⚪ 未登入';
  }
}

export function triggerPersonalCloudSync(): void {
  // 1. 標記本地資料最新修改時間
  markLocalDataUpdated();

  // 2. P2P 即時廣播給同帳號在線裝置
  triggerAutoSyncPush();

  // 3. 更新畫面統計與狀態
  updateGmailStatusUI();

  // 4. 若已登入且開啟自動同步，背景防抖即時上傳至 Google Drive 雲端
  const email = localStorage.getItem(STORAGE_KEY_GMAIL);
  const isAuto = localStorage.getItem(STORAGE_KEY_AUTO_SYNC) !== 'false';
  if (!email || !isAuto) return;

  if (googleDriveAccessToken) {
    if (cloudUploadDebounceTimer) clearTimeout(cloudUploadDebounceTimer);
    cloudUploadDebounceTimer = setTimeout(() => {
      uploadToGoogleDriveBackground(exportAllPayload());
    }, 1000);
  } else if (!hasAttemptedSilentToken) {
    // 若尚未有 Drive Token，嘗試靜默取得授權後上傳
    trySilentGoogleDriveToken().then((ok) => {
      if (ok) uploadToGoogleDriveBackground(exportAllPayload());
    });
  }
}

export function handleDriveUnauthorized(): void {
  googleDriveAccessToken = null;
  localStorage.removeItem(STORAGE_KEY_GD_TOKEN);
  updateCloudSyncStatusUI('need_auth');
}

export async function trySilentGoogleDriveToken(): Promise<boolean> {
  if (hasAttemptedSilentToken) return false;
  hasAttemptedSilentToken = true;

  const email = localStorage.getItem(STORAGE_KEY_GMAIL);
  const clientId = StorageService.getGoogleClientId();
  if (!email || !clientId) return false;
  if (
    typeof (window as any).google === 'undefined' ||
    !(window as any).google.accounts ||
    !(window as any).google.accounts.oauth2
  ) {
    return false;
  }

  return new Promise((resolve) => {
    try {
      const tokenClient = (window as any).google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.email',
        hint: email,
        prompt: 'none',
        callback: (resp: any) => {
          if (resp && resp.access_token) {
            googleDriveAccessToken = resp.access_token;
            localStorage.setItem(STORAGE_KEY_GD_TOKEN, resp.access_token);
            updateCloudSyncStatusUI('synced');
            resolve(true);
          } else {
            resolve(false);
          }
        },
        error_callback: () => resolve(false),
      });
      tokenClient.requestAccessToken({ prompt: 'none' });
    } catch {
      resolve(false);
    }
  });
}

export async function checkAndSyncFromCloud(manual = false): Promise<void> {
  const email = localStorage.getItem(STORAGE_KEY_GMAIL);
  if (!email) return;
  if (isCloudSyncing) return;

  lastCloudCheckTime = Date.now();

  if (!googleDriveAccessToken) {
    const refreshed = await trySilentGoogleDriveToken();
    if (!refreshed) {
      updateCloudSyncStatusUI('need_auth');
      if (manual) {
        connectGoogleDriveAuth();
      }
      return;
    }
  }

  isCloudSyncing = true;
  updateCloudSyncStatusUI('syncing');

  try {
    const searchRes = await fetch(
      "https://www.googleapis.com/drive/v3/files?q=name='reseaver_database.json' and trashed=false&fields=files(id,name,modifiedTime)",
      { headers: { Authorization: `Bearer ${googleDriveAccessToken}` } }
    );

    if (searchRes.status === 401) {
      handleDriveUnauthorized();
      hasAttemptedSilentToken = false;
      const refreshed = await trySilentGoogleDriveToken();
      if (refreshed) {
        isCloudSyncing = false;
        return checkAndSyncFromCloud(manual);
      }
      if (manual) showToast('雲端授權已過期，請重新點擊授權 Google Drive');
      return;
    }

    if (!searchRes.ok) {
      throw new Error(`HTTP ${searchRes.status}`);
    }

    const searchData = await searchRes.json();
    const existing = searchData.files && searchData.files[0];

    if (!existing) {
      // 雲端尚無檔案，若本地已有資料則立即上傳建立雲端版本
      const localPayload = exportAllPayload();
      await uploadToGoogleDriveBackground(localPayload);
      if (manual) showToast('☁️ 已將本機資料初始化備份至 Google Drive 雲端！');
      return;
    }

    const fileRes = await fetch(
      `https://www.googleapis.com/drive/v3/files/${existing.id}?alt=media`,
      { headers: { Authorization: `Bearer ${googleDriveAccessToken}` } }
    );

    if (!fileRes.ok) throw new Error(`Download HTTP ${fileRes.status}`);

    const remotePayload = (await fileRes.json()) as ReseaverSyncPayload;
    const remoteTime = new Date(remotePayload.timestamp || existing.modifiedTime || 0).getTime();
    const localTime = getLocalUpdatedAt();

    if (remoteTime > localTime || localTime === 0) {
      // 雲端版本較新（或本機尚未有版本記錄）-> 立即雙向合併並更新畫面
      const changed = mergeRemotePayload(remotePayload);
      const syncedTimestamp = remotePayload.timestamp || existing.modifiedTime || new Date().toISOString();
      localStorage.setItem(STORAGE_KEY_LOCAL_UPDATED_AT, syncedTimestamp);
      localStorage.setItem(STORAGE_KEY_CLOUD_LAST_SYNC, new Date().toISOString());

      if (changed || localTime === 0) {
        if (typeof (window as any).renderAll === 'function') {
          (window as any).renderAll();
        }
        updateGmailStatusUI();
        showToast('☁️ 偵測到雲端有較新版本，已自動完成同步！');
      } else if (manual) {
        showToast('✅ 本機與雲端版本已是最新一致');
      }
    } else if (localTime > remoteTime) {
      // 本地版本較新 -> 立即上傳覆蓋雲端
      await uploadToGoogleDriveBackground(exportAllPayload());
      if (manual) showToast('☁️ 本機版本較新，已即時上傳至雲端！');
    } else {
      localStorage.setItem(STORAGE_KEY_CLOUD_LAST_SYNC, new Date().toISOString());
      if (manual) showToast('✅ 本機與雲端版本已是最新一致');
    }

    updateCloudSyncStatusUI('synced');
  } catch (err: any) {
    console.warn('[Cloud Version Check]', err);
    updateCloudSyncStatusUI(googleDriveAccessToken ? 'synced' : 'need_auth');
    if (manual) showToast('雲端版本檢查失敗：' + (err?.message || err));
  } finally {
    isCloudSyncing = false;
  }
}

export async function uploadToGoogleDriveBackground(payload: any): Promise<void> {
  if (!googleDriveAccessToken) return;
  updateCloudSyncStatusUI('syncing');
  try {
    const metadata = {
      name: 'reseaver_database.json',
      mimeType: 'application/json',
      description: 'Reseaver 研究救星 - 用戶自主個人雲端資料庫備份',
    };

    const searchRes = await fetch(
      "https://www.googleapis.com/drive/v3/files?q=name='reseaver_database.json' and trashed=false",
      { headers: { Authorization: `Bearer ${googleDriveAccessToken}` } }
    );

    if (searchRes.status === 401) {
      handleDriveUnauthorized();
      return;
    }

    const searchData = await searchRes.json();
    const existing = searchData.files && searchData.files[0];

    const form = new FormData();
    form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
    form.append('file', new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));

    let uploadRes: Response;
    if (existing) {
      uploadRes = await fetch(
        `https://www.googleapis.com/upload/drive/v3/files/${existing.id}?uploadType=multipart`,
        {
          method: 'PATCH',
          headers: { Authorization: `Bearer ${googleDriveAccessToken}` },
          body: form,
        }
      );
    } else {
      uploadRes = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: { Authorization: `Bearer ${googleDriveAccessToken}` },
        body: form,
      });
    }

    if (uploadRes.ok) {
      localStorage.setItem(STORAGE_KEY_CLOUD_LAST_SYNC, new Date().toISOString());
      updateCloudSyncStatusUI('synced');
    } else if (uploadRes.status === 401) {
      handleDriveUnauthorized();
    }
  } catch (e) {
    console.warn('[Google Drive Sync]', e);
    updateCloudSyncStatusUI(googleDriveAccessToken ? 'synced' : 'need_auth');
  }
}

export function bindGmailAccount(): void {
  const email = localStorage.getItem(STORAGE_KEY_GMAIL);
  if (email) {
    initGmailPeer(email);
  }
}

export function sendSyncMailToSelf(): void {
  const email =
    currentGmail || (document.getElementById('gmailInput') as HTMLInputElement | null)?.value.trim();
  if (!email) return showToast('請先輸入並綁定您的 Gmail 帳號！');
  const payload = exportAllPayload();
  const jsonStr = JSON.stringify(payload);

  navigator.clipboard
    .writeText(jsonStr)
    .then(() => {
      const subject = encodeURIComponent('【Reseaver 研究救星】個人雲端資料備份');
      const body = encodeURIComponent(
        `您的 Reseaver 完整備份代碼如下（已同時複製至您的剪貼簿）：\n\n${jsonStr}\n\n在另一台設備打開 Reseaver -> 跨裝置同步 -> 點擊「貼上封包」即可完成還原！`
      );
      window.open(`mailto:${email}?subject=${subject}&body=${body}`, '_blank');
      showToast('已複製封包並開啟 Gmail！寄出後可在另一端貼上還原');
    })
    .catch(() => {
      window.open(`mailto:${email}`, '_blank');
      showToast('已開啟 Gmail 傳送視窗');
    });
}

export function toggleGmailPasteBox(): void {
  const box = document.getElementById('gmailPasteContainer');
  if (box) box.classList.toggle('hidden');
}

export function importGmailPastedData(): void {
  const text = (
    document.getElementById('gmailPasteTextarea') as HTMLTextAreaElement | null
  )?.value.trim();
  if (!text) return showToast('請貼上資料內容！');
  try {
    let jsonStr = text;
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start !== -1 && end !== -1 && end > start) {
      jsonStr = text.slice(start, end + 1);
    }
    const payload = JSON.parse(jsonStr);
    mergeRemotePayload(payload);
    if (typeof (window as any).renderAll === 'function') (window as any).renderAll();
    showToast('🎉 成功從 Gmail 封包還原所有筆記與會議！');
    document.getElementById('gmailPasteContainer')?.classList.add('hidden');
    const txtEl = document.getElementById('gmailPasteTextarea') as HTMLTextAreaElement | null;
    if (txtEl) txtEl.value = '';
    closeSyncModal();
  } catch (err) {
    showToast('封包格式無效，請確認貼上了完整的 JSON 資料！');
  }
}

export function openSyncModal(): void {
  const savedGmail = localStorage.getItem(STORAGE_KEY_GMAIL);
  if (savedGmail && savedGmail.includes('@')) {
    if (typeof (window as any).openUserProfileModal === 'function') {
      (window as any).openUserProfileModal();
    }
  } else {
    if (typeof (window as any).openLoginModal === 'function') {
      (window as any).openLoginModal();
    }
  }
}

export function closeSyncModal(): void {
  if (typeof (window as any).closeLoginModal === 'function') (window as any).closeLoginModal();
  if (typeof (window as any).closeUserProfileModal === 'function') {
    (window as any).closeUserProfileModal();
  }
}

export function switchSyncTab(tab: 'gmail' | 'file' | 'gist'): void {
  (['gmail', 'file', 'gist'] as const).forEach((t) => {
    const pane = document.getElementById(`syncPane-${t}`);
    const btn = document.getElementById(`syncTabBtn-${t}`);
    if (!pane || !btn) return;
    if (t === tab) {
      pane.classList.remove('hidden');
      btn.className =
        'flex-1 py-1.5 rounded-lg text-white bg-indigo-600 shadow-sm transition flex items-center justify-center gap-1.5';
    } else {
      pane.classList.add('hidden');
      btn.className =
        'flex-1 py-1.5 rounded-lg text-slate-400 hover:text-white transition flex items-center justify-center gap-1.5';
    }
  });
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function exportFullJsonBackup(): void {
  const payload = exportAllPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Reseaver_Backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  showToast('📦 已下載完整備份檔案');
}

export function importFullJsonBackup(e: any): void {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const payload = JSON.parse(event.target?.result as string);
      mergeRemotePayload(payload);
      if (typeof (window as any).renderAll === 'function') (window as any).renderAll();
      showToast('🎉 成功從檔案還原所有資料！');
      closeSyncModal();
    } catch {
      showToast('檔案格式錯誤，請選擇有效的 Reseaver 備份檔！');
    }
  };
  reader.readAsText(file);
}

export function toggleAutoSyncSetting(enabled: boolean): void {
  localStorage.setItem(STORAGE_KEY_AUTO_SYNC, enabled ? 'true' : 'false');
  showToast(enabled ? '已開啟自動即時同步！' : '已關閉自動即時同步');
}

export function connectGoogleDriveAuth(): void {
  const clientId = StorageService.getGoogleClientId();
  if (!clientId) {
    if (typeof (window as any).openGoogleOAuthSetupModal === 'function') {
      (window as any).openGoogleOAuthSetupModal();
    }
    return;
  }

  if (
    typeof (window as any).google === 'undefined' ||
    !(window as any).google.accounts ||
    !(window as any).google.accounts.oauth2
  ) {
    showToast('Google Identity 服務載入中，請稍候重試！');
    return;
  }

  try {
    const email = localStorage.getItem(STORAGE_KEY_GMAIL) || undefined;
    const tokenClient = (window as any).google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.email',
      hint: email,
      callback: async (resp: any) => {
        if (resp && resp.access_token) {
          googleDriveAccessToken = resp.access_token;
          localStorage.setItem(STORAGE_KEY_GD_TOKEN, resp.access_token);
          updateCloudSyncStatusUI('syncing');
          showToast('🎉 Google Drive 授權成功！正在與雲端比對最新版本...');
          await checkAndSyncFromCloud(true);
        }
      },
    });
    tokenClient.requestAccessToken();
  } catch (err: any) {
    showToast('Google Drive 授權失敗：' + (err?.message || err));
  }
}
