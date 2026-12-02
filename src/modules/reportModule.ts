import { StorageService } from '../services/storageService';
import { MeetingService } from '../services/meetingService';
import { LabPulseService } from '../services/labPulseService';
import { MeetingMinutesService } from '../services/meetingMinutesService';
import { AiService } from '../services/aiService';
import { STORAGE_KEY_REPORT_DRAFT } from '../config/constants';
import { escapeHtml } from '../utils/helpers';
import { showToast } from '../utils/toast';

const STORAGE_KEY_INCLUDE_ADMIN = 'reseaver_include_admin_report';

export function getStoredReportDraft(): any {
  return StorageService.getReportDraft();
}

export function getIncludeAdminReport(): boolean {
  const v = localStorage.getItem(STORAGE_KEY_INCLUDE_ADMIN);
  return v === null ? true : v === 'true';
}

export function toggleIncludeAdminReport(checked: boolean): void {
  localStorage.setItem(STORAGE_KEY_INCLUDE_ADMIN, checked ? 'true' : 'false');
  syncReportSidePreviews();
}

export function getSectionMarkdown(sectionId: string): string {
  const container = document.getElementById(sectionId);
  if (!container) return '';

  const itemsContainer = container.querySelector('.checklist-items-container');
  if (!itemsContainer) {
    return (container as HTMLElement).innerText ? (container as HTMLElement).innerText.trim() : '';
  }

  const rows = itemsContainer.querySelectorAll('.checklist-item, .checklist-header');
  const lines: string[] = [];

  rows.forEach((row) => {
    if (row.classList.contains('checklist-header')) {
      const hText =
        row.querySelector('.checklist-header-text')?.textContent?.trim() || row.textContent?.trim() || '';
      if (hText) lines.push(hText);
    } else {
      const cb = row.querySelector('.checklist-checkbox') as HTMLInputElement | null;
      const isChecked = cb ? cb.checked : false;
      const dateBadge = row.querySelector('.checklist-date-badge');
      const dateStr = dateBadge ? dateBadge.getAttribute('data-date') : '';
      const textEl = row.querySelector('.checklist-text') as HTMLElement | null;
      const text = textEl ? textEl.innerText.trim() : '';

      if (text || dateStr) {
        let prefix = `- [${isChecked ? 'x' : ' '}] `;
        if (dateStr) {
          prefix += `[指派時間: ${dateStr}] `;
        }
        lines.push(`${prefix}${text}`);
      }
    }
  });

  return lines.join('\n').trim();
}

export function setSectionMarkdown(sectionId: string, markdownStr: string): void {
  const container = document.getElementById(sectionId);
  if (!container) return;

  if (sectionId === 'sectionDone') {
    (container as HTMLElement).innerText = markdownStr || '';
    return;
  }

  renderChecklistSection(sectionId, markdownStr);
}

