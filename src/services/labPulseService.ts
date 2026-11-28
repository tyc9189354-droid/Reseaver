import { LogEntry, LogCategory } from '../types';
import { StorageService } from './storageService';

export const LabPulseService = {
  getLogs(): LogEntry[] {
    return StorageService.getLogs();
  },

  addLog(category: LogCategory, content: string, tags: string[]): LogEntry {
    const logs = this.getLogs();
    const newEntry: LogEntry = {
      id: `log-${Date.now()}`,
      category,
      content,
      tags,
      createdAt: new Date().toISOString(),
    };
    logs.unshift(newEntry);
    StorageService.saveLogs(logs);
    return newEntry;
  },

  deleteLog(id: string): void {
    const logs = this.getLogs().filter((l) => l.id !== id);
    StorageService.saveLogs(logs);
  },

  toggleArchiveLog(id: string): LogEntry | null {
    const logs = this.getLogs();
    const item = logs.find((l) => l.id === id);
    if (!item) return null;
    item.isArchived = !item.isArchived;
    StorageService.saveLogs(logs);
    return item;
  },

  filterLogs(category: string, filter: 'all' | 'unarchived' | 'archived', query = ''): LogEntry[] {
    let list = this.getLogs();
    if (category !== 'all') {
      list = list.filter((l) => l.category === category);
    }
    if (filter === 'unarchived') {
      list = list.filter((l) => !l.isArchived);
    } else if (filter === 'archived') {
      list = list.filter((l) => l.isArchived);
    }
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (l) => l.content.toLowerCase().includes(q) || l.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return list;
  },
};
