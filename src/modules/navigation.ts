import {
  STORAGE_KEY_LOGS,
  STORAGE_KEY_PAPERS,
  STORAGE_KEY_LABLOGS,
  STORAGE_KEY_ADMIN_SOPS,
  STORAGE_KEY_ADMIN_SNIPPETS,
  STORAGE_KEY_MINUTES,
  STORAGE_KEY_DEVICE_ROLE,
} from '../config/constants';
import { showToast } from '../utils/toast';

export let currentTab = 'today';
export let currentDeviceRole: 'mob' | 'pc' = 'pc';

export const getCurrentTab = () => currentTab;
export const getCurrentDeviceRole = () => currentDeviceRole;

export const tabTitles: Record<string, string> = {
  today: '今日速記',
  timeline: '時間軸',
  minutes: '咪挺速記',
  report: '週報草稿',
  papers: '論文膠囊',
  pdfreader: '雙語文獻',
  lablog: '實驗踩坑',
  adminsop: '行政錦囊',
};

export function updateSidebarBadges(): void {
  // 保持桌面端側邊欄的狀態更新
}

export function toggleSidebar(): void {
  const sidebar = document.getElementById('appSidebar');
  const isMobile = window.innerWidth < 1024;
  if (isMobile) {
    if (sidebar && sidebar.classList.contains('mobile-open')) {
      closeSidebarDrawer();
    } else {
      openSidebarDrawer();
    }
  } else {
    if (sidebar) {
      sidebar.classList.toggle('sidebar-collapsed');
      const isCollapsed = sidebar.classList.contains('sidebar-collapsed');
      localStorage.setItem('reseaver_sidebar_collapsed', isCollapsed ? 'true' : 'false');
      updateSidebarToggleIcon(isCollapsed);
    }
  }
}

export function openSidebarDrawer(): void {
  const sidebar = document.getElementById('appSidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  if (sidebar) {
    sidebar.classList.add('mobile-open');
    sidebar.classList.remove('-translate-x-full');
    sidebar.classList.add('translate-x-0');
  }
  if (backdrop) backdrop.classList.remove('hidden');
}

export function closeSidebarDrawer(): void {
  const sidebar = document.getElementById('appSidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  if (sidebar) {
    sidebar.classList.remove('mobile-open');
    sidebar.classList.remove('translate-x-0');
    sidebar.classList.add('-translate-x-full');
  }
  if (backdrop) backdrop.classList.add('hidden');
}

export function updateSidebarToggleIcon(isCollapsed: boolean): void {
  const icon = document.getElementById('sidebarToggleIcon');
  if (icon) {
    icon.setAttribute('data-lucide', isCollapsed ? 'panel-left-open' : 'panel-left-close');
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

export function initSidebarState(): void {
  const isMobile = window.innerWidth < 1024;
  if (!isMobile) {
    const isCollapsed = localStorage.getItem('reseaver_sidebar_collapsed') === 'true';
    const sidebar = document.getElementById('appSidebar');
    if (isCollapsed && sidebar) {
      sidebar.classList.add('sidebar-collapsed');
      updateSidebarToggleIcon(true);
    }
  }
}

export function navigateTab(tab: string): void {
  currentTab = tab;
  const tabs = ['today', 'report', 'minutes', 'papers', 'lablog', 'adminsop'];
  const badges: Record<string, { title: string; name: string; sub: string }> = {
    today: { title: '今日動態', name: '今日動態', sub: '研究生日常速記 · 自動週報' },
    report: { title: '咪挺週報', name: '咪挺週報', sub: '四大標準區塊 · AI 潤飾匯出' },
    minutes: { title: '咪挺摘要', name: '咪挺摘要', sub: '錄音與打字速記 · 背景持續錄音 · AI 重點整理' },
    papers: { title: '論文膠囊', name: '論文膠囊', sub: '四維度文獻卡 · 間隔記憶複習' },
    lablog: { title: '實驗踩坑', name: '實驗踩坑', sub: '實驗 Run 快照 · 避坑知識庫' },
    adminsop: { title: '行政 SOP', name: '行政 SOP', sub: '計畫報帳 · 採購流程 · 伺服器管理 · 口試與公文指引' },
  };

  tabs.forEach((t) => {
    const pane = document.getElementById(`tabContent-${t}`);
    const sideBtn = document.getElementById(`side-${t}`);

    if (t === tab) {
      if (pane) pane.classList.remove('hidden');
      if (sideBtn) {
        sideBtn.className =
          'sidebar-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sky-400 bg-sky-500/10 border border-sky-500/20 font-semibold transition group';
      }
    } else {
      if (pane) pane.classList.add('hidden');
      if (sideBtn) {
        sideBtn.className =
          'sidebar-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent transition group';
      }
    }
  });

  if (badges[tab]) {
    const titleEl = document.getElementById('headerViewTitle');
    const badgeEl = document.getElementById('headerModuleBadge');
    const subtextEl = document.getElementById('headerSubtext');
    if (titleEl) titleEl.textContent = badges[tab].title;
    if (badgeEl) badgeEl.textContent = badges[tab].name;
    if (subtextEl) subtextEl.textContent = badges[tab].sub;
  }

  if (tab === 'report' && (window as any).generateReportFromLogs) {
    (window as any).generateReportFromLogs(false);
  }
  if (tab === 'minutes' && (window as any).initMinutesTab) {
    (window as any).initMinutesTab();
  }
  if (tab === 'adminsop' && (window as any).renderAdminSops) {
    (window as any).renderAdminSops();
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();

  if (window.innerWidth < 1024) {
    closeSidebarDrawer();
  }
}

export function applyDeviceEnvironment(): void {
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(
    navigator.userAgent
  );
  const savedRole = localStorage.getItem(STORAGE_KEY_DEVICE_ROLE) as 'mob' | 'pc' | null;
  const role: 'mob' | 'pc' = savedRole || (isMobileUA ? 'mob' : 'pc');
  currentDeviceRole = role;
  window.__DEVICE_ENV__ = role;
  window.__DEVICE_NAME__ = role === 'mob' ? '手機端' : '電腦網頁端';

  document.documentElement.classList.remove('env-mobile', 'env-desktop');
  document.documentElement.classList.add(role === 'mob' ? 'env-mobile' : 'env-desktop');

  if ((window as any).updateDeviceRoleButtons) (window as any).updateDeviceRoleButtons();
  if ((window as any).updateHeaderAccountUI) (window as any).updateHeaderAccountUI();
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function clearCurrentModuleData(): void {
  if (confirm(`確定要清空當前【${currentTab}】的資料嗎？`)) {
    if (currentTab === 'today' || currentTab === 'report') localStorage.removeItem(STORAGE_KEY_LOGS);
    else if (currentTab === 'minutes') localStorage.removeItem(STORAGE_KEY_MINUTES);
    else if (currentTab === 'papers') localStorage.removeItem(STORAGE_KEY_PAPERS);
    else if (currentTab === 'lablog') localStorage.removeItem(STORAGE_KEY_LABLOGS);
    else if (currentTab === 'adminsop') {
      localStorage.removeItem(STORAGE_KEY_ADMIN_SOPS);
      localStorage.removeItem(STORAGE_KEY_ADMIN_SNIPPETS);
    }
    if ((window as any).renderAll) (window as any).renderAll();
    showToast('已清空當前模組資料');
  }
}
