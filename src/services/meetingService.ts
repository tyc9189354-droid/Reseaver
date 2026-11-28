import { MeetingItem } from '../types';
import { StorageService } from './storageService';

export interface CountdownResult {
  number: string;
  displayHtml: string;
  unitText: string;
  summaryText: string;
  formattedDate: string;
  isPastOrNow: boolean;
}

export const MeetingService = {
  getStoredMeetings(): MeetingItem[] {
    const list = StorageService.getMeetings();
    if (!list || list.length === 0) {
      const defaultMeeting: MeetingItem = {
        id: 'default-advisor-meeting',
        title: '指導教授進度咪挺',
        targetTime: this.getNextDefaultMeetingTime(),
        repeatWeekly: true,
        updatedAt: new Date().toISOString(),
        description: '每週例行研究討論與論文進度檢核',
        color: '#3b82f6',
      };
      StorageService.saveMeetings([defaultMeeting]);
      StorageService.setActiveMeetingId(defaultMeeting.id);
      return [defaultMeeting];
    }
    return list;
  },

  getNextDefaultMeetingTime(): string {
    const d = new Date();
    d.setDate(d.getDate() + ((4 + 7 - d.getDay()) % 7 || 7)); // 預設下週四
    d.setHours(14, 0, 0, 0);
    const offset = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - offset).toISOString().slice(0, 16);
  },

  getActiveMeeting(): MeetingItem {
    const meetings = this.getStoredMeetings();
    const activeId = StorageService.getActiveMeetingId();
    const found = meetings.find((m) => m.id === activeId);
    return found || meetings[0];
  },

  setActiveMeeting(id: string): void {
    StorageService.setActiveMeetingId(id);
  },

  saveMeetingItem(item: MeetingItem): void {
    const list = this.getStoredMeetings();
    const idx = list.findIndex((m) => m.id === item.id);
    item.updatedAt = new Date().toISOString();
    if (idx >= 0) {
      list[idx] = item;
    } else {
      list.push(item);
    }
    StorageService.saveMeetings(list);
  },

  deleteMeetingItem(id: string): void {
    let list = this.getStoredMeetings();
    list = list.filter((m) => m.id !== id);
    StorageService.saveMeetings(list);
    if (StorageService.getActiveMeetingId() === id) {
      StorageService.setActiveMeetingId(list[0]?.id || null);
    }
  },

  getDetailedCountdown(timeStr: string, repeatWeekly = true): CountdownResult {
    let target = new Date(timeStr);
    const now = new Date();
    if (repeatWeekly && target.getTime() < now.getTime()) {
      while (target.getTime() < now.getTime()) {
        target.setDate(target.getDate() + 7);
      }
    }
    const diffMs = target.getTime() - now.getTime();
    const y = target.getFullYear();
    const m = (target.getMonth() + 1).toString().padStart(2, '0');
    const d = target.getDate().toString().padStart(2, '0');
    const hh = target.getHours().toString().padStart(2, '0');
    const mm = target.getMinutes().toString().padStart(2, '0');
    const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
    const dayName = weekDays[target.getDay()];
    const formattedDate = `${y}/${m}/${d} (${dayName}) ${hh}:${mm}`;

    if (diffMs <= 0) {
      return {
        number: '進行中',
        displayHtml: '<span class="text-emerald-400 font-bold">進行中</span>',
        unitText: '倒數結束 · 咪挺進行中',
        summaryText: '進行中',
        formattedDate,
        isPastOrNow: true,
      };
    }

    const totalMinutes = Math.floor(diffMs / 60000);
    const days = Math.floor(totalMinutes / (24 * 60));
    const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
    const minutes = totalMinutes % 60;

    let displayHtml = '';
    let number = '';
    let summaryText = '';
    let unitText = '';

    if (days >= 1) {
      number = `${days}`;
      unitText = hours > 0 ? `天 ${hours} 小時` : '天';
      summaryText = `${days} 天 ${hours} 小時`;
      displayHtml = `<span class="text-brand-400 font-black">${days}</span> <span class="text-sm font-normal text-slate-400">天 ${hours} 小時</span>`;
    } else if (hours >= 1) {
      number = `${hours}`;
      unitText = `小時 ${minutes} 分鐘`;
      summaryText = `${hours} 小時 ${minutes} 分鐘`;
      displayHtml = `<span class="text-amber-400 font-black">${hours}</span> <span class="text-sm font-normal text-slate-400">小時 ${minutes} 分</span>`;
    } else {
      number = `${minutes}`;
      unitText = '分鐘（倒數衝刺！）';
      summaryText = `${minutes} 分鐘`;
      displayHtml = `<span class="text-rose-400 font-black animate-pulse">${minutes}</span> <span class="text-sm font-normal text-rose-300">分鐘</span>`;
    }

    return {
      number,
      displayHtml,
      unitText,
      summaryText,
      formattedDate,
      isPastOrNow: false,
    };
  },
};
