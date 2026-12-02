import {
  LogEntry,
  MeetingItem,
  PaperCapsule,
  LabLogEntry,
  AdminSopItem,
  AdminSnippetItem,
  MeetingMinuteRecord,
  ReseaverSyncPayload,
} from '../types';
import {
  STORAGE_KEY_LOGS,
  STORAGE_KEY_MEETINGS,
  STORAGE_KEY_ACTIVE_MEETING,
  STORAGE_KEY_PAPERS,
  STORAGE_KEY_LABLOGS,
  STORAGE_KEY_ADMIN_SOPS,
  STORAGE_KEY_ADMIN_SNIPPETS,
  STORAGE_KEY_MINUTES,
  STORAGE_KEY_REPORT_DRAFT,
  STORAGE_KEY_LOCAL_UPDATED_AT,
} from '../config/constants';

export const SyncService = {
  /**
   * 打包本機所有資料為單一傳輸物件
   */
  exportPayload(): ReseaverSyncPayload {
    const getLocal = (key: string, fallback: any = []) => {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    };

    const localUpdatedAt = localStorage.getItem(STORAGE_KEY_LOCAL_UPDATED_AT);

    return {
      version: '1.5.0',
      timestamp: localUpdatedAt || new Date().toISOString(),
      logs: getLocal(STORAGE_KEY_LOGS, []),
      meetings: getLocal(STORAGE_KEY_MEETINGS, []),
      activeMeetingId: localStorage.getItem(STORAGE_KEY_ACTIVE_MEETING) || null,
      papers: getLocal(STORAGE_KEY_PAPERS, []),
      labLogs: getLocal(STORAGE_KEY_LABLOGS, []),
      adminSops: getLocal(STORAGE_KEY_ADMIN_SOPS, []),
      adminSnippets: getLocal(STORAGE_KEY_ADMIN_SNIPPETS, []),
      minutes: getLocal(STORAGE_KEY_MINUTES, []),
      reportDraft: getLocal(STORAGE_KEY_REPORT_DRAFT, null),
    };
  },

  /**
   * 智慧雙向合併：依照 ID 去重並比較修改時間覆寫
   */
  importAndMerge(remote: ReseaverSyncPayload): {
    addedLogs: number;
    addedPapers: number;
    addedMeetings: number;
    addedSops: number;
    addedMinutes: number;
    hasUpdates: boolean;
  } {
    let hasUpdates = false;
    const mergeById = <T extends { id: string; updatedAt?: string; createdAt?: string }>(
      local: T[],
      remoteList: T[] = [],
      isMeeting = false
    ): { merged: T[]; added: number } => {
      const map = new Map<string, T>();
      local.forEach((item) => map.set(item.id, item));
      let added = 0;
      remoteList.forEach((item) => {
        if (!map.has(item.id)) {
          map.set(item.id, item);
          added++;
          hasUpdates = true;
        } else {
          const existing = map.get(item.id)!;
          const remoteTime = new Date(item.updatedAt || item.createdAt || (isMeeting ? remote.timestamp : 0) || 0).getTime();
          const localTime = new Date(existing.updatedAt || existing.createdAt || 0).getTime();
          if (remoteTime > localTime || (isMeeting && JSON.stringify(item) !== JSON.stringify(existing))) {
            map.set(item.id, { ...existing, ...item });
            hasUpdates = true;
          }
        }
      });
      return { merged: Array.from(map.values()), added };
    };

    const current = this.exportPayload();

    const mergedLogs = mergeById(current.logs, remote.logs);
    const mergedMeetings = mergeById(current.meetings, remote.meetings, true);
    const mergedPapers = mergeById(current.papers, remote.papers);
    const mergedLabLogs = mergeById(current.labLogs, remote.labLogs);
    const mergedAdminSops = mergeById(current.adminSops || [], remote.adminSops || []);
    const mergedMinutes = mergeById(current.minutes || [], remote.minutes || []);

    // 儲存回 localStorage
    localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(mergedLogs.merged));
    localStorage.setItem(STORAGE_KEY_MEETINGS, JSON.stringify(mergedMeetings.merged));
    localStorage.setItem(STORAGE_KEY_PAPERS, JSON.stringify(mergedPapers.merged));
    localStorage.setItem(STORAGE_KEY_LABLOGS, JSON.stringify(mergedLabLogs.merged));
    localStorage.setItem(STORAGE_KEY_ADMIN_SOPS, JSON.stringify(mergedAdminSops.merged));
    localStorage.setItem(STORAGE_KEY_MINUTES, JSON.stringify(mergedMinutes.merged));

    if (Array.isArray(remote.adminSnippets) && remote.adminSnippets.length > 0) {
      const localSnippets = (current.adminSnippets || []) as AdminSnippetItem[];
      const snipMap = new Map<string, AdminSnippetItem>();
      localSnippets.forEach((s) => snipMap.set(s.id, s));
      remote.adminSnippets.forEach((s) => {
        if (!snipMap.has(s.id)) {
          snipMap.set(s.id, s);
          hasUpdates = true;
        }
      });
      localStorage.setItem(STORAGE_KEY_ADMIN_SNIPPETS, JSON.stringify(Array.from(snipMap.values())));
    }

    if (remote.reportDraft && remote.reportDraft.updatedAt) {
      const remoteDraftTime = new Date(remote.reportDraft.updatedAt).getTime();
      const localDraftTime = current.reportDraft?.updatedAt
        ? new Date(current.reportDraft.updatedAt).getTime()
        : 0;
      if (remoteDraftTime > localDraftTime) {
        localStorage.setItem(STORAGE_KEY_REPORT_DRAFT, JSON.stringify(remote.reportDraft));
        hasUpdates = true;
      }
    }

    if (remote.activeMeetingId && remote.activeMeetingId !== current.activeMeetingId) {
      localStorage.setItem(STORAGE_KEY_ACTIVE_MEETING, remote.activeMeetingId);
      hasUpdates = true;
    }

    return {
      addedLogs: mergedLogs.added,
      addedMeetings: mergedMeetings.added,
      addedPapers: mergedPapers.added,
      addedSops: mergedAdminSops.added,
      addedMinutes: mergedMinutes.added,
      hasUpdates,
    };
  },

  /**
   * 根據 Gmail 帳號與角色計算專屬通道 Peer ID
   */
  async getGmailSyncPeerIds(gmail: string, role: 'mob' | 'pc'): Promise<{ myId: string; targetId: string }> {
    const clean = gmail.trim().toLowerCase();
    let hash = '';
    try {
      const enc = new TextEncoder().encode(clean);
      const buf = await crypto.subtle.digest('SHA-256', enc);
      const hashArr = Array.from(new Uint8Array(buf));
      hash = hashArr
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .slice(0, 12);
    } catch {
      let h = 0;
      for (let i = 0; i < clean.length; i++) {
        h = (h << 5) - h + clean.charCodeAt(i);
        h |= 0;
      }
      hash = Math.abs(h).toString(36).padStart(8, '0').slice(0, 8);
    }
    const targetRole = role === 'mob' ? 'pc' : 'mob';
    return {
      myId: `res-gm-${hash}-${role}`,
      targetId: `res-gm-${hash}-${targetRole}`,
    };
  },
};
