import {
  LogEntry,
  MeetingItem,
  PaperCapsule,
  LabLogEntry,
  AdminSopItem,
  AdminSnippetItem,
  MeetingMinuteRecord,
  UserAccountsMap,
  WeeklyReport,
} from '../types';
import {
  STORAGE_KEY_LOGS,
  STORAGE_KEY_PAPERS,
  STORAGE_KEY_LABLOGS,
  STORAGE_KEY_ADMIN_SOPS,
  STORAGE_KEY_ADMIN_SNIPPETS,
  STORAGE_KEY_MEETINGS,
  STORAGE_KEY_ACTIVE_MEETING,
  STORAGE_KEY_GH_TOKEN,
  STORAGE_KEY_GH_GIST_ID,
  STORAGE_KEY_GMAIL,
  STORAGE_KEY_AUTH_USERS,
  STORAGE_KEY_SAVED_GOOGLE_ACCS,
  STORAGE_KEY_DEVICE_ROLE,
  STORAGE_KEY_AUTO_SYNC,
  STORAGE_KEY_GD_TOKEN,
  STORAGE_KEY_GD_CLIENT_ID,
  STORAGE_KEY_MINUTES,
  STORAGE_KEY_REPORT_DRAFT,
  STORAGE_KEY_GEMINI_KEY,
  DEFAULT_GEMINI_API_KEY,
  DEFAULT_GOOGLE_CLIENT_ID,
  DEFAULT_ADMIN_SOPS,
  DEFAULT_ADMIN_SNIPPETS,
  CLEAN_INIT_FLAG,
} from '../config/constants';

