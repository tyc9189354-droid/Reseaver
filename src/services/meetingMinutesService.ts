import { MeetingMinuteRecord } from '../types';
import { StorageService } from './storageService';

export const MeetingMinutesService = {
  getStoredMinutes(): MeetingMinuteRecord[] {
    return StorageService.getMeetingMinutes();
  },

  getMinuteById(id: string): MeetingMinuteRecord | undefined {
    return this.getStoredMinutes().find((m) => m.id === id);
  },

  saveMinuteRecord(record: MeetingMinuteRecord): void {
    const list = this.getStoredMinutes();
    const idx = list.findIndex((m) => m.id === record.id);
    record.updatedAt = new Date().toISOString();
    if (idx >= 0) {
      list[idx] = record;
    } else {
      list.unshift(record);
    }
    StorageService.saveMeetingMinutes(list);
  },

  deleteMinuteRecord(id: string): void {
    const list = this.getStoredMinutes().filter((m) => m.id !== id);
    StorageService.saveMeetingMinutes(list);
  },
};
