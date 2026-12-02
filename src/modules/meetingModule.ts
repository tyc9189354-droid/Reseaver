import { MeetingItem } from '../types';
import { MeetingService } from '../services/meetingService';
import { StorageService } from '../services/storageService';
import { escapeHtml } from '../utils/helpers';
import { showToast } from '../utils/toast';

export function getStoredMeetings(): MeetingItem[] {
  return MeetingService.getStoredMeetings();
}

export function saveStoredMeetings(meetings: MeetingItem[]): void {
  StorageService.saveMeetings(meetings);
  renderMeetingsUI();
  if (typeof (window as any).triggerPersonalCloudSync === 'function') {
    (window as any).triggerPersonalCloudSync();
  }
}

export function getActiveMeetingId(): string | null {
  const meetings = getStoredMeetings();
  if (meetings.length === 0) return null;
  const savedId = StorageService.getActiveMeetingId();
  if (savedId && meetings.some((m) => m.id === savedId)) return savedId;
  return meetings[0].id;
}

export function setActiveMeetingId(id: string): void {
  StorageService.setActiveMeetingId(id);
  renderMeetingsUI();
  if (typeof (window as any).generateReportFromLogs === 'function') {
    (window as any).generateReportFromLogs();
  }
}

export function getSimpleCountdown(timeStr: string, repeatWeekly = true): { badge: string } {
  let target = new Date(timeStr).getTime();
  const now = Date.now();
  if (repeatWeekly && target < now) {
    while (target < now) target += 7 * 86400000;
  }
  const diffMs = target - now;
  if (diffMs <= 0) return { badge: '進行中' };
  const totalMinutes = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMinutes / (24 * 60));
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) {
    return { badge: `${days}天${hours > 0 ? `${hours}時` : ''}${minutes > 0 ? `${minutes}分` : ''}` };
  }
  if (hours > 0) {
    return { badge: `${hours}時${minutes}分` };
  }
  return { badge: `${Math.max(1, minutes)}分後` };
}

export function getDetailedCountdown(timeStr: string, repeatWeekly = true) {
  return MeetingService.getDetailedCountdown(timeStr, repeatWeekly);
}

