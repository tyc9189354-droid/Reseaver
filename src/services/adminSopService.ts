import { AdminSopItem, AdminSnippetItem } from '../types';
import { StorageService } from './storageService';

export const AdminSopService = {
  getStoredSops(): AdminSopItem[] {
    return StorageService.getAdminSops();
  },

  saveSopItem(item: AdminSopItem): void {
    const list = this.getStoredSops();
    const idx = list.findIndex((s) => s.id === item.id);
    item.updatedAt = new Date().toISOString();
    if (idx >= 0) {
      list[idx] = item;
    } else {
      list.unshift(item);
    }
    StorageService.saveAdminSops(list);
  },

  deleteSopItem(id: string): void {
    const list = this.getStoredSops().filter((s) => s.id !== id);
    StorageService.saveAdminSops(list);
  },

  toggleStep(sopId: string, stepIndex: number): AdminSopItem | null {
    const list = this.getStoredSops();
    const sop = list.find((s) => s.id === sopId);
    if (!sop) return null;
    if (!sop.checkedSteps) sop.checkedSteps = [];
    const pos = sop.checkedSteps.indexOf(stepIndex);
    if (pos >= 0) {
      sop.checkedSteps.splice(pos, 1);
    } else {
      sop.checkedSteps.push(stepIndex);
    }
    sop.updatedAt = new Date().toISOString();
    StorageService.saveAdminSops(list);
    return sop;
  },

  // Snippets
  getStoredSnippets(): AdminSnippetItem[] {
    return StorageService.getAdminSnippets();
  },

  saveSnippetItem(item: AdminSnippetItem): void {
    const list = this.getStoredSnippets();
    const idx = list.findIndex((s) => s.id === item.id);
    if (idx >= 0) {
      list[idx] = item;
    } else {
      list.push(item);
    }
    StorageService.saveAdminSnippets(list);
  },

  deleteSnippetItem(id: string): void {
    const list = this.getStoredSnippets().filter((s) => s.id !== id);
    StorageService.saveAdminSnippets(list);
  },
};
