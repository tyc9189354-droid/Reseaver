/**
 * Reseaver - 模組化入口主程式 (main.ts)
 */
import {
  CLEAN_INIT_FLAG,
  STORAGE_KEY_LOGS,
  STORAGE_KEY_PAPERS,
  STORAGE_KEY_LABLOGS,
  STORAGE_KEY_ADMIN_SOPS,
  STORAGE_KEY_ADMIN_SNIPPETS,
} from './config/constants';
import { showToast } from './utils/toast';

// Navigation & Layout
import {
  applyDeviceEnvironment,
  initSidebarState,
  toggleSidebar,
  openSidebarDrawer,
  closeSidebarDrawer,
  navigateTab,
  updateSidebarBadges,
  getCurrentTab,
  tabTitles,
} from './modules/navigation';

// Meeting
import {
  renderMeetingsUI,
  openMeetingModal,
  closeMeetingModal,
  saveMeetingItem,
  editMeetingItem,
  editActiveMeetingTime,
  adjustMeetingTimeOffset,
  renderMeetingListInModal,
  deleteMeetingItem,
  setActiveMeetingId,
  resetMeetingForm,
} from './modules/meetingModule';

// LabPulse (速記與打卡)
import {
  selectCategory,
  toggleTag,
  saveCurrentNote,
  deleteLog,
  filterLogs,
  renderLogs,
  updateDashboard,
} from './modules/labPulseModule';

// Meeting Minutes (咪挺速記與語音轉文字)
import {
  startMeetingRecording,
  pauseMeetingRecording,
  resumeMeetingRecording,
  stopMeetingRecording,
  cancelMeetingRecording,
  toggleSpeechRecognition,
  handleAudioFileUpload,
  transcribeRecordedAudio,
  runAiMeetingSummarize,
  copyAiMinutesSummary,
  saveMeetingMinuteRecord,
  deleteCurrentMeetingMinute,
  resetNewMeetingMinuteForm,
  handleSelectMeetingMinute,
  handleMinutesNoteInput,
  insertMinutesTimestamp,
  insertNoteTag,
  importMinutesToWeeklyReport,
  renderMinutesHistorySelect,
} from './modules/meetingMinutesModule';

// Weekly Report (週報生成器)
import {
  onChecklistCheckboxChange,
  onChecklistKeyDown,
  onChecklistTextChange,
  addChecklistRow,
  deleteChecklistRow,
  generateReportFromLogs,
  polishWithAI,
  copyReportMarkdown,
  exportReportFile,
  renderChecklistSection,
  toggleIncludeAdminReport,
  setupReportAutoSave,
} from './modules/reportModule';

// PaperCapsule (論文膠囊)
import {
  openNewPaperModal,
  closeNewPaperModal,
  openPaperDetailModal,
  closePaperDetailModal,
  saveNewPaperCapsule,
  deletePaperCapsule,
  copyPaperMarkdown,
  copyDetailMath,
  insertMathSnippet,
  runAiPaperExtract,
  startFlashcardMode,
  closeFlashcardMode,
  flipCard,
  gradeFlashcard,
  startSinglePaperFlashcard,
  renderPapers,
  updatePaperApiKeyBadge,
} from './modules/paperCapsuleModule';

// PDF Reader & Translate (PDF 雙語精讀)
import {
  openPdfTranslateModal,
  closePdfTranslateModal,
  setPdfViewMode,
  setPdfStreamFilter,
  inspectFigureTable,
  jumpToParagraph,
  handlePdfFileSelected,
  handlePdfDrop,
  handlePdfDragOver,
  handlePdfDragLeave,
  toggleCustomTextInput,
  processCustomPaperText,
  loadSamplePaperAttention,
  exportCurrentPaperMarkdown,
  saveAsPaperCapsuleFromDual,
  fetchConceptExampleForParagraph,
  regenerateConceptExampleWithAi,
  copyDualParagraph,
  resetPdfReader,
  translateAllParagraphs,
  translateSingleParagraph,
} from './modules/pdfReaderModule';

