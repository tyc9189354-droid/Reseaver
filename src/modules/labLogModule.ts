import { LabLogEntry, LabLogType } from '../types';
import { StorageService } from '../services/storageService';
import { LabLogService } from '../services/labLogService';
import { escapeHtml } from '../utils/helpers';
import { showToast } from '../utils/toast';

export let activeLabLogType: LabLogType = 'run';
export let currentLabFilter = 'all';

export function getStoredLabLogs(): LabLogEntry[] {
  return LabLogService.getLogs();
}

export function saveLabLogs(logs: LabLogEntry[]): void {
  StorageService.saveLabLogs(logs);
  renderLabLogs();
  if (typeof (window as any).triggerPersonalCloudSync === 'function') {
    (window as any).triggerPersonalCloudSync();
  }
}

export function filterLabLogs(type: string): void {
  currentLabFilter = type;
  ['all', 'run', 'gotcha', 'sop'].forEach((t) => {
    const btn = document.getElementById(`labFilter-${t}`);
    if (btn) {
      btn.className =
        t === type
          ? t === 'sop'
            ? 'flex-1 py-1.5 text-xs font-semibold rounded-lg text-white bg-purple-600 shadow-sm transition'
            : 'flex-1 py-1.5 text-xs font-semibold rounded-lg text-white bg-emerald-600 shadow-sm transition'
          : 'flex-1 py-1.5 text-xs font-semibold rounded-lg text-slate-400 hover:text-white transition';
    }
  });
  renderLabLogs();
}

export function renderLabLogs(): void {
  const container = document.getElementById('labLogListContainer');
  const countEl = document.getElementById('labLogTotalCount');
  const logs = getStoredLabLogs();
  const filtered = currentLabFilter === 'all' ? logs : logs.filter((l) => l.type === currentLabFilter);
  if (countEl) countEl.textContent = logs.length.toString();
  if (!container) return;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-12 px-4 border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
        <div class="w-12 h-12 rounded-2xl bg-slate-800/80 flex items-center justify-center mx-auto mb-2 text-emerald-400">
          <i data-lucide="flask-conical" class="w-6 h-6"></i>
        </div>
        <h4 class="text-xs font-bold text-slate-300 mb-1">尚無實驗快照或避坑記錄</h4>
        <p class="text-[11px] text-slate-500 max-w-xs mx-auto mb-3">記錄一次跑實驗的超參數快照，或收錄一條寶貴的 Debug 避坑經驗與行政 SOP。</p>
        <button onclick="openNewLabLogModal()" class="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-emerald-600/30 transition">
          + 記第一筆實驗 / SOP
        </button>
      </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }

  container.innerHTML = filtered
    .map((item) => {
      const isRun = item.type === 'run';
      const isSop = item.type === 'sop';
      const badgeConfig = isRun
        ? { label: '🧪 實驗快照', style: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' }
        : isSop
        ? { label: '📌 行政 SOP', style: 'bg-purple-500/10 text-purple-300 border-purple-500/30' }
        : { label: '🪲 避坑 Gotcha', style: 'bg-rose-500/10 text-rose-400 border-rose-500/30' };

      let contentHtml = '';
      if (isRun) {
        contentHtml = `
        <div class="bg-slate-900/60 rounded-xl p-2.5 text-xs space-y-1 mb-2 border border-slate-800">
          <div class="text-slate-400 text-[11px]">參數：Batch=${item.parameters?.batchSize || 'N/A'}, LR=${
          item.parameters?.learningRate || 'N/A'
        }</div>
          <div class="text-emerald-400 font-semibold">${item.parameters?.metrics || ''}</div>
        </div>
        ${item.notes ? `<p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(item.notes)}</p>` : ''}
      `;
      } else if (isSop) {
        const stepsHtml = (item.sopSteps || [])
          .map((s) => s.trim())
          .filter(Boolean)
          .map((s) => `<li class="leading-relaxed">${escapeHtml(s)}</li>`)
          .join('');
        contentHtml = `
        <div class="space-y-2 text-xs">
          ${stepsHtml ? `<ol class="list-decimal list-inside space-y-1 bg-purple-950/20 border border-purple-900/40 p-2.5 rounded-xl text-purple-200">${stepsHtml}</ol>` : ''}
          ${
            item.sopNotes
              ? `
            <div class="text-slate-300 bg-slate-900/60 border border-slate-800 p-2 rounded-xl flex items-start gap-1.5">
              <span class="text-purple-400 font-bold shrink-0">💡 備註:</span>
              <span>${escapeHtml(item.sopNotes)}</span>
            </div>`
              : ''
          }
        </div>
      `;
      } else {
        contentHtml = `
        <div class="space-y-1.5 text-xs">
          <div class="text-rose-300 bg-rose-950/30 border border-rose-900/50 p-2.5 rounded-xl">
            <span class="font-bold text-[10px] block text-rose-400 mb-0.5">症狀：</span>${escapeHtml(
              item.symptom || ''
            )}
          </div>
          <div class="text-emerald-300 bg-emerald-950/30 border border-emerald-900/50 p-2.5 rounded-xl">
            <span class="font-bold text-[10px] block text-emerald-400 mb-0.5">⚡ 一行解法：</span>${escapeHtml(
              item.solution || ''
            )}
          </div>
        </div>
      `;
      }

      return `
      <div class="bg-slate-850 bg-slate-800/70 border border-slate-700/70 rounded-2xl p-4 hover:border-slate-600 transition flex flex-col justify-between">
        <div>
          <div class="flex items-start justify-between gap-2 mb-2">
            <div class="flex items-center gap-1.5">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${badgeConfig.style}">
                ${badgeConfig.label}
              </span>
              <span class="text-xs font-bold text-white truncate max-w-[200px]">${escapeHtml(item.title)}</span>
            </div>
            <button onclick="deleteLabLog('${item.id}')" class="text-slate-500 hover:text-rose-400 p-1">
              <i data-lucide="x" class="w-3.5 h-3.5"></i>
            </button>
          </div>
          ${contentHtml}
        </div>
      </div>
    `;
    })
    .join('');

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function deleteLabLog(id: string): void {
  saveLabLogs(getStoredLabLogs().filter((l) => l.id !== id));
  showToast('已刪除記錄');
}