function safeGetJson<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function safeSetJson(key: string, value: any): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error saving to localStorage key "${key}":`, e);
  }
}

export const StorageService = {
  // --- Logs ---
  getLogs(): LogEntry[] {
    return safeGetJson<LogEntry[]>(STORAGE_KEY_LOGS, []);
  },
  saveLogs(logs: LogEntry[]): void {
    safeSetJson(STORAGE_KEY_LOGS, logs);
  },

  // --- Meetings ---
  getMeetings(): MeetingItem[] {
    return safeGetJson<MeetingItem[]>(STORAGE_KEY_MEETINGS, []);
  },
  saveMeetings(meetings: MeetingItem[]): void {
    safeSetJson(STORAGE_KEY_MEETINGS, meetings);
  },
  getActiveMeetingId(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEY_ACTIVE_MEETING);
  },
  setActiveMeetingId(id: string | null): void {
    if (typeof window === 'undefined') return;
    if (id) {
      localStorage.setItem(STORAGE_KEY_ACTIVE_MEETING, id);
    } else {
      localStorage.removeItem(STORAGE_KEY_ACTIVE_MEETING);
    }
  },

  // --- Papers ---
  getPapers(): PaperCapsule[] {
    return safeGetJson<PaperCapsule[]>(STORAGE_KEY_PAPERS, []);
  },
  savePapers(papers: PaperCapsule[]): void {
    safeSetJson(STORAGE_KEY_PAPERS, papers);
  },

  // --- Lab Logs ---
  getLabLogs(): LabLogEntry[] {
    return safeGetJson<LabLogEntry[]>(STORAGE_KEY_LABLOGS, []);
  },
  saveLabLogs(logs: LabLogEntry[]): void {
    safeSetJson(STORAGE_KEY_LABLOGS, logs);
  },

  // --- Meeting Minutes ---
  getMeetingMinutes(): MeetingMinuteRecord[] {
    return safeGetJson<MeetingMinuteRecord[]>(STORAGE_KEY_MINUTES, []);
  },
  saveMeetingMinutes(minutes: MeetingMinuteRecord[]): void {
    safeSetJson(STORAGE_KEY_MINUTES, minutes);
  },

  // --- Report Draft ---
  getReportDraft(): WeeklyReport | null {
    return safeGetJson<WeeklyReport | null>(STORAGE_KEY_REPORT_DRAFT, null);
  },
  saveReportDraft(draft: WeeklyReport | null): void {
    if (draft === null) {
      localStorage.removeItem(STORAGE_KEY_REPORT_DRAFT);
    } else {
      safeSetJson(STORAGE_KEY_REPORT_DRAFT, draft);
    }
  },

  // --- Admin SOPs & Snippets ---
  getAdminSops(): AdminSopItem[] {
    const list = safeGetJson<AdminSopItem[]>(STORAGE_KEY_ADMIN_SOPS, []);
    if (!list || list.length === 0) {
      safeSetJson(STORAGE_KEY_ADMIN_SOPS, DEFAULT_ADMIN_SOPS);
      return [...DEFAULT_ADMIN_SOPS];
    }
    return list;
  },
  saveAdminSops(sops: AdminSopItem[]): void {
    safeSetJson(STORAGE_KEY_ADMIN_SOPS, sops);
  },
  getAdminSnippets(): AdminSnippetItem[] {
    const snippets = safeGetJson<AdminSnippetItem[]>(STORAGE_KEY_ADMIN_SNIPPETS, []);
    if (!snippets || snippets.length === 0) {
      safeSetJson(STORAGE_KEY_ADMIN_SNIPPETS, DEFAULT_ADMIN_SNIPPETS);
      return [...DEFAULT_ADMIN_SNIPPETS];
    }
    return snippets;
  },
  saveAdminSnippets(snippets: AdminSnippetItem[]): void {
    safeSetJson(STORAGE_KEY_ADMIN_SNIPPETS, snippets);
  },

  // --- User Accounts ---
  getUserAccounts(): UserAccountsMap {
    return safeGetJson<UserAccountsMap>(STORAGE_KEY_AUTH_USERS, {});
  },
  saveUserAccounts(users: UserAccountsMap): void {
    safeSetJson(STORAGE_KEY_AUTH_USERS, users);
  },

  // --- Google & Gemini Keys & Settings ---
  getGmail(): string {
    return (localStorage.getItem(STORAGE_KEY_GMAIL) || '').trim().toLowerCase();
  },
  setGmail(email: string): void {
    localStorage.setItem(STORAGE_KEY_GMAIL, email.trim().toLowerCase());
  },
  getDeviceRole(): 'mob' | 'pc' {
    const saved = localStorage.getItem(STORAGE_KEY_DEVICE_ROLE);
    if (saved === 'mob' || saved === 'pc') return saved;
    return (window.__DEVICE_ENV__ || 'pc') as 'mob' | 'pc';
  },
  setDeviceRole(role: 'mob' | 'pc'): void {
    localStorage.setItem(STORAGE_KEY_DEVICE_ROLE, role);
  },
  getGoogleClientId(): string {
    return localStorage.getItem(STORAGE_KEY_GD_CLIENT_ID) || DEFAULT_GOOGLE_CLIENT_ID;
  },
  getGeminiApiKey(): string {
    const custom = localStorage.getItem(STORAGE_KEY_GEMINI_KEY);
    if (custom && custom.trim()) return custom.trim();
    return DEFAULT_GEMINI_API_KEY;
  },
  getGithubToken(): string {
    return localStorage.getItem(STORAGE_KEY_GH_TOKEN) || '';
  },
  getGithubGistId(): string {
    return localStorage.getItem(STORAGE_KEY_GH_GIST_ID) || '';
  },
  getGoogleDriveToken(): string {
    return localStorage.getItem(STORAGE_KEY_GD_TOKEN) || '';
  },
  isAutoSyncEnabled(): boolean {
    return localStorage.getItem(STORAGE_KEY_AUTO_SYNC) !== 'false';
  },

  // --- Initial Clean Slate ---
  applyCleanSlateInit(): void {
    if (typeof window === 'undefined') return;
    if (!localStorage.getItem(CLEAN_INIT_FLAG)) {
      // 保留重要設定，清空舊測試日誌
      localStorage.setItem(CLEAN_INIT_FLAG, 'true');
    }
  },
};