// LabLog (實驗踩坑記錄)
import {
  openNewLabLogModal,
  closeNewLabLogModal,
  selectLabLogType,
  saveNewLabLogEntry,
  deleteLabLog,
  filterLabLogs,
  renderLabLogs,
} from './modules/labLogModule';

// Admin SOP (行政錦囊與 Snippets)
import {
  openNewAdminSopModal,
  closeAdminSopModal,
  saveAdminSopItem,
  editAdminSopItem,
  deleteAdminSopItem,
  filterAdminSops,
  toggleSopStepCheck,
  copySnippetText,
  copySnippetByIndex,
  copyFullSopText,
  addSopToWeeklyReport,
  loadSopTemplate,
  openManageSnippetsModal,
  closeManageSnippetsModal,
  addNewSnippetDraftItem,
  deleteSnippetDraftItem,
  updateSnippetDraftItem,
  resetSnippetsToDefault,
  saveManagedSnippets,
  renderAdminSops,
} from './modules/adminSopModule';

// Sync (P2P Gmail & 雲端同步)
import {
  openSyncModal,
  closeSyncModal,
  toggleAutoSyncSetting,
  exportFullJsonBackup,
  importFullJsonBackup,
  triggerAutoSyncPush,
  triggerPersonalCloudSync,
  connectGoogleDriveAuth,
  checkAndSyncFromCloud,
  updateCloudSyncStatusUI,
  initGmailSyncOnStartup,
} from './modules/syncModule';

// Auth (使用者帳號、Google GIS SSO、API Key)
import {
  updateHeaderAccountUI,
  updatePersonalCloudStats,
  switchAuthTab,
  togglePasswordVisibility,
  openLoginModal,
  closeLoginModal,
  handleAccountLogin,
  handleAccountRegister,
  handleEmailLoginSubmit,
  initGoogleIdentityServices,
  handleGoogleCredentialResponse,
  loginWithGoogleSSO,
  openGoogleOAuthSetupModal,
  closeGoogleOAuthSetupModal,
  copyCurrentOrigin,
  handleSaveGoogleClientId,
  applyGoogleLoginSuccess,
  setupGoogleOAuthClientId,
  openUserProfileModal,
  closeUserProfileModal,
  handleUserLogout,
  triggerProfileDirectSync,
  bindGmailAccount,
  openGeminiApiKeyModal,
  closeGeminiApiKeyModal,
  handleSaveGeminiApiKey,
  clearGeminiApiKey,
} from './modules/authModule';

/**
 * 首次載入清理或重置資料標記
 */
export function initCleanData(): void {
  if (!localStorage.getItem(CLEAN_INIT_FLAG)) {
    localStorage.removeItem(STORAGE_KEY_LOGS);
    localStorage.removeItem(STORAGE_KEY_PAPERS);
    localStorage.removeItem(STORAGE_KEY_LABLOGS);
    localStorage.removeItem(STORAGE_KEY_ADMIN_SOPS);
    localStorage.setItem(CLEAN_INIT_FLAG, 'true');
  }
}

/**
 * 統一全介面重新渲染
 */
export function renderAll(): void {
  renderMeetingsUI();
  renderLogs();
  updateDashboard();
  generateReportFromLogs(false);
  renderMinutesHistorySelect();
  renderPapers();
  renderLabLogs();
  renderAdminSops();
  updateSidebarBadges();
}

/**
 * 清空當前所在模組快取資料
 */
