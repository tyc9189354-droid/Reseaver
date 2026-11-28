import { AdminSopItem, AdminSnippetItem } from '../types';
import { StorageService } from '../services/storageService';
import { DEFAULT_ADMIN_SOPS, DEFAULT_ADMIN_SNIPPETS } from '../config/constants';
import { escapeHtml } from '../utils/helpers';
import { showToast } from '../utils/toast';

export let activeAdminSopFilter = 'all';
export let draftSnippetsList: AdminSnippetItem[] = [];

export function getStoredAdminSops(): AdminSopItem[] {
  return StorageService.getAdminSops();
}

export function saveAdminSops(sops: AdminSopItem[]): void {
  StorageService.saveAdminSops(sops);
  renderAdminSops();
  if (typeof (window as any).triggerPersonalCloudSync === 'function') {
    (window as any).triggerPersonalCloudSync();
  }
}

export function getStoredAdminSnippets(): AdminSnippetItem[] {
  return StorageService.getAdminSnippets();
}

export function saveAdminSnippets(snippets: AdminSnippetItem[]): void {
  StorageService.saveAdminSnippets(snippets);
  renderAdminSnippetsBar();
  if (typeof (window as any).triggerPersonalCloudSync === 'function') {
    (window as any).triggerPersonalCloudSync();
  }
}

export function renderAdminSnippetsBar(): void {
  const container = document.getElementById('sopQuickSnippetsBar');
  if (!container) return;
  const snippets = getStoredAdminSnippets();

  if (snippets.length === 0) {
    container.innerHTML = `
      <div class="flex items-center gap-2 py-1 text-xs text-slate-500">
        <span>尚無常用備忘代碼</span>
        <button onclick="openManageSnippetsModal()" class="text-purple-400 hover:text-purple-300 underline text-[11px]">立即新增</button>
      </div>
    `;
    return;
  }

  const buttonsHtml = snippets
    .map((s, idx) => {
      const label = escapeHtml(s.label || '備忘');
      const displayVal = escapeHtml(
        s.display || (s.value && s.value.length > 18 ? s.value.slice(0, 16) + '...' : s.value) || ''
      );
      const desc = escapeHtml(s.desc || s.label || '備忘');
      return `
      <button onclick="copySnippetByIndex(${idx})" class="inline-flex items-center gap-1.5 text-[11px] bg-slate-900/80 hover:bg-purple-900/50 text-slate-200 border border-purple-500/30 px-2.5 py-1 rounded-lg transition active:scale-95 group shadow-sm" title="點擊複製 ${desc}">
        <span class="text-purple-400 font-bold">${label}</span>
        <span class="font-mono text-slate-300">${displayVal}</span>
        <i data-lucide="copy" class="w-2.5 h-2.5 text-slate-400 group-hover:text-purple-300"></i>
      </button>
    `;
    })
    .join('');

  container.innerHTML = `
    ${buttonsHtml}
    <button onclick="openManageSnippetsModal()" class="inline-flex items-center gap-1 text-[11px] bg-purple-950/60 hover:bg-purple-900/80 text-purple-300 hover:text-white border border-purple-500/40 px-2.5 py-1 rounded-lg transition active:scale-95 shadow-sm" title="自訂與編輯常用代碼備忘">
      <i data-lucide="settings" class="w-3 h-3 text-purple-400"></i>
      <span>管理備忘</span>
    </button>
  `;

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function copySnippetByIndex(idx: number): void {
  const snippets = getStoredAdminSnippets();
  const s = snippets[idx];
  if (!s) return;
  copySnippetText(s.value, s.desc || s.label || '備忘內容');
}

export function copySnippetText(text: string, label: string): void {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      showToast(`✅ 已複製${label}：${text.slice(0, 24)}${text.length > 24 ? '...' : ''}`);
    })
    .catch(() => {
      showToast(`✅ 已複製${label}！`);
    });
}