export function openNewLabLogModal(): void {
  const modal = document.getElementById('newLabLogModal');
  if (modal) modal.classList.remove('hidden');
}

export function closeNewLabLogModal(): void {
  const modal = document.getElementById('newLabLogModal');
  if (modal) modal.classList.add('hidden');
}

export function selectLabLogType(type: LabLogType): void {
  activeLabLogType = type;
  const btnRun = document.getElementById('llTypeBtn-run');
  const btnGotcha = document.getElementById('llTypeBtn-gotcha');
  const fRun = document.getElementById('llRunFields');
  const fGotcha = document.getElementById('llGotchaFields');

  if (btnRun) btnRun.className = 'flex-1 py-1 text-xs font-semibold rounded-lg text-slate-400 hover:text-white';
  if (btnGotcha) {
    btnGotcha.className = 'flex-1 py-1 text-xs font-semibold rounded-lg text-slate-400 hover:text-white';
  }

  if (fRun) fRun.classList.add('hidden');
  if (fGotcha) fGotcha.classList.add('hidden');

  if (type === 'run') {
    if (btnRun) {
      btnRun.className = 'flex-1 py-1 text-xs font-semibold rounded-lg bg-emerald-600 text-white shadow-sm';
    }
    if (fRun) fRun.classList.remove('hidden');
  } else if (type === 'gotcha') {
    if (btnGotcha) {
      btnGotcha.className = 'flex-1 py-1 text-xs font-semibold rounded-lg bg-rose-600 text-white shadow-sm';
    }
    if (fGotcha) fGotcha.classList.remove('hidden');
  }
}

export function saveNewLabLogEntry(): void {
  const title = (document.getElementById('llTitle') as HTMLInputElement | null)?.value.trim() || '';
  if (!title) return showToast('請填寫標題！');
  const logs = getStoredLabLogs();
  const isRun = activeLabLogType === 'run';

  logs.unshift({
    id: `lab-${Date.now()}`,
    type: activeLabLogType,
    title,
    tags: [],
    parameters: isRun
      ? {
          batchSize:
            parseInt((document.getElementById('llBatch') as HTMLInputElement | null)?.value || '') || 32,
          learningRate:
            (document.getElementById('llLr') as HTMLInputElement | null)?.value.trim() || '1e-4',
          metrics:
            (document.getElementById('llMetrics') as HTMLInputElement | null)?.value.trim() || 'Loss: 0.12',
        }
      : undefined,
    symptom: !isRun
      ? (document.getElementById('llSymptom') as HTMLTextAreaElement | null)?.value.trim()
      : undefined,
    solution: !isRun
      ? (document.getElementById('llSolution') as HTMLTextAreaElement | null)?.value.trim()
      : undefined,
    createdAt: new Date().toISOString(),
  });

  saveLabLogs(logs);
  closeNewLabLogModal();
  const titleEl = document.getElementById('llTitle') as HTMLInputElement | null;
  const symEl = document.getElementById('llSymptom') as HTMLTextAreaElement | null;
  const solEl = document.getElementById('llSolution') as HTMLTextAreaElement | null;
  if (titleEl) titleEl.value = '';
  if (symEl) symEl.value = '';
  if (solEl) solEl.value = '';
  showToast('🎉 已成功記錄實驗日誌！');
}