export function clearCurrentModuleData(): void {
  const currentTab = getCurrentTab();
  const currentName = tabTitles[currentTab] || currentTab;
  if (confirm(`確定要清空「${currentName}」的所有本地快取資料嗎？\n此動作不可復原！`)) {
    if (currentTab === 'timeline') localStorage.removeItem(STORAGE_KEY_LOGS);
    else if (currentTab === 'papers') localStorage.removeItem(STORAGE_KEY_PAPERS);
    else if (currentTab === 'lablog') localStorage.removeItem(STORAGE_KEY_LABLOGS);
    else if (currentTab === 'adminsop') {
      localStorage.removeItem(STORAGE_KEY_ADMIN_SOPS);
      localStorage.removeItem(STORAGE_KEY_ADMIN_SNIPPETS);
    }
    renderAll();
    showToast('已清空當前模組資料');
  }
}

// 相容別名
export const clearCurrentTab = clearCurrentModuleData;

// PWA Service Worker 與 OTA 即時熱更新
let newWorker: ServiceWorker | null = null;

export function applyOtaUpdate(): void {
  if (newWorker) {
    newWorker.postMessage({ type: 'SKIP_WAITING' });
  } else {
    window.location.reload();
  }
}

function initServiceWorker(): void {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./service-worker.js')
        .then((reg) => {
          window.addEventListener('focus', () => {
            reg.update().catch(() => {});
          });

          reg.addEventListener('updatefound', () => {
            newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (newWorker?.state === 'installed' && navigator.serviceWorker.controller) {
                const banner = document.getElementById('otaUpdateBanner');
                if (banner) banner.classList.remove('hidden');
                if (typeof lucide !== 'undefined') lucide.createIcons();
              }
            });
          });
        })
        .catch(() => {});

      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!refreshing) {
          refreshing = true;
          window.location.reload();
        }
      });
    });
  }
}