export function openManageSnippetsModal(): void {
  draftSnippetsList = JSON.parse(JSON.stringify(getStoredAdminSnippets()));
  renderManageSnippetsList();
  const modal = document.getElementById('manageSnippetsModal');
  if (modal) modal.classList.remove('hidden');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function closeManageSnippetsModal(): void {
  const modal = document.getElementById('manageSnippetsModal');
  if (modal) modal.classList.add('hidden');
}

export function renderManageSnippetsList(): void {
  const listEl = document.getElementById('snippetsManageList');
  if (!listEl) return;
  if (draftSnippetsList.length === 0) {
    listEl.innerHTML = `
      <div class="py-8 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-2xl">
        目前無任何備忘項目，請點擊下方「新增備忘」按鈕建立！
      </div>
    `;
    return;
  }

  listEl.innerHTML = draftSnippetsList
    .map(
      (item, idx) => `
    <div class="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-3.5 space-y-2.5 relative group transition hover:border-purple-500/40 shadow-sm">
      <div class="flex items-center justify-between gap-2">
        <div class="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div>
            <label class="block text-[10px] font-semibold text-purple-300 mb-0.5">標籤名稱 *</label>
            <input type="text" value="${escapeHtml(
              item.label || ''
            )}" oninput="updateSnippetDraftItem(${idx}, 'label', this.value)" placeholder="例：統編、計畫編號" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 font-semibold">
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[10px] text-slate-400 mb-0.5">備忘項目描述 / 用途說明</label>
            <input type="text" value="${escapeHtml(
              item.desc || ''
            )}" oninput="updateSnippetDraftItem(${idx}, 'desc', this.value)" placeholder="例：學校統一編號、主計室核銷窗口 (選填)" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 placeholder-slate-500 focus:outline-none focus:border-purple-500">
          </div>
        </div>
        <button type="button" onclick="deleteSnippetDraftItem(${idx})" class="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-700/60 rounded-lg transition self-end mb-0.5" title="刪除此筆備忘">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
        <div>
          <label class="block text-[10px] text-slate-400 mb-0.5">按鈕縮寫顯示 (選填)</label>
          <input type="text" value="${escapeHtml(
            item.display || ''
          )}" oninput="updateSnippetDraftItem(${idx}, 'display', this.value)" placeholder="預設使用內容縮寫" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 placeholder-slate-500 focus:outline-none focus:border-purple-500">
        </div>
        <div class="sm:col-span-3">
          <label class="block text-[10px] font-semibold text-purple-300 mb-0.5">一鍵複製完整內容 (字串、代碼或信件範本) *</label>
          <textarea rows="${
            item.value && (item.value.includes('\n') || item.value.length > 50) ? 2 : 1
          }" oninput="updateSnippetDraftItem(${idx}, 'value', this.value)" placeholder="輸入點擊後要複製至剪貼簿的完整內容..." class="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-mono text-purple-200 placeholder-slate-500 focus:outline-none focus:border-purple-500 leading-relaxed">${escapeHtml(
        item.value || ''
      )}</textarea>
        </div>
      </div>
    </div>
  `
    )
    .join('');

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function updateSnippetDraftItem(idx: number, field: string, val: string): void {
  if (!draftSnippetsList[idx]) return;
  (draftSnippetsList[idx] as any)[field] = val;
}

export function addNewSnippetDraftItem(): void {
  draftSnippetsList.push({
    id: `snip-${Date.now()}`,
    label: '',
    display: '',
    desc: '',
    value: '',
  });
  renderManageSnippetsList();
  const listEl = document.getElementById('snippetsManageList');
  if (listEl) listEl.scrollTop = listEl.scrollHeight;
}

export function deleteSnippetDraftItem(idx: number): void {
  draftSnippetsList.splice(idx, 1);
  renderManageSnippetsList();
}

export function resetSnippetsToDefault(): void {
  if (confirm('確定要將常用代碼與報帳備忘恢復為預設項目嗎？')) {
    draftSnippetsList = JSON.parse(JSON.stringify(DEFAULT_ADMIN_SNIPPETS));
    renderManageSnippetsList();
  }
}

export function saveManagedSnippets(): void {
  const cleaned = draftSnippetsList
    .filter((s) => (s.label || '').trim() || (s.value || '').trim())
    .map((s) => ({
      id: s.id || `snip-${Date.now()}`,
      label: (s.label || '備忘').trim(),
      display: (s.display || '').trim(),
      desc: (s.desc || '').trim(),
      value: (s.value || '').trim(),
    }));

  saveAdminSnippets(cleaned);
  closeManageSnippetsModal();
  showToast('🎉 已成功更新常用代碼與報帳備忘！');
}

export function filterAdminSops(cat: string): void {
  activeAdminSopFilter = cat;
  const cats = ['all', 'expense', 'procurement', 'server', 'degree'];
  cats.forEach((c) => {
    const btn = document.getElementById(`sopFilter-${c}`);
    if (!btn) return;
    if (c === cat) {
      btn.className = 'px-2.5 py-1 rounded-lg text-white bg-purple-600 transition whitespace-nowrap shadow-sm';
    } else {
      btn.className = 'px-2.5 py-1 rounded-lg text-slate-400 hover:text-white transition whitespace-nowrap';
    }
  });
  renderAdminSops();
}

export function renderAdminSops(): void {
  renderAdminSnippetsBar();
  const container = document.getElementById('adminSopListContainer');
  if (!container) return;
  const sops = getStoredAdminSops();
  const countEl = document.getElementById('adminSopTotalCount');
  if (countEl) countEl.textContent = sops.length.toString();

  const searchInput = document.getElementById('adminSopSearchInput') as HTMLInputElement | null;
  const query = (searchInput ? searchInput.value : '').trim().toLowerCase();

  const categoryMap: Record<string, { name: string; color: string }> = {
    expense: { name: '💰 經費核銷', color: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20' },
    procurement: { name: '🛒 設備採購', color: 'bg-amber-500/10 text-amber-300 border-amber-500/20' },
    server: { name: '💻 伺服器/資訊', color: 'bg-sky-500/10 text-sky-300 border-sky-500/20' },
    degree: { name: '🎓 口試與公文', color: 'bg-purple-500/10 text-purple-300 border-purple-500/20' },
    general: { name: '📌 其他常用', color: 'bg-slate-500/10 text-slate-300 border-slate-500/20' },
  };

  const filtered = sops.filter((s) => {
    const matchCat = activeAdminSopFilter === 'all' || s.category === activeAdminSopFilter;
    if (!matchCat) return false;
    if (!query) return true;
    return (
      (s.title || '').toLowerCase().includes(query) ||
      (s.tips || '').toLowerCase().includes(query) ||
      (s.tags || []).some((t) => t.toLowerCase().includes(query)) ||
      (s.steps || []).some((st) => st.toLowerCase().includes(query))
    );
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-12 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
        <div class="w-10 h-10 rounded-2xl bg-purple-950/40 border border-purple-800/40 flex items-center justify-center mx-auto mb-2 text-purple-400">
          <i data-lucide="clipboard-list" class="w-5 h-5"></i>
        </div>
        <p class="font-bold text-slate-300 mb-1">找不到相符的行政 SOP 指引</p>
        <p class="text-[11px] text-slate-500">嘗試切換分類標籤，或點擊上方「+ 新增 SOP」自行建立自訂流程！</p>
      </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }

  container.innerHTML = filtered
    .map((item) => {
      const catConf = categoryMap[item.category] || categoryMap.general;
      const checkedSet = new Set(item.checkedSteps || []);
      const totalSteps = item.steps?.length || 0;
      const checkedCount = item.checkedSteps?.length || 0;
      const progressPercent = totalSteps > 0 ? Math.round((checkedCount / totalSteps) * 100) : 0;

      const stepsHtml = (item.steps || [])
        .map((step, idx) => {
          const isDone = checkedSet.has(idx);
          return `
          <div class="flex items-start gap-2.5 py-1 px-1.5 rounded-lg hover:bg-slate-800/60 transition group cursor-pointer" onclick="toggleSopStepCheck('${
            item.id
          }', ${idx}); event.stopPropagation();">
            <input type="checkbox" ${
              isDone ? 'checked' : ''
            } class="w-3.5 h-3.5 rounded bg-slate-900 border-slate-700 text-purple-600 focus:ring-0 mt-0.5 cursor-pointer shrink-0">
            <span class="text-xs leading-relaxed text-slate-300 select-none ${
              isDone ? 'line-through text-slate-500 opacity-60' : ''
            }">${escapeHtml(step)}</span>
          </div>
        `;
        })
        .join('');

      return `
      <div class="bg-slate-850 bg-slate-800/70 border border-slate-700/80 rounded-2xl p-4 transition flex flex-col justify-between shadow-md space-y-3.5 hover:border-purple-500/50 group">
        <div class="space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${catConf.color}">${
        catConf.name
      }</span>
              <span class="text-[10px] text-slate-500 font-mono">${checkedCount}/${totalSteps} 完成 (${progressPercent}%)</span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <button onclick="copyFullSopText('${
                item.id
              }')" title="複製此 SOP 完整流程 Markdown" class="p-1 text-slate-400 hover:text-purple-300 rounded hover:bg-slate-700/60 transition">
                <i data-lucide="copy" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="editAdminSopItem('${
                item.id
              }')" title="編輯" class="p-1 text-slate-400 hover:text-sky-300 rounded hover:bg-slate-700/60 transition">
                <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="deleteAdminSopItem('${
                item.id
              }')" title="刪除" class="p-1 text-slate-400 hover:text-rose-400 rounded hover:bg-slate-700/60 transition">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>

          <h4 class="text-sm font-extrabold text-white leading-snug">${escapeHtml(item.title)}</h4>

          <!-- 流程步驟與互動打勾 -->
          <div class="space-y-1 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
            ${stepsHtml}
          </div>

          ${
            item.tips
              ? `
            <div class="text-[11px] text-amber-200/90 bg-amber-950/30 border border-amber-900/50 p-2.5 rounded-xl flex items-start gap-1.5">
              <i data-lucide="alert-triangle" class="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5"></i>
              <div class="leading-relaxed"><strong class="text-amber-300">避雷提醒：</strong>${escapeHtml(
                item.tips
              )}</div>
            </div>
          `
              : ''
          }

          ${
            item.contacts
              ? `
            <div class="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1">
              <i data-lucide="phone" class="w-3 h-3 text-slate-500 flex-shrink-0"></i>
              <span>${escapeHtml(item.contacts)}</span>
            </div>
          `
              : ''
          }
        </div>

        <div class="pt-2 border-t border-slate-700/40 flex items-center justify-between text-xs">
          <span class="text-[10px] text-slate-500">更新於 ${
            item.updatedAt ? new Date(item.updatedAt).toLocaleDateString() : '近日'
          }</span>
          <button onclick="addSopToWeeklyReport('${
            item.id
          }')" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-purple-300 hover:text-white bg-purple-900/40 hover:bg-purple-800/60 border border-purple-500/30 transition active:scale-95">
            <i data-lucide="briefcase" class="w-3 h-3"></i>
            記錄為本週行政成果
          </button>
        </div>
      </div>
    `;
    })
    .join('');

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function toggleSopStepCheck(sopId: string, stepIdx: number): void {
  const sops = getStoredAdminSops();
  const sop = sops.find((s) => s.id === sopId);
  if (!sop) return;
  if (!sop.checkedSteps) sop.checkedSteps = [];
  const set = new Set(sop.checkedSteps);
  if (set.has(stepIdx)) set.delete(stepIdx);
  else set.add(stepIdx);
  sop.checkedSteps = Array.from(set);
  saveAdminSops(sops);
}

export function copyFullSopText(id: string): void {
  const sops = getStoredAdminSops();
  const item = sops.find((s) => s.id === id);
  if (!item) return;
  const stepsMd = (item.steps || []).map((st, i) => `${i + 1}. ${st}`).join('\n');
  const text =
    `### 📋 行政 SOP 指引：${item.title}\n\n**【核心流程步驟】**\n${stepsMd}\n\n${
      item.tips ? `**【避雷注意事項】**\n${item.tips}\n\n` : ''
    }${item.contacts ? `**【聯絡窗口】**\n${item.contacts}` : ''}`.trim();
  copySnippetText(text, '完整 SOP 流程 Markdown');
}

export function addSopToWeeklyReport(id: string): void {
  const sops = getStoredAdminSops();
  const item = sops.find((s) => s.id === id);
  if (!item) return;
  const logs = StorageService.getLogs();
  const now = new Date();
  const newLog = {
    id: `admin-sop-${Date.now()}`,
    content: `【行政 SOP 執行】${item.title}`,
    category: 'admin' as const,
    createdAt: now.toISOString(),
    tags: item.tags || ['#行政SOP', '#專案貢獻'],
  };
  logs.unshift(newLog);
  StorageService.saveLogs(logs);
  showToast(`🎉 已成功將「${item.title}」記錄為今日行政動態與週報！`);
}

export function openNewAdminSopModal(): void {
  const editIdEl = document.getElementById('sopEditId') as HTMLInputElement | null;
  const titleEl = document.getElementById('adminSopModalTitle');
  const sopTitle = document.getElementById('sopTitleInput') as HTMLInputElement | null;
  const catSelect = document.getElementById('sopCategorySelect') as HTMLSelectElement | null;
  const tagsEl = document.getElementById('sopTagsInput') as HTMLInputElement | null;
  const stepsEl = document.getElementById('sopStepsInput') as HTMLTextAreaElement | null;
  const tipsEl = document.getElementById('sopTipsInput') as HTMLTextAreaElement | null;
  const contactsEl = document.getElementById('sopContactsInput') as HTMLInputElement | null;

  if (editIdEl) editIdEl.value = '';
  if (titleEl) {
    titleEl.innerHTML =
      '<i data-lucide="clipboard-list" class="w-4 h-4 text-purple-400"></i> 新增行政 SOP 錦囊';
  }
  if (sopTitle) sopTitle.value = '';
  if (catSelect) catSelect.value = 'expense';
  if (tagsEl) tagsEl.value = '';
  if (stepsEl) stepsEl.value = '';
  if (tipsEl) tipsEl.value = '';
  if (contactsEl) contactsEl.value = '';

  const modal = document.getElementById('adminSopModal');
  if (modal) modal.classList.remove('hidden');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function closeAdminSopModal(): void {
  const modal = document.getElementById('adminSopModal');
  if (modal) modal.classList.add('hidden');
}

export function editAdminSopItem(id: string): void {
  const sops = getStoredAdminSops();
  const item = sops.find((s) => s.id === id);
  if (!item) return;

  const editIdEl = document.getElementById('sopEditId') as HTMLInputElement | null;
  const titleEl = document.getElementById('adminSopModalTitle');
  const sopTitle = document.getElementById('sopTitleInput') as HTMLInputElement | null;
  const catSelect = document.getElementById('sopCategorySelect') as HTMLSelectElement | null;
  const tagsEl = document.getElementById('sopTagsInput') as HTMLInputElement | null;
  const stepsEl = document.getElementById('sopStepsInput') as HTMLTextAreaElement | null;
  const tipsEl = document.getElementById('sopTipsInput') as HTMLTextAreaElement | null;
  const contactsEl = document.getElementById('sopContactsInput') as HTMLInputElement | null;

  if (editIdEl) editIdEl.value = item.id;
  if (titleEl) {
    titleEl.innerHTML = '<i data-lucide="edit-3" class="w-4 h-4 text-purple-400"></i> 編輯行政 SOP 錦囊';
  }
  if (sopTitle) sopTitle.value = item.title || '';
  if (catSelect) catSelect.value = item.category || 'expense';
  if (tagsEl) tagsEl.value = (item.tags || []).join(', ');
  if (stepsEl) stepsEl.value = (item.steps || []).join('\n');
  if (tipsEl) tipsEl.value = item.tips || '';
  if (contactsEl) contactsEl.value = item.contacts || '';

  const modal = document.getElementById('adminSopModal');
  if (modal) modal.classList.remove('hidden');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function deleteAdminSopItem(id: string): void {
  if (confirm('確定要刪除這筆行政 SOP 流程嗎？')) {
    const sops = getStoredAdminSops().filter((s) => s.id !== id);
    saveAdminSops(sops);
    showToast('已刪除行政 SOP 記錄');
  }
}

export function saveAdminSopItem(): void {
  const title = (document.getElementById('sopTitleInput') as HTMLInputElement | null)?.value.trim() || '';
  if (!title) return showToast('請填寫 SOP 標題！');
  const category = (
    (document.getElementById('sopCategorySelect') as HTMLSelectElement | null)?.value || 'expense'
  ) as any;
  const tagsRaw = (document.getElementById('sopTagsInput') as HTMLInputElement | null)?.value || '';
  const tags = tagsRaw
    .split(/[,，]/)
    .map((t) => t.trim())
    .filter(Boolean);
  const stepsRaw = (document.getElementById('sopStepsInput') as HTMLTextAreaElement | null)?.value || '';
  const steps = stepsRaw
    .split('\n')
    .map((s) => s.replace(/^\d+[\.、]\s*/, '').trim())
    .filter(Boolean);
  if (steps.length === 0) return showToast('請至少輸入一項流程步驟！');
  const tips = (document.getElementById('sopTipsInput') as HTMLTextAreaElement | null)?.value.trim() || '';
  const contacts = (document.getElementById('sopContactsInput') as HTMLInputElement | null)?.value.trim() || '';
  const editId = (document.getElementById('sopEditId') as HTMLInputElement | null)?.value || '';

  const sops = getStoredAdminSops();
  if (editId) {
    const existing = sops.find((s) => s.id === editId);
    if (existing) {
      existing.title = title;
      existing.category = category;
      existing.tags = tags;
      existing.steps = steps;
      existing.tips = tips;
      existing.contacts = contacts;
      existing.updatedAt = new Date().toISOString();
    }
  } else {
    sops.unshift({
      id: `sop-${Date.now()}`,
      title,
      category,
      tags,
      steps,
      tips,
      contacts,
      checkedSteps: [],
      updatedAt: new Date().toISOString(),
    });
  }

  saveAdminSops(sops);
  closeAdminSopModal();
  showToast('🎉 已成功儲存行政 SOP 流程！');
}

export function loadSopTemplate(type: 'expense' | 'server' | 'degree' | 'procurement'): void {
  const templates = {
    expense: {
      title: '【國科會/產學計畫】經費報帳核銷 SOP',
      category: 'expense',
      tags: '#國科會, #發票報帳, #核銷',
      steps:
        '1. 核對發票抬頭與統一編號 (03734000)\n2. 進入學校主計動支系統填寫申請表並列印動支單\n3. 發票平整黏貼於黏存單，經手人簽名或蓋章\n4. 送交指導教授簽名，附齊相關簽到表或證明文件\n5. 送系辦初審後轉陳主計室審查撥款',
      tips: '餐費需附簽到表與事由說明；跨月發票注意會計年度截止期限；高鐵票需檢附票根證明乘車時間。',
      contacts: '主計室計畫組分機 #1234 / 系辦行政助教分機 #5678',
    },
    server: {
      title: '【GPU 伺服器與集群】帳號開通與運算借用 SOP',
      category: 'server',
      tags: '#GPU, #SSH金鑰, #伺服器, #Conda',
      steps:
        '1. 向實驗室網管登記申請帳號並確認可分配之 GPU 卡號\n2. 本端生成 ED25519 金鑰並提供公鑰加入 authorized_keys\n3. 透過 SSH 登入伺服器，使用 tmux 保持背景執行階段\n4. 建立隔離 Conda 虛擬環境並安裝指定 PyTorch 與 CUDA 驅動\n5. 執行訓練程式碼時顯式指定 CUDA_VISIBLE_DEVICES',
      tips: '切勿在 Master 節點直接執行大運算；離線前請檢視 nvidia-smi 確保無殘留死鎖行程。',
      contacts: '實驗室伺服器網管：林學長 (分機 #3301)',
    },
    degree: {
      title: '【學位與畢業】碩士學位口試申請與試務流程 SOP',
      category: 'degree',
      tags: '#畢業口試, #學位考試, #口試委員',
      steps:
        '1. 確認修畢應修學分與論文初稿，與指導教授敲定 3 位口委與口試時段\n2. 提前 3 週於學校學位考試系統登錄申請並印出申請書送系辦\n3. 寄送口試通知、邀請函、初稿與校園停車資訊給口試委員\n4. 當日備齊審查評分表、口試及格證明單與委員交通/審查費領據\n5. 口試後將成績單正本送系辦，依委員意見修訂論文並完成比對',
      tips: '校外委員領據當日需簽名並提供身分證號及匯款帳號；口試錄音請妥善備份保存。',
      contacts: '系所研教組：張助教 (分機 #4402)',
    },
    procurement: {
      title: '【設備請購】實驗室單價一萬元以上設備/耗材採購 SOP',
      category: 'procurement',
      tags: '#設備採購, #共同供應契約, #財產驗收',
      steps:
        '1. 核對計畫可動支科目餘額，確認設備採購額度\n2. 向廠商索取正式估價單（若逾額需檢附三家廠商比價單）\n3. 於學校採購請購系統登錄請購單，送主管與總務處採購組審核\n4. 採購組核定發發訂購通知後，廠商送貨並開立統一發票\n5. 收貨後會同保管組驗收，貼上財產標籤後登錄財產帳',
      tips: '嚴禁先自行墊款購買後補請購手續；切勿故意拆單以規避公開招標比價規範。',
      contacts: '總務處採購組分機 #2234 / 保管組財產管理分機 #2250',
    },
  };

  const tpl = templates[type];
  if (!tpl) return;
  const titleEl = document.getElementById('sopTitleInput') as HTMLInputElement | null;
  const catEl = document.getElementById('sopCategorySelect') as HTMLSelectElement | null;
  const tagsEl = document.getElementById('sopTagsInput') as HTMLInputElement | null;
  const stepsEl = document.getElementById('sopStepsInput') as HTMLTextAreaElement | null;
  const tipsEl = document.getElementById('sopTipsInput') as HTMLTextAreaElement | null;
  const contactsEl = document.getElementById('sopContactsInput') as HTMLInputElement | null;

  if (titleEl) titleEl.value = tpl.title;
  if (catEl) catEl.value = tpl.category;
  if (tagsEl) tagsEl.value = tpl.tags;
  if (stepsEl) stepsEl.value = tpl.steps;
  if (tipsEl) tipsEl.value = tpl.tips;
  if (contactsEl) contactsEl.value = tpl.contacts;

  showToast('已載入範本內容，可依需求進一步自訂！');
}
