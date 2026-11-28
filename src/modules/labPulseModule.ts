import { LogCategory, LogEntry } from '../types';
import { StorageService } from '../services/storageService';
import { formatRelativeTime, escapeHtml } from '../utils/helpers';
import { showToast } from '../utils/toast';

export let currentCategory: LogCategory = 'progress';
export let selectedTags: string[] = [];
export let currentFilter = 'all';

export function getStoredLogs(): LogEntry[] {
  return StorageService.getLogs();
}

export function saveLogs(logs: LogEntry[]): void {
  StorageService.saveLogs(logs);
  renderLogs();
  updateDashboard();
  if (typeof (window as any).generateReportFromLogs === 'function') {
    (window as any).generateReportFromLogs();
  }
  if (typeof (window as any).triggerPersonalCloudSync === 'function') {
    (window as any).triggerPersonalCloudSync();
  }
}

export function selectCategory(cat: LogCategory): void {
  currentCategory = cat;
  const cats: LogCategory[] = ['progress', 'blocker', 'discussion', 'idea', 'admin'];
  const styles: Record<LogCategory, string> = {
    progress: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    blocker: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    discussion: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    idea: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    admin: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
  };

  cats.forEach((c) => {
    const el = document.getElementById(`catBtn-${c}`);
    if (el) {
      el.className =
        'cat-pill py-1.5 px-1 sm:px-2 rounded-lg text-[11px] font-medium border flex items-center justify-center gap-1 transition-all bg-slate-800 text-slate-400 border-slate-700';
    }
  });

  const activeEl = document.getElementById(`catBtn-${cat}`);
  if (activeEl) {
    activeEl.className = `cat-pill py-1.5 px-1 sm:px-2 rounded-lg text-[11px] font-medium border flex items-center justify-center gap-1 transition-all ${styles[cat]}`;
  }
}

export function toggleTag(tag: string): void {
  if (selectedTags.includes(tag)) {
    selectedTags = selectedTags.filter((t) => t !== tag);
  } else {
    selectedTags.push(tag);
  }

  document.querySelectorAll('.tag-chip').forEach((btn) => {
    if (selectedTags.includes(btn.textContent?.trim() || '')) {
      btn.className =
        'tag-chip text-[11px] px-2 py-0.5 rounded-md bg-sky-500 text-white font-medium flex-shrink-0';
    } else {
      btn.className =
        'tag-chip text-[11px] px-2 py-0.5 rounded-md bg-slate-700/50 text-slate-300 hover:bg-slate-700 transition flex-shrink-0';
    }
  });
}

export function saveCurrentNote(): void {
  const input = document.getElementById('noteInput') as HTMLInputElement | null;
  const text = input?.value.trim() || '';
  if (!text) return showToast('請輸入記錄內容！');

  const logs = getStoredLogs();
  logs.unshift({
    id: Date.now().toString(),
    category: currentCategory,
    content: text,
    tags: [...selectedTags],
    createdAt: new Date().toISOString(),
  });
  saveLogs(logs);

  if (input) input.value = '';
  selectedTags = [];
  document.querySelectorAll('.tag-chip').forEach((b) => {
    b.className =
      'tag-chip text-[11px] px-2 py-0.5 rounded-md bg-slate-700/50 text-slate-300 hover:bg-slate-700 transition flex-shrink-0';
  });
  showToast('已成功記錄！');
}

export function deleteLog(id: string): void {
  saveLogs(getStoredLogs().filter((l) => l.id !== id));
  showToast('已刪除該筆記錄');
}

export function filterLogs(category: string): void {
  currentFilter = category;
  ['all', 'progress', 'blocker', 'discussion', 'admin'].forEach((c) => {
    const btn = document.getElementById(`filterBtn-${c}`);
    if (btn) {
      btn.className =
        c === category
          ? 'filter-pill text-[11px] px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-400 font-semibold border border-sky-500/30'
          : 'filter-pill text-[11px] px-2 py-0.5 rounded-md text-slate-400 hover:text-slate-200';
    }
  });
  renderLogs();
}

export function renderLogs(): void {
  const container = document.getElementById('logListContainer');
  const countLabel = document.getElementById('totalLogCount');
  const logs = getStoredLogs();
  const filtered = currentFilter === 'all' ? logs : logs.filter((l) => l.category === currentFilter);
  if (countLabel) countLabel.textContent = filtered.length.toString();
  if (!container) return;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12 px-4 border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
        <div class="w-12 h-12 rounded-2xl bg-slate-800/80 flex items-center justify-center mx-auto mb-2 text-slate-500">
          <i data-lucide="pen-line" class="w-6 h-6 text-sky-400"></i>
        </div>
        <h4 class="text-xs font-bold text-slate-300 mb-1">尚無打卡記錄</h4>
        <p class="text-[11px] text-slate-500 max-w-xs mx-auto">今天推進了什麼進度、遇到什麼卡點？在上方輸入框花 10 秒記一筆吧！</p>
      </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }

  const confMap: Record<string, { label: string; color: string }> = {
    progress: { label: '進展', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
    blocker: { label: '卡點', color: 'bg-rose-500/10 text-rose-300 border-rose-500/30' },
    discussion: { label: '提綱', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
    idea: { label: '靈感', color: 'bg-sky-500/10 text-sky-400 border-sky-500/30' },
    admin: { label: '行政', color: 'bg-purple-500/10 text-purple-300 border-purple-500/30' },
  };

  container.innerHTML = filtered
    .map((item) => {
      const conf = confMap[item.category] || confMap.progress;
      const timeStr = formatRelativeTime(item.createdAt);
      const tagsHtml = (item.tags || [])
        .map((t) => `<span class="text-[10px] bg-slate-700/60 text-slate-300 px-1.5 py-0.5 rounded">${t}</span>`)
        .join(' ');
      return `
      <div class="bg-slate-850 bg-slate-800/60 border border-slate-700/60 rounded-xl p-3.5 hover:border-slate-600 transition group">
        <div class="flex items-start justify-between gap-2 mb-1.5">
          <div class="flex items-center gap-1.5">
            <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full border ${conf.color}">${conf.label}</span>
            <span class="text-[11px] text-slate-500">${timeStr}</span>
          </div>
          <button onclick="deleteLog('${item.id}')" class="text-slate-500 hover:text-rose-400 p-1 opacity-0 group-hover:opacity-100 transition rounded" title="刪除">
            <i data-lucide="x" class="w-3.5 h-3.5"></i>
          </button>
        </div>
        <p class="text-xs text-slate-200 leading-relaxed">${escapeHtml(item.content)}</p>
        ${tagsHtml ? `<div class="flex flex-wrap gap-1 mt-2 pt-1.5 border-t border-slate-700/40">${tagsHtml}</div>` : ''}
      </div>
    `;
    })
    .join('');

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function updateDashboard(): void {
  const logs = getStoredLogs();
  const count = logs.length;
  const countEl = document.getElementById('weekCount');
  const progEl = document.getElementById('weekProgress');
  const statusEl = document.getElementById('todayStatusText');

  if (countEl) countEl.textContent = count.toString();
  if (progEl) {
    progEl.style.width = count === 0 ? '0%' : `${Math.min(100, Math.max(20, count * 20))}%`;
  }
  const todayStr = new Date().toISOString().slice(0, 10);
  const hasToday = logs.some((l) => l.createdAt.slice(0, 10) === todayStr);
  if (statusEl) {
    statusEl.textContent = hasToday ? '今日已打卡 ✅' : '今日尚未打卡';
  }
}