// =========================================================================
// 全域事件掛載 (確保 HTML 中的 onclick, onchange, oninput 等能無縫執行)
// =========================================================================
const exportedGlobals = {
  // Navigation
  applyDeviceEnvironment,
  initSidebarState,
  toggleSidebar,
  openSidebarDrawer,
  closeSidebarDrawer,
  navigateTab,
  updateSidebarBadges,

  // Meeting
  renderMeetingsUI,
  openMeetingModal,
  closeMeetingModal,
  saveMeetingItem,
  editMeetingItem,
  editActiveMeetingTime,
  adjustMeetingTimeOffset,
  renderMeetingListInModal,
  deleteMeetingItem,
  setActiveMeetingId,
  resetMeetingForm,

  // LabPulse
  selectCategory,
  toggleTag,
  saveCurrentNote,
  deleteLog,
  filterLogs,
  renderLogs,
  updateDashboard,

  // Meeting Minutes
  startMeetingRecording,
  pauseMeetingRecording,
  resumeMeetingRecording,
  stopMeetingRecording,
  cancelMeetingRecording,
  toggleSpeechRecognition,
  handleAudioFileUpload,
  transcribeRecordedAudio,
  runAiMeetingSummarize,
  copyAiMinutesSummary,
  saveMeetingMinuteRecord,
  deleteCurrentMeetingMinute,
  resetNewMeetingMinuteForm,
  handleSelectMeetingMinute,
  handleMinutesNoteInput,
  insertMinutesTimestamp,
  insertNoteTag,
  importMinutesToWeeklyReport,
  renderMinutesHistorySelect,

  // Weekly Report
  onChecklistCheckboxChange,
  onChecklistKeyDown,
  onChecklistTextChange,
  addChecklistRow,
  deleteChecklistRow,
  generateReportFromLogs,
  polishWithAI,
  copyReportMarkdown,
  exportReportFile,
  renderChecklistSection,
  toggleIncludeAdminReport,
  setupReportAutoSave,

  // PaperCapsule
  openNewPaperModal,
  closeNewPaperModal,
  openPaperDetailModal,
  closePaperDetailModal,
  saveNewPaperCapsule,
  deletePaperCapsule,
  copyPaperMarkdown,
  copyDetailMath,
  insertMathSnippet,
  runAiPaperExtract,
  startFlashcardMode,
  closeFlashcardMode,
  flipCard,
  gradeFlashcard,
  startSinglePaperFlashcard,
  renderPapers,
  updatePaperApiKeyBadge,

  // PDF Reader
  openPdfTranslateModal,
  closePdfTranslateModal,
  setPdfViewMode,
  setPdfStreamFilter,
  inspectFigureTable,
  jumpToParagraph,
  handlePdfFileSelected,
  handlePdfDrop,
  handlePdfDragOver,
  handlePdfDragLeave,
  toggleCustomTextInput,
  processCustomPaperText,
  loadSamplePaperAttention,
  exportCurrentPaperMarkdown,
  saveAsPaperCapsuleFromDual,
  fetchConceptExampleForParagraph,
  regenerateConceptExampleWithAi,
  copyDualParagraph,
  resetPdfReader,
  translateAllParagraphs,
  translateSingleParagraph,

  // LabLog
  openNewLabLogModal,
  closeNewLabLogModal,
  selectLabLogType,
  saveNewLabLogEntry,
  deleteLabLog,
  filterLabLogs,
  renderLabLogs,

  // Admin SOP
  openNewAdminSopModal,
  closeAdminSopModal,
  saveAdminSopItem,
  editAdminSopItem,
  deleteAdminSopItem,
  filterAdminSops,
  toggleSopStepCheck,
  copySnippetText,
  copySnippetByIndex,
  copyFullSopText,
  addSopToWeeklyReport,
  loadSopTemplate,
  openManageSnippetsModal,
  closeManageSnippetsModal,
  addNewSnippetDraftItem,
  deleteSnippetDraftItem,
  updateSnippetDraftItem,
  resetSnippetsToDefault,
  saveManagedSnippets,
  renderAdminSops,

  // Sync
  openSyncModal,
  closeSyncModal,
  toggleAutoSyncSetting,
  exportFullJsonBackup,
  importFullJsonBackup,
  triggerAutoSyncPush,
  triggerPersonalCloudSync,
  connectGoogleDriveAuth,
  checkAndSyncFromCloud,
  updateCloudSyncStatusUI,
  initGmailSyncOnStartup,

  // Auth
  updateHeaderAccountUI,
  updatePersonalCloudStats,
  switchAuthTab,
  togglePasswordVisibility,
  openLoginModal,
  closeLoginModal,
  handleAccountLogin,
  handleAccountRegister,
  handleEmailLoginSubmit,
  initGoogleIdentityServices,
  handleGoogleCredentialResponse,
  loginWithGoogleSSO,
  openGoogleOAuthSetupModal,
  closeGoogleOAuthSetupModal,
  copyCurrentOrigin,
  handleSaveGoogleClientId,
  applyGoogleLoginSuccess,
  setupGoogleOAuthClientId,
  openUserProfileModal,
  closeUserProfileModal,
  handleUserLogout,
  triggerProfileDirectSync,
  bindGmailAccount,
  openGeminiApiKeyModal,
  closeGeminiApiKeyModal,
  handleSaveGeminiApiKey,
  clearGeminiApiKey,

  // Common / System
  initCleanData,
  renderAll,
  clearCurrentModuleData,
  clearCurrentTab,
  applyOtaUpdate,
  showToast,
};

Object.assign(window, exportedGlobals);

// 啟動入口
function initApp(): void {
  applyDeviceEnvironment();
  initSidebarState();
  if (typeof lucide !== 'undefined') lucide.createIcons();
  initCleanData();
  renderAll();
  setupReportAutoSave();
  initGmailSyncOnStartup();
  updateHeaderAccountUI();
  updatePersonalCloudStats();
  updatePaperApiKeyBadge();
  initGoogleIdentityServices(false);

  window.addEventListener('resize', applyDeviceEnvironment);
  // 每 30 秒自動更新一次會議倒計時
  setInterval(renderMeetingsUI, 30000);

  const noteInput = document.getElementById('noteInput');
  if (noteInput) {
    noteInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        saveCurrentNote();
      }
    });
  }

  initServiceWorker();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