export function renderChecklistSection(sectionId: string, markdownStr: string): void {
  const container = document.getElementById(sectionId);
  if (!container) return;

  const isBlocker = sectionId === 'sectionBlockers';
  const isDiscussion = sectionId === 'sectionDiscussions';
  const isAdmin = sectionId === 'sectionAdminTasks';
  const accentColor = isBlocker
    ? 'text-rose-500 focus:ring-rose-500 accent-rose-500'
    : isDiscussion
    ? 'text-amber-500 focus:ring-amber-500 accent-amber-500'
    : isAdmin
    ? 'text-purple-500 focus:ring-purple-500 accent-purple-500'
    : 'text-sky-500 focus:ring-sky-500 accent-sky-500';

  const lines = (markdownStr || '').split('\n').map((l) => l.trim()).filter(Boolean);
  let html = `<div class="checklist-items-container space-y-2" data-section="${sectionId}">`;
  let hasValidItems = false;

  lines.forEach((line) => {
    if (/^(?:【|###|##|\*\*)/.test(line)) {
      html += `
        <div class="checklist-header text-[11px] font-bold text-slate-400 py-1 border-b border-slate-800/80 mt-2 mb-1 flex items-center justify-between select-none">
          <span class="checklist-header-text">${escapeHtml(line)}</span>
        </div>`;
      return;
    }

    let isChecked = false;
    let cleanText = line;
    if (/^[-*•]?\s*\[([xX])\]/.test(cleanText)) {
      isChecked = true;
      cleanText = cleanText.replace(/^[-*•]?\s*\[([xX])\]\s*/, '');
    } else if (/^[-*•]?\s*\[\s*\]/.test(cleanText)) {
      isChecked = false;
      cleanText = cleanText.replace(/^[-*•]?\s*\[\s*\]\s*/, '');
    } else {
      cleanText = cleanText.replace(/^[-*•]\s*/, '').replace(/^\d+[\.、]\s*/, '');
    }

    let dateBadgeHtml = '';
    const dateMatch = cleanText.match(/\[(?:指派時間|指派日期):\s*(\d{4}-\d{2}-\d{2})(?:\s+\d{1,2}:\d{2})?\]/);
    if (dateMatch) {
      const dateStr = dateMatch[1];
      cleanText = cleanText
        .replace(/\[(?:指派時間|指派日期):\s*(\d{4}-\d{2}-\d{2})(?:\s+\d{1,2}:\d{2})?\]\s*/, '')
        .trim();
      dateBadgeHtml = `<span class="checklist-date-badge inline-flex items-center gap-1 text-[10px] text-sky-300 bg-sky-950/80 border border-sky-800/70 px-1.5 py-0.5 rounded shrink-0 select-none font-medium" data-date="${dateStr}">📅 指派: ${dateStr}</span>`;
    }

    hasValidItems = true;
    html += `
      <div class="checklist-item flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg bg-slate-900/50 hover:bg-slate-850 border border-slate-800/70 transition group" data-checked="${isChecked}">
        <input type="checkbox" class="checklist-checkbox w-4 h-4 rounded bg-slate-950 border-slate-700 ${accentColor} cursor-pointer mt-0.5 shrink-0" ${
      isChecked ? 'checked' : ''
    } onchange="onChecklistCheckboxChange(this, '${sectionId}')">
        ${dateBadgeHtml}
        <div contenteditable="true" class="checklist-text flex-1 text-xs text-slate-200 outline-none leading-relaxed ${
          isChecked ? 'line-through text-slate-400 opacity-60' : ''
        }" oninput="onChecklistTextChange('${sectionId}')" onkeydown="onChecklistKeyDown(event, this, '${sectionId}')" placeholder="請輸入待辦項目...">${escapeHtml(
      cleanText
    )}</div>
        <button type="button" onclick="deleteChecklistRow(this, '${sectionId}')" title="刪除項目" class="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 text-xs px-1.5 py-0.5 transition shrink-0">✕</button>
      </div>`;
  });

  if (!hasValidItems && lines.length === 0) {
    html += `
      <div class="checklist-item flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg bg-slate-900/50 hover:bg-slate-850 border border-slate-800/70 transition group" data-checked="false">
        <input type="checkbox" class="checklist-checkbox w-4 h-4 rounded bg-slate-950 border-slate-700 ${accentColor} cursor-pointer mt-0.5 shrink-0" onchange="onChecklistCheckboxChange(this, '${sectionId}')">
        <div contenteditable="true" class="checklist-text flex-1 text-xs text-slate-200 outline-none leading-relaxed" oninput="onChecklistTextChange('${sectionId}')" onkeydown="onChecklistKeyDown(event, this, '${sectionId}')" placeholder="請輸入待辦項目..."></div>
        <button type="button" onclick="deleteChecklistRow(this, '${sectionId}')" title="刪除項目" class="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 text-xs px-1.5 py-0.5 transition shrink-0">✕</button>
      </div>`;
  }

  html += `</div>`;

  html += `
    <div class="mt-2.5 flex items-center justify-between">
      <button type="button" onclick="addChecklistRow('${sectionId}')" class="text-[11px] text-slate-400 hover:text-slate-200 hover:bg-slate-800/90 px-2.5 py-1 rounded-lg border border-dashed border-slate-700/80 transition flex items-center gap-1.5 cursor-pointer">
        <i data-lucide="plus" class="w-3.5 h-3.5"></i>
        <span>新增待辦項目</span>
      </button>
      <span class="text-[10px] text-slate-500 select-none">點擊左側勾選框打勾 · 支援直接打字與 Enter 換行</span>
    </div>`;

  container.innerHTML = html;
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function onChecklistCheckboxChange(checkbox: HTMLInputElement, sectionId: string): void {
  const row = checkbox.closest('.checklist-item') as HTMLElement | null;
  if (!row) return;
  const textEl = row.querySelector('.checklist-text');
  const isChecked = checkbox.checked;
  row.dataset.checked = isChecked ? 'true' : 'false';
  if (textEl) {
    if (isChecked) {
      textEl.classList.add('line-through', 'text-slate-400', 'opacity-60');
    } else {
      textEl.classList.remove('line-through', 'text-slate-400', 'opacity-60');
    }
  }
  saveReportDraft();
  syncReportSidePreviews();
}

export function onChecklistTextChange(_sectionId: string): void {
  saveReportDraft();
  syncReportSidePreviews();
}

export function onChecklistKeyDown(e: KeyboardEvent, el: HTMLElement, sectionId: string): void {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    const row = el.closest('.checklist-item');
    if (!row || !row.parentNode) return;
    const newRow = document.createElement('div');
    const isBlocker = sectionId === 'sectionBlockers';
    const isDiscussion = sectionId === 'sectionDiscussions';
    const isAdmin = sectionId === 'sectionAdminTasks';
    const accentColor = isBlocker
      ? 'text-rose-500 focus:ring-rose-500 accent-rose-500'
      : isDiscussion
      ? 'text-amber-500 focus:ring-amber-500 accent-amber-500'
      : isAdmin
      ? 'text-purple-500 focus:ring-purple-500 accent-purple-500'
      : 'text-sky-500 focus:ring-sky-500 accent-sky-500';

    newRow.className =
      'checklist-item flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg bg-slate-900/50 hover:bg-slate-850 border border-slate-800/70 transition group';
    newRow.dataset.checked = 'false';
    newRow.innerHTML = `
      <input type="checkbox" class="checklist-checkbox w-4 h-4 rounded bg-slate-950 border-slate-700 ${accentColor} cursor-pointer mt-0.5 shrink-0" onchange="onChecklistCheckboxChange(this, '${sectionId}')">
      <div contenteditable="true" class="checklist-text flex-1 text-xs text-slate-200 outline-none leading-relaxed" oninput="onChecklistTextChange('${sectionId}')" onkeydown="onChecklistKeyDown(event, this, '${sectionId}')" placeholder="請輸入待辦項目..."></div>
      <button type="button" onclick="deleteChecklistRow(this, '${sectionId}')" title="刪除項目" class="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 text-xs px-1.5 py-0.5 transition shrink-0">✕</button>
    `;
    row.parentNode.insertBefore(newRow, row.nextSibling);
    const newTextEl = newRow.querySelector('.checklist-text') as HTMLElement | null;
    if (newTextEl) newTextEl.focus();
    saveReportDraft();
    syncReportSidePreviews();
  } else if (e.key === 'Backspace' && el.innerText.trim() === '') {
    const row = el.closest('.checklist-item') as HTMLElement | null;
    if (row && row.parentNode && row.parentNode.children.length > 1) {
      e.preventDefault();
      const prev = row.previousElementSibling as HTMLElement | null;
      row.remove();
      if (prev) {
        const textEl = prev.querySelector('.checklist-text') as HTMLElement | null;
        if (textEl) textEl.focus();
      }
      saveReportDraft();
      syncReportSidePreviews();
    }
  }
}

export function deleteChecklistRow(btn: HTMLElement, _sectionId: string): void {
  const row = btn.closest('.checklist-item');
  if (row) {
    row.remove();
    saveReportDraft();
    syncReportSidePreviews();
  }
}

export function addChecklistRow(sectionId: string): void {
  const container = document.getElementById(sectionId);
  const itemsContainer = container?.querySelector('.checklist-items-container');
  if (!itemsContainer) return;

  const isBlocker = sectionId === 'sectionBlockers';
  const isDiscussion = sectionId === 'sectionDiscussions';
  const isAdmin = sectionId === 'sectionAdminTasks';
  const accentColor = isBlocker
    ? 'text-rose-500 focus:ring-rose-500 accent-rose-500'
    : isDiscussion
    ? 'text-amber-500 focus:ring-amber-500 accent-amber-500'
    : isAdmin
    ? 'text-purple-500 focus:ring-purple-500 accent-purple-500'
    : 'text-sky-500 focus:ring-sky-500 accent-sky-500';

  const newRow = document.createElement('div');
  newRow.className =
    'checklist-item flex items-start gap-2.5 py-1.5 px-2.5 rounded-lg bg-slate-900/50 hover:bg-slate-850 border border-slate-800/70 transition group';
  newRow.dataset.checked = 'false';
  newRow.innerHTML = `
    <input type="checkbox" class="checklist-checkbox w-4 h-4 rounded bg-slate-950 border-slate-700 ${accentColor} cursor-pointer mt-0.5 shrink-0" onchange="onChecklistCheckboxChange(this, '${sectionId}')">
    <div contenteditable="true" class="checklist-text flex-1 text-xs text-slate-200 outline-none leading-relaxed" oninput="onChecklistTextChange('${sectionId}')" onkeydown="onChecklistKeyDown(event, this, '${sectionId}')" placeholder="請輸入待辦項目..."></div>
    <button type="button" onclick="deleteChecklistRow(this, '${sectionId}')" title="刪除項目" class="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 text-xs px-1.5 py-0.5 transition shrink-0">✕</button>
  `;
  itemsContainer.appendChild(newRow);
  const textEl = newRow.querySelector('.checklist-text') as HTMLElement | null;
  if (textEl) textEl.focus();
  saveReportDraft();
  syncReportSidePreviews();
}

export function saveReportDraft(): void {
  const sDone = (document.getElementById('sectionDone') as HTMLElement | null)?.innerText || '';
  const draft = {
    done: sDone,
    blockers: getSectionMarkdown('sectionBlockers'),
    discussions: getSectionMarkdown('sectionDiscussions'),
    nextSteps: getSectionMarkdown('sectionNextSteps'),
    adminTasks: getSectionMarkdown('sectionAdminTasks'),
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY_REPORT_DRAFT, JSON.stringify(draft));
  if (typeof (window as any).triggerPersonalCloudSync === 'function') {
    (window as any).triggerPersonalCloudSync();
  }
}

export function setupReportAutoSave(): void {
  const sDone = document.getElementById('sectionDone');
  if (sDone) {
    sDone.addEventListener('input', () => {
      saveReportDraft();
      syncReportSidePreviews();
    });
  }
}

export function syncReportSidePreviews(): void {
  const sDone = (document.getElementById('sectionDone') as HTMLElement | null)?.innerText || '';
  const sBlockers = getSectionMarkdown('sectionBlockers');
  const sDiscussions = getSectionMarkdown('sectionDiscussions');
  const sNextSteps = getSectionMarkdown('sectionNextSteps');
  const sAdmin = getSectionMarkdown('sectionAdminTasks');

  const countLines = (str: string) =>
    str
      .split('\n')
      .map((l) => l.trim())
      .filter(
        (l) =>
          l &&
          !l.startsWith('【') &&
          !l.startsWith('- 暫無') &&
          !l.startsWith('- 本週無') &&
          !l.startsWith('- [ ] 暫無') &&
          !l.startsWith('- [ ] 本週無')
      ).length;

  const cDoneEl = document.getElementById('countDone');
  const cBlockersEl = document.getElementById('countBlockers');
  const cDiscussionsEl = document.getElementById('countDiscussions');
  const cNextStepsEl = document.getElementById('countNextSteps');
  const cAdminEl = document.getElementById('countAdminTasks');

  if (cDoneEl) cDoneEl.textContent = `${countLines(sDone)} 項`;
  if (cBlockersEl) cBlockersEl.textContent = `${countLines(sBlockers)} 項`;
  if (cDiscussionsEl) cDiscussionsEl.textContent = `${countLines(sDiscussions)} 項`;
  if (cNextStepsEl) cNextStepsEl.textContent = `${countLines(sNextSteps)} 項`;
  if (cAdminEl) cAdminEl.textContent = `${countLines(sAdmin)} 項`;

  const isIncludeAdmin = getIncludeAdminReport();
  const adminToggle = document.getElementById('includeAdminReportToggle') as HTMLInputElement | null;
  if (adminToggle) adminToggle.checked = isIncludeAdmin;

  const adminSecContainer = document.getElementById('sectionAdminContainer');
  if (adminSecContainer) {
    adminSecContainer.classList.toggle('hidden', !isIncludeAdmin);
  }
  const sideAdminContainer = document.getElementById('sidePreviewAdminContainer');
  if (sideAdminContainer) {
    sideAdminContainer.classList.toggle('hidden', !isIncludeAdmin);
  }

  const sideDone = document.getElementById('sidePreviewDone');
  if (sideDone) {
    (sideDone as HTMLElement).innerText = sDone || '- 暫無進展記錄';
    const sideBlockers = document.getElementById('sidePreviewBlockers');
    const sideDiscussions = document.getElementById('sidePreviewDiscussions');
    const sideNextSteps = document.getElementById('sidePreviewNextSteps');
    const sideAdmin = document.getElementById('sidePreviewAdmin');
    if (sideBlockers) (sideBlockers as HTMLElement).innerText = sBlockers || '- [ ] 本週無嚴重技術瓶頸';
    if (sideDiscussions) (sideDiscussions as HTMLElement).innerText = sDiscussions || '- [ ] 暫無預計提問事項';
    if (sideNextSteps) (sideNextSteps as HTMLElement).innerText = sNextSteps || '- [ ] 暫無規劃事項';
    if (sideAdmin) (sideAdmin as HTMLElement).innerText = sAdmin || '- [ ] 暫無行政專案記錄';
  }
}

export function generateReportFromLogs(forceRefresh = false): void {
  const activeMeeting = MeetingService.getActiveMeeting();
  const meetingTitle = activeMeeting ? activeMeeting.title : 'Advisor Meeting';
  const info = activeMeeting
    ? MeetingService.getDetailedCountdown(activeMeeting.targetTime, activeMeeting.repeatWeekly)
    : null;

  const rangeEl = document.getElementById('reportDateRange');
  if (rangeEl) {
    rangeEl.textContent = activeMeeting
      ? `目標會議：${meetingTitle} · ${info?.formattedDate}`
      : '統計週期：本週';
  }

  if (!forceRefresh) {
    const savedDraft = getStoredReportDraft();
    if (
      savedDraft &&
      (savedDraft.done ||
        savedDraft.blockers ||
        savedDraft.discussions ||
        savedDraft.nextSteps ||
        savedDraft.adminTasks)
    ) {
      const doneEl = document.getElementById('sectionDone');
      if (doneEl) (doneEl as HTMLElement).innerText = savedDraft.done;
      setSectionMarkdown('sectionBlockers', savedDraft.blockers);
      setSectionMarkdown('sectionDiscussions', savedDraft.discussions);
      setSectionMarkdown('sectionNextSteps', savedDraft.nextSteps);
      setSectionMarkdown('sectionAdminTasks', savedDraft.adminTasks || '');
      syncReportSidePreviews();
      return;
    }
  }

  const logs = LabPulseService.getLogs();
  const doneItems = logs.filter((l) => l.category === 'progress').map((l) => `- ${l.content}`);
  const blockerItems = logs.filter((l) => l.category === 'blocker').map((l) => `- [ ] ${l.content}`);
  const discussionItems = logs.filter((l) => l.category === 'discussion').map((l) => `- [ ] ${l.content}`);
  const adminItems = logs.filter((l) => l.category === 'admin').map((l) => `- [x] ${l.content}`);

  const minutes = MeetingMinutesService.getStoredMinutes();
  const latestMinute = minutes.length > 0 ? minutes[0] : null;

  let nextStepsList: string[] = [];
  if (latestMinute && latestMinute.summary && latestMinute.summary.actionItems) {
    let timeStr = '';
    if (latestMinute.dateTime) {
      const d = new Date(latestMinute.dateTime);
      if (!isNaN(d.getTime())) {
        const pad = (n: number) => String(n).padStart(2, '0');
        timeStr = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
      }
    }
    if (!timeStr) {
      const now = new Date();
      const pad = (n: number) => String(n).padStart(2, '0');
      timeStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    }

    const lines = latestMinute.summary.actionItems.split('\n').map((l) => l.trim()).filter(Boolean);
    lines.forEach((line) => {
      let clean = line.replace(/^[-•*]\s*/, '').replace(/^\d+[\.、]\s*/, '').trim();
      let checked = ' ';
      if (/^\[([ xX])\]\s*/.test(clean)) {
        const match = clean.match(/^\[([ xX])\]\s*(.*)/);
        if (match) {
          checked = match[1];
          clean = match[2];
        }
      }
      clean = clean.replace(/\[(?:指派時間|指派日期):\s*(\d{4}-\d{2}-\d{2})(?:\s+\d{1,2}:\d{2})?\]/g, '[指派時間: $1]');
      if (!/指派時間|指派日期|\d{4}-\d{2}-\d{2}/.test(clean)) {
        clean = `[指派時間: ${timeStr}] ${clean}`;
      }
      nextStepsList.push(`- [${checked}] ${clean}`);
    });
  }

  if (nextStepsList.length === 0 && logs.length > 0) {
    nextStepsList = [
      '- [ ] 推進後續實驗驗證與消融實驗對照',
      '- [ ] 彙整數據並繪製進度圖表',
      '- [ ] 依指導教授建議修正目前研究瓶頸',
    ];
  }

  const strDone = doneItems.length > 0 ? doneItems.join('\n') : '- 暫無進展記錄（請先於【今日動態】新增）';
  const strBlockers = blockerItems.length > 0 ? blockerItems.join('\n') : '- [ ] 本週無嚴重技術瓶頸';
  const strDiscussions = discussionItems.length > 0 ? discussionItems.join('\n') : '- [ ] 暫無預計提問事項';
  const strNextSteps = nextStepsList.length > 0 ? nextStepsList.join('\n') : '- [ ] 暫無規劃事項';
  const strAdmin = adminItems.length > 0 ? adminItems.join('\n') : '- [ ] 本週無重大實驗室行政或專案交辦';

  const doneEl = document.getElementById('sectionDone');
  if (doneEl) (doneEl as HTMLElement).innerText = strDone;
  setSectionMarkdown('sectionBlockers', strBlockers);
  setSectionMarkdown('sectionDiscussions', strDiscussions);
  setSectionMarkdown('sectionNextSteps', strNextSteps);
  setSectionMarkdown('sectionAdminTasks', strAdmin);

  saveReportDraft();
  syncReportSidePreviews();
  if (forceRefresh) showToast('🔄 已重新依據打卡與咪挺記錄自動生成週報！');
}

export async function polishWithAI(): Promise<void> {
  const sDone = (document.getElementById('sectionDone') as HTMLElement | null)?.innerText.trim() || '';
  const sBlockers = getSectionMarkdown('sectionBlockers');
  const sDiscussions = getSectionMarkdown('sectionDiscussions');
  const sNextSteps = getSectionMarkdown('sectionNextSteps');
  const sAdmin = getSectionMarkdown('sectionAdminTasks');
  const isIncludeAdmin = getIncludeAdminReport();

  if (!sDone && !sBlockers && !sDiscussions && !sNextSteps && !sAdmin) {
    showToast('目前尚無週報內容可供潤飾！');
    return;
  }

  showToast('✨ 正在進行學術化格式與專業用語 AI 潤飾...');
  const res = await AiService.polishReport(sDone, sBlockers, sDiscussions, sNextSteps, sAdmin, isIncludeAdmin);

  const parts = res.text.split(/###\s+/);
  parts.forEach((p) => {
    if (p.includes('一、本週推進成果')) {
      const content = p.replace(/^.*?[\r\n]+/, '').trim();
      const doneEl = document.getElementById('sectionDone');
      if (doneEl) (doneEl as HTMLElement).innerText = content;
    } else if (p.includes('二、遭遇問題與卡點')) {
      const content = p.replace(/^.*?[\r\n]+/, '').trim();
      setSectionMarkdown('sectionBlockers', content);
    } else if (p.includes('三、預計與教授討論事項')) {
      const content = p.replace(/^.*?[\r\n]+/, '').trim();
      setSectionMarkdown('sectionDiscussions', content);
    } else if (p.includes('四、下週目標與規劃')) {
      const content = p.replace(/^.*?[\r\n]+/, '').trim();
      setSectionMarkdown('sectionNextSteps', content);
    } else if (p.includes('五、實驗室行政與專案貢獻')) {
      const content = p.replace(/^.*?[\r\n]+/, '').trim();
      setSectionMarkdown('sectionAdminTasks', content);
    }
  });

  saveReportDraft();
  syncReportSidePreviews();
  showToast(
    res.source === 'gemini' ? '🎉 已完成高階學術化 AI 潤飾！' : '✨ 已完成內建學術化格式潤飾！'
  );
}

export function buildMarkdownString(): string {
  const activeMeeting = MeetingService.getActiveMeeting();
  const meetingTitle = activeMeeting ? activeMeeting.title : 'Advisor Meeting';
  const info = activeMeeting
    ? MeetingService.getDetailedCountdown(activeMeeting.targetTime, activeMeeting.repeatWeekly)
    : null;
  const targetStr = info ? info.formattedDate : '本週';

  const doneText = (document.getElementById('sectionDone') as HTMLElement | null)?.innerText || '';
  let md = `# ${meetingTitle} 週報 - Reseaver\n\n> 目標會議時間：${targetStr}\n\n## 一、本週推進成果 (What was done)\n${doneText}\n\n## 二、遭遇問題與卡點 (Challenges & Blockers)\n${getSectionMarkdown(
    'sectionBlockers'
  )}\n\n## 三、預計與教授討論事項 (Discussion Points)\n${getSectionMarkdown(
    'sectionDiscussions'
  )}\n\n## 四、下週目標與規劃 (Next Steps)\n${getSectionMarkdown('sectionNextSteps')}`;

  if (getIncludeAdminReport()) {
    const adminText = getSectionMarkdown('sectionAdminTasks');
    if (adminText) {
      md += `\n\n## 五、實驗室行政與專案貢獻 (Lab Administration & Projects)\n${adminText}`;
    }
  }

  md += `\n\n---\n*Generated by Reseaver*`;
  return md;
}

export function copyReportMarkdown(): void {
  navigator.clipboard.writeText(buildMarkdownString()).then(() => showToast('📋 Markdown 週報已複製！'));
}

export function exportReportFile(): void {
  const blob = new Blob([buildMarkdownString()], { type: 'text/markdown;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `Meeting_Report_${new Date().toISOString().slice(0, 10)}.md`;
  a.click();
  showToast('💾 已下載週報 .md 檔案！');
}