export function renderMeetingsUI(): void {
  const meetings = getStoredMeetings();
  const activeId = getActiveMeetingId();
  const tabsBar = document.getElementById('meetingTabsBar');

  if (tabsBar) {
    if (meetings.length === 0) {
      tabsBar.innerHTML = `
        <button onclick="openMeetingModal()" class="py-1 px-3 text-[11px] rounded-lg bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 font-semibold flex items-center gap-1">
          <i data-lucide="plus" class="w-3.5 h-3.5"></i> 新增第一個會議
        </button>
      `;
    } else {
      const pillsHtml = meetings
        .map((m) => {
          const isActive = m.id === activeId;
          const countdown = getSimpleCountdown(m.targetTime, m.repeatWeekly);
          return `
          <button onclick="setActiveMeetingId('${m.id}')" class="flex-shrink-0 py-1 px-2.5 rounded-lg text-[11px] font-semibold border flex items-center gap-1.5 transition ${
            isActive
              ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
              : 'bg-slate-800/90 text-slate-400 border-slate-700/80 hover:text-slate-200'
          }">
            <span>${escapeHtml(m.title)}</span>
            <span class="text-[10px] px-1 py-0.2 rounded ${
              isActive ? 'bg-indigo-800 text-indigo-100' : 'bg-slate-700 text-slate-300'
            }">${countdown.badge}</span>
          </button>
        `;
        })
        .join('');

      tabsBar.innerHTML = `
        ${pillsHtml}
        <button onclick="openMeetingModal()" title="新增/管理會議" class="flex-shrink-0 py-1 px-2.5 rounded-lg text-[11px] font-semibold bg-slate-800/60 text-indigo-300 hover:text-white border border-slate-700 hover:border-indigo-500/40 flex items-center gap-1 transition">
          <i data-lucide="plus" class="w-3.5 h-3.5"></i>
          <span>管理</span>
        </button>
      `;
    }
  }

  const activeMeeting = meetings.find((m) => m.id === activeId);
  const titleEl = document.getElementById('activeMeetingTitle');
  const daysEl = document.getElementById('countdownDays');
  const unitEl = document.getElementById('countdownUnitText');
  const dateEl = document.getElementById('meetingTargetDateText');

  if (!activeMeeting) {
    if (titleEl) titleEl.textContent = '尚無會議倒數';
    if (daysEl) daysEl.textContent = '--';
    if (unitEl) unitEl.textContent = '點擊自訂新增';
    if (dateEl) dateEl.textContent = '目標時間：未設定';
  } else {
    if (titleEl) titleEl.textContent = activeMeeting.title;
    const info = getDetailedCountdown(activeMeeting.targetTime, activeMeeting.repeatWeekly);
    if (daysEl) daysEl.innerHTML = info.displayHtml || info.number;
    if (unitEl) unitEl.textContent = info.unitText;
    if (dateEl) {
      dateEl.textContent = `目標時間：${info.formattedDate}${activeMeeting.repeatWeekly ? ' (每週循環)' : ''}`;
    }
  }

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function openMeetingModal(): void {
  const modal = document.getElementById('meetingModal');
  if (modal) modal.classList.remove('hidden');
  renderMeetingListInModal();
  resetMeetingForm();
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function editActiveMeetingTime(): void {
  const activeId = getActiveMeetingId();
  openMeetingModal();
  if (activeId) {
    editMeetingItem(activeId);
    const timeInput = document.getElementById('meetTimeInput') as HTMLInputElement | null;
    if (timeInput) setTimeout(() => timeInput.focus(), 60);
  }
}

export function adjustMeetingTimeOffset(minutesOffset: number): void {
  const timeInput = document.getElementById('meetTimeInput') as HTMLInputElement | null;
  if (!timeInput) return;
  const baseDate = timeInput.value ? new Date(timeInput.value) : new Date();
  if (isNaN(baseDate.getTime())) return;
  baseDate.setMinutes(baseDate.getMinutes() + minutesOffset);
  const pad = (n: number) => n.toString().padStart(2, '0');
  timeInput.value = `${baseDate.getFullYear()}-${pad(baseDate.getMonth() + 1)}-${pad(
    baseDate.getDate()
  )}T${pad(baseDate.getHours())}:${pad(baseDate.getMinutes())}`;
}

export function closeMeetingModal(): void {
  const modal = document.getElementById('meetingModal');
  if (modal) modal.classList.add('hidden');
  renderMeetingsUI();
}

export function renderMeetingListInModal(): void {
  const meetings = getStoredMeetings();
  const activeId = getActiveMeetingId();
  const container = document.getElementById('meetingListContainer');
  const label = document.getElementById('meetingCountLabel');
  if (label) label.textContent = meetings.length.toString();
  if (!container) return;

  if (meetings.length === 0) {
    container.innerHTML = `<div class="text-slate-500 text-xs py-3 text-center">尚無會議，請在下方新增。</div>`;
    return;
  }

  container.innerHTML = meetings
    .map((m) => {
      const isActive = m.id === activeId;
      const info = getDetailedCountdown(m.targetTime, m.repeatWeekly);
      return `
      <div class="bg-slate-850 bg-slate-800/80 border ${
        isActive ? 'border-indigo-500' : 'border-slate-700/60'
      } rounded-xl p-2.5 flex items-center justify-between gap-2">
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="text-xs font-bold text-white truncate">${escapeHtml(m.title)}</span>
            ${m.repeatWeekly ? '<span class="text-[9px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.2 rounded">每週循環</span>' : ''}
            ${isActive ? '<span class="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-bold">目前主倒數</span>' : ''}
          </div>
          <div class="text-[11px] text-slate-400 mt-0.5 truncate">${info.formattedDate} · <span class="text-indigo-400 font-semibold">${
        info.summaryText || info.number
      }</span></div>
        </div>
        <div class="flex items-center gap-1">
          <button onclick="setActiveMeetingId('${m.id}'); renderMeetingListInModal();" title="設為主顯示" class="p-1.5 text-slate-400 hover:text-amber-400 rounded">
            <i data-lucide="${isActive ? 'star' : 'star-off'}" class="w-4 h-4 ${isActive ? 'text-amber-400 fill-amber-400' : ''}"></i>
          </button>
          <button onclick="editMeetingItem('${m.id}')" title="編輯" class="p-1.5 text-slate-400 hover:text-sky-400 rounded">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
          </button>
          <button onclick="deleteMeetingItem('${m.id}')" title="刪除" class="p-1.5 text-slate-400 hover:text-rose-400 rounded">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `;
    })
    .join('');

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function saveMeetingItem(): void {
  const titleInput = document.getElementById('meetTitleInput') as HTMLInputElement | null;
  const timeInput = document.getElementById('meetTimeInput') as HTMLInputElement | null;
  const repeatCheck = document.getElementById('meetRepeatCheck') as HTMLInputElement | null;
  const editIdInput = document.getElementById('editMeetingId') as HTMLInputElement | null;

  const title = titleInput?.value.trim() || '';
  const targetTime = timeInput?.value || '';
  const repeatWeekly = repeatCheck ? repeatCheck.checked : true;
  const editId = editIdInput?.value || '';

  if (!title || !targetTime) return showToast('請完整輸入會議名稱與時間！');

  const meetings = getStoredMeetings();
  const nowIso = new Date().toISOString();

  if (editId) {
    const idx = meetings.findIndex((m) => m.id === editId);
    if (idx !== -1) {
      meetings[idx].title = title;
      meetings[idx].targetTime = new Date(targetTime).toISOString();
      meetings[idx].repeatWeekly = repeatWeekly;
      meetings[idx].updatedAt = nowIso;
    }
    showToast('已更新會議設定！');
  } else {
    const newMeet: MeetingItem = {
      id: `meet-${Date.now()}`,
      title,
      targetTime: new Date(targetTime).toISOString(),
      repeatWeekly,
      updatedAt: nowIso,
    };
    meetings.push(newMeet);
    setActiveMeetingId(newMeet.id);
    showToast('🎉 已成功新增會議！');
  }

  saveStoredMeetings(meetings);
  resetMeetingForm();
  renderMeetingListInModal();
  if (typeof (window as any).generateReportFromLogs === 'function') {
    (window as any).generateReportFromLogs(false);
  }
}

export function editMeetingItem(id: string): void {
  const meetings = getStoredMeetings();
  const m = meetings.find((item) => item.id === id);
  if (!m) return;

  const editIdInput = document.getElementById('editMeetingId') as HTMLInputElement | null;
  const titleInput = document.getElementById('meetTitleInput') as HTMLInputElement | null;
  const timeInput = document.getElementById('meetTimeInput') as HTMLInputElement | null;
  const repeatCheck = document.getElementById('meetRepeatCheck') as HTMLInputElement | null;
  const formTitle = document.getElementById('meetingFormTitle');
  const btnText = document.getElementById('saveMeetingBtnText');
  const cancelBtn = document.getElementById('cancelEditMeetingBtn');

  if (editIdInput) editIdInput.value = m.id;
  if (titleInput) titleInput.value = m.title;

  const d = new Date(m.targetTime);
  const pad = (n: number) => n.toString().padStart(2, '0');
  if (timeInput) {
    timeInput.value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(
      d.getMinutes()
    )}`;
  }
  if (repeatCheck) repeatCheck.checked = !!m.repeatWeekly;
  if (formTitle) formTitle.innerHTML = '<i data-lucide="edit-3" class="w-3.5 h-3.5 text-sky-400"></i> 編輯會議';
  if (btnText) btnText.textContent = '更新會議';
  if (cancelBtn) cancelBtn.classList.remove('hidden');

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function deleteMeetingItem(id: string): void {
  if (!confirm('確定要刪除這個會議嗎？')) return;
  saveStoredMeetings(getStoredMeetings().filter((m) => m.id !== id));
  renderMeetingListInModal();
  showToast('已刪除會議');
}

export function resetMeetingForm(): void {
  const editIdInput = document.getElementById('editMeetingId') as HTMLInputElement | null;
  const titleInput = document.getElementById('meetTitleInput') as HTMLInputElement | null;
  const timeInput = document.getElementById('meetTimeInput') as HTMLInputElement | null;
  const repeatCheck = document.getElementById('meetRepeatCheck') as HTMLInputElement | null;
  const formTitle = document.getElementById('meetingFormTitle');
  const btnText = document.getElementById('saveMeetingBtnText');
  const cancelBtn = document.getElementById('cancelEditMeetingBtn');

  if (editIdInput) editIdInput.value = '';
  if (titleInput) titleInput.value = '';

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(14, 0, 0, 0);
  const pad = (n: number) => n.toString().padStart(2, '0');
  if (timeInput) {
    timeInput.value = `${tomorrow.getFullYear()}-${pad(tomorrow.getMonth() + 1)}-${pad(
      tomorrow.getDate()
    )}T14:00`;
  }
  if (repeatCheck) repeatCheck.checked = true;
  if (formTitle) formTitle.innerHTML = '<i data-lucide="plus-circle" class="w-3.5 h-3.5 text-sky-400"></i> 新增會議';
  if (btnText) btnText.textContent = '儲存會議';
  if (cancelBtn) cancelBtn.classList.add('hidden');

  if (typeof lucide !== 'undefined') lucide.createIcons();
}
