import { PaperCapsule } from '../types';
import { PaperService } from '../services/paperService';
import { StorageService } from '../services/storageService';
import { PaperMetadataService } from '../services/paperMetadataService';
import { AiService } from '../services/aiService';
import { isOwnerAdminUser, checkSharedAiRateLimit, escapeHtml } from '../utils/helpers';
import { showToast } from '../utils/toast';
import { STORAGE_KEY_GEMINI_KEY } from '../config/constants';

export let flashcardIndex = 0;
export let isFlipped = false;
export let currentDetailPaperIndex = -1;

export function getStoredPapers(): PaperCapsule[] {
  return PaperService.getStoredPapers();
}

export function savePapers(papers: PaperCapsule[]): void {
  StorageService.savePapers(papers);
  renderPapers();
  if (typeof (window as any).triggerPersonalCloudSync === 'function') {
    (window as any).triggerPersonalCloudSync();
  }
}

export function cleanLatexToReadableMath(text: string): string {
  return PaperService.cleanLatexToReadableMath(text);
}

export function openPaperDetailModal(idx: number): void {
  const papers = getStoredPapers();
  if (!papers[idx]) return;
  currentDetailPaperIndex = idx;
  const p = papers[idx];

  const venueEl = document.getElementById('detailVenueYear');
  if (venueEl) venueEl.textContent = p.venue || String(p.year || '2026');
  const titleEl = document.getElementById('detailTitle');
  if (titleEl) titleEl.textContent = cleanLatexToReadableMath(p.title);
  const authorsEl = document.getElementById('detailAuthors');
  if (authorsEl) authorsEl.textContent = p.authors || '作者未記載';
  const probEl = document.getElementById('detailProblem');
  if (probEl) probEl.textContent = cleanLatexToReadableMath(p.targetProblem);
  const methodEl = document.getElementById('detailMethod');
  if (methodEl) methodEl.textContent = cleanLatexToReadableMath(p.coreMethod);
  const findEl = document.getElementById('detailFinding');
  if (findEl) findEl.textContent = cleanLatexToReadableMath(p.keyFinding || '暫無實驗數據記載');
  const limitEl = document.getElementById('detailLimitation');
  if (limitEl) limitEl.textContent = cleanLatexToReadableMath(p.limitation || '無顯著局限性');

  const flashcardBtn = document.getElementById('detailFlashcardBtn') as HTMLButtonElement | null;
  if (flashcardBtn) {
    flashcardBtn.onclick = () => {
      closePaperDetailModal();
      startSinglePaperFlashcard(idx);
    };
  }
  const deleteBtn = document.getElementById('detailDeleteBtn') as HTMLButtonElement | null;
  if (deleteBtn) {
    deleteBtn.onclick = () => {
      deletePaperCapsule(idx);
      closePaperDetailModal();
    };
  }

  const modal = document.getElementById('paperDetailModal');
  if (modal) modal.classList.remove('hidden');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function closePaperDetailModal(): void {
  const modal = document.getElementById('paperDetailModal');
  if (modal) modal.classList.add('hidden');
}

export function copyDetailMath(): void {
  const txt = document.getElementById('detailMethod')?.textContent || '';
  if (!txt) return;
  navigator.clipboard
    .writeText(txt)
    .then(() => {
      showToast('📋 已複製核心數學式到剪貼簿！');
    })
    .catch(() => {
      showToast('複製失敗');
    });
}

export function copyPaperMarkdown(): void {
  const papers = getStoredPapers();
  if (currentDetailPaperIndex === -1 || !papers[currentDetailPaperIndex]) return;
  const p = papers[currentDetailPaperIndex];
  const md = `### 📄 ${cleanLatexToReadableMath(p.title)}
- **作者**：${p.authors}
- **發表來源**：${p.venue || p.year}

#### 🎯 核心探討問題 (Target Problem)
${cleanLatexToReadableMath(p.targetProblem)}

#### ⚙️ 核心架構與關鍵數學表達 (Core Method & Math)
${cleanLatexToReadableMath(p.coreMethod)}

#### 📈 關鍵成果與數據 (Key Findings & Metrics)
${cleanLatexToReadableMath(p.keyFinding || '詳見全文實驗')}

#### ⚠️ 局限性與未來方向 (Limitations & Future Work)
${cleanLatexToReadableMath(p.limitation || '無顯著局限性')}
`;
  navigator.clipboard
    .writeText(md)
    .then(() => {
      showToast('📋 已複製完整論文膠囊 Markdown 快照！');
    })
    .catch(() => {
      showToast('複製失敗');
    });
}

export function deletePaperCapsule(idx: number): void {
  const papers = getStoredPapers();
  if (!papers[idx]) return;
  const title = papers[idx].title || '此篇論文';
  if (!confirm(`確定要刪除論文膠囊《${title}》嗎？`)) return;
  papers.splice(idx, 1);
  savePapers(papers);
  showToast('🗑️ 已刪除論文膠囊！');
}

export function renderPapers(): void {
  const container = document.getElementById('paperListContainer');
  const papers = getStoredPapers();
  const totalCountEl = document.getElementById('paperTotalCount');
  const dueCountEl = document.getElementById('reviewDueCount');

  if (totalCountEl) totalCountEl.textContent = papers.length.toString();
  if (dueCountEl) dueCountEl.textContent = papers.length.toString();
  if (!container) return;

  if (papers.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-12 px-4 border border-dashed border-slate-800 rounded-2xl bg-slate-900/40">
        <div class="w-12 h-12 rounded-2xl bg-slate-800/80 flex items-center justify-center mx-auto mb-2 text-violet-400">
          <i data-lucide="book-open-check" class="w-6 h-6"></i>
        </div>
        <h4 class="text-xs font-bold text-slate-300 mb-1">尚未建立任何論文膠囊</h4>
        <p class="text-[11px] text-slate-500 max-w-xs mx-auto mb-3">讀完文獻怕忘記？點擊上方【新增膠囊】提煉核心問題、方法與局限性！</p>
        <button onclick="openNewPaperModal()" class="py-1.5 px-3 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-semibold shadow-md shadow-violet-600/30 transition">
          + 新增第一篇論文
        </button>
      </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }

  container.innerHTML = papers
    .map(
      (p, idx) => `
    <div class="bg-slate-850 bg-slate-800/70 border border-slate-750 hover:border-violet-500/40 rounded-2xl p-4 transition flex flex-col justify-between shadow-md space-y-3">
      <div>
        <div class="flex items-start justify-between gap-2 mb-2">
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">${escapeHtml(
            p.venue || String(p.year || '2026')
          )}</span>
          <div class="flex items-center gap-1">
            <button onclick="openPaperDetailModal(${idx})" class="p-1.5 text-sky-400 hover:bg-sky-500/20 rounded-lg text-xs flex items-center gap-0.5 flex-shrink-0" title="查看 4 維度完整細節">
              <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
            </button>
            <button onclick="startSinglePaperFlashcard(${idx})" class="p-1.5 text-violet-400 hover:bg-violet-500/20 rounded-lg text-xs flex items-center gap-0.5 flex-shrink-0" title="進入翻卡">
              <i data-lucide="layers" class="w-3.5 h-3.5"></i>
              <span class="text-[10px] font-bold">翻卡</span>
            </button>
            <button onclick="deletePaperCapsule(${idx})" class="p-1.5 text-rose-400 hover:bg-rose-500/20 rounded-lg text-xs flex items-center flex-shrink-0" title="刪除膠囊">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
        <h4 class="text-xs sm:text-sm font-bold text-white leading-snug cursor-pointer hover:text-violet-300 transition" onclick="openPaperDetailModal(${idx})">${escapeHtml(
        cleanLatexToReadableMath(p.title)
      )}</h4>
        <p class="text-[11px] text-slate-400 mt-1">${escapeHtml(p.authors)}</p>
      </div>

      <!-- 4 維度完整呈現 -->
      <div class="space-y-2 pt-2 border-t border-slate-700/50 text-[11px]">
        <div class="bg-slate-900/60 p-2.5 rounded-xl border border-slate-750">
          <span class="text-[9px] font-bold text-sky-400 block mb-0.5">🎯 核心探討問題 (Target Problem)</span>
          <p class="text-slate-300 line-clamp-3 leading-relaxed">${escapeHtml(
            cleanLatexToReadableMath(p.targetProblem)
          )}</p>
        </div>
        <div class="bg-slate-900/60 p-2.5 rounded-xl border border-slate-750">
          <span class="text-[9px] font-bold text-emerald-400 block mb-0.5">⚙️ 核心架構與關鍵數學表達 (Core Method & Math)</span>
          <p class="text-slate-200 text-xs leading-relaxed font-sans whitespace-pre-wrap">${escapeHtml(
            cleanLatexToReadableMath(p.coreMethod)
          )}</p>
        </div>
        <div class="bg-slate-900/60 p-2.5 rounded-xl border border-slate-750">
          <span class="text-[9px] font-bold text-amber-400 block mb-0.5">📈 關鍵成果與數據 (Key Findings & Metrics)</span>
          <p class="text-slate-200 text-xs leading-relaxed whitespace-pre-wrap">${escapeHtml(
            cleanLatexToReadableMath(p.keyFinding || '暫無實驗數據記載')
          )}</p>
        </div>
        <div class="bg-slate-900/60 p-2.5 rounded-xl border border-slate-750">
          <span class="text-[9px] font-bold text-rose-400 block mb-0.5">⚠️ 局限性與未來方向 (Limitations & Future Work)</span>
          <p class="text-slate-300 text-xs leading-relaxed whitespace-pre-wrap">${escapeHtml(
            cleanLatexToReadableMath(p.limitation || '無顯著局限性')
          )}</p>
        </div>
      </div>
    </div>
  `
    )
    .join('');

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function startFlashcardMode(): void {
  const papers = getStoredPapers();
  if (papers.length === 0) return showToast('卡片庫目前為空，請先點擊【新增膠囊】');
  flashcardIndex = 0;
  isFlipped = false;
  updateFlashcardView();
  const modal = document.getElementById('flashcardModal');
  if (modal) modal.classList.remove('hidden');
}

export function startSinglePaperFlashcard(idx: number): void {
  flashcardIndex = idx;
  isFlipped = false;
  updateFlashcardView();
  const modal = document.getElementById('flashcardModal');
  if (modal) modal.classList.remove('hidden');
}

export function closeFlashcardMode(): void {
  const modal = document.getElementById('flashcardModal');
  if (modal) modal.classList.add('hidden');
}

export function flipCard(): void {
  isFlipped = !isFlipped;
  const inner = document.getElementById('flashcardInner');
  if (inner) {
    if (isFlipped) {
      inner.classList.add('rotate-y-180');
    } else {
      inner.classList.remove('rotate-y-180');
    }
  }
}

export function updateFlashcardView(): void {
  const papers = getStoredPapers();
  if (papers.length === 0) return;
  const p = papers[flashcardIndex];
  isFlipped = false;
  const inner = document.getElementById('flashcardInner');
  if (inner) inner.classList.remove('rotate-y-180');

  const progEl = document.getElementById('flashcardProgress');
  const fcVenue = document.getElementById('fcVenue');
  const fcYear = document.getElementById('fcYear');
  const fcTitle = document.getElementById('fcTitle');
  const fcAuthors = document.getElementById('fcAuthors');
  const fcProblem = document.getElementById('fcProblem');
  const fcMethod = document.getElementById('fcMethod');
  const fcFinding = document.getElementById('fcFinding');
  const fcLimitation = document.getElementById('fcLimitation');

  if (progEl) progEl.textContent = `${flashcardIndex + 1} / ${papers.length}`;
  if (fcVenue) fcVenue.textContent = p.venue || `${p.year}`;
  if (fcYear) fcYear.textContent = `${p.year}`;
  if (fcTitle) fcTitle.textContent = cleanLatexToReadableMath(p.title);
  if (fcAuthors) fcAuthors.textContent = p.authors;
  if (fcProblem) fcProblem.textContent = cleanLatexToReadableMath(p.targetProblem);
  if (fcMethod) fcMethod.textContent = cleanLatexToReadableMath(p.coreMethod);
  if (fcFinding) fcFinding.textContent = cleanLatexToReadableMath(p.keyFinding || '暫無實驗數據記載');
  if (fcLimitation) fcLimitation.textContent = cleanLatexToReadableMath(p.limitation || '無顯著局限性');
}

export function gradeFlashcard(rating: 1 | 2 | 3): void {
  const papers = getStoredPapers();
  if (papers[flashcardIndex]) {
    PaperService.processReview(papers[flashcardIndex], rating);
  }
  showToast(rating === 1 ? '已標記需加強複習' : rating === 2 ? '記憶進度更新' : '🟢 熟練掌握！');

  if (flashcardIndex < papers.length - 1) {
    flashcardIndex++;
    updateFlashcardView();
  } else {
    closeFlashcardMode();
    showToast('🎉 今日論文翻卡複習完成！');
  }
}

export function openNewPaperModal(): void {
  const modal = document.getElementById('newPaperModal');
  if (modal) modal.classList.remove('hidden');
  updatePaperApiKeyBadge();
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function closeNewPaperModal(): void {
  const modal = document.getElementById('newPaperModal');
  if (modal) modal.classList.add('hidden');
}

export function insertMathSnippet(type: 'opt' | 'loss' | 'matrix'): void {
  const el = document.getElementById('npMethod') as HTMLTextAreaElement | null;
  if (!el) return;
  let snippet = '';
  if (type === 'opt') {
    snippet = '\n核心目標式：min_θ L_task(f(x; θ₀ + Δθ), y)';
  } else if (type === 'loss') {
    snippet = '\n損失函數：L = L_CE + λ L_reg';
  } else if (type === 'matrix') {
    snippet = '\n權重分解：W = W₀ + (α/r)(B × A), 其中 B ∈ ℝ^(d×r), A ∈ ℝ^(r×k)';
  }
  const start = el.selectionStart || el.value.length;
  const end = el.selectionEnd || el.value.length;
  el.value = el.value.substring(0, start) + snippet + el.value.substring(end);
  el.selectionStart = el.selectionEnd = start + snippet.length;
  el.focus();
}

export function updatePaperApiKeyBadge(): void {
  const badgeEl = document.getElementById('paperApiKeyBadge');
  if (!badgeEl) return;
  const isOwner = isOwnerAdminUser();
  const customKey = localStorage.getItem(STORAGE_KEY_GEMINI_KEY);
  const isCustom = !!(customKey && customKey.trim());

  let badgeHtml = '';
  if (isOwner) {
    badgeHtml = `
      <button type="button" onclick="openGeminiApiKeyModal()" class="text-[10px] text-amber-200 bg-gradient-to-r from-amber-950/90 to-purple-950/90 border-amber-500/60 border px-2.5 py-0.5 rounded-full flex items-center gap-1.5 hover:brightness-125 transition shadow-sm" title="👑 尊貴擁有者特權：已驗證為 tyc9189354@gmail.com，全系統 AI 無限速免等待">
        <i data-lucide="crown" class="w-3 h-3 text-amber-400"></i>
        <span class="font-bold text-amber-300">👑 擁有者 (無限速)</span>
        <i data-lucide="settings" class="w-2.5 h-2.5 text-amber-300/70"></i>
      </button>
    `;
  } else if (isCustom) {
    badgeHtml = `
      <button type="button" onclick="openGeminiApiKeyModal()" class="text-[10px] text-emerald-300 bg-emerald-950/80 border-emerald-500/40 border px-2 py-0.5 rounded-full flex items-center gap-1 hover:brightness-110 transition shadow-sm" title="已啟用您的個人專屬 Gemini Key（無頻率限制）">
        <i data-lucide="sparkles" class="w-3 h-3 text-emerald-300"></i>
        <span>個人 Key (無限速)</span>
        <i data-lucide="settings" class="w-2.5 h-2.5 text-slate-400"></i>
      </button>
    `;
  } else {
    badgeHtml = `
      <button type="button" onclick="openGeminiApiKeyModal()" class="text-[10px] text-amber-300 bg-amber-950/80 border-amber-500/40 border px-2 py-0.5 rounded-full flex items-center gap-1 hover:brightness-110 transition shadow-sm" title="已啟用系統預設共用 Key（每分鐘限 1 次，點擊可綁定個人 Key 解除限制）">
        <i data-lucide="sparkles" class="w-3 h-3 text-amber-300"></i>
        <span>預設 Key (每分限 1 次)</span>
        <i data-lucide="settings" class="w-2.5 h-2.5 text-slate-400"></i>
      </button>
    `;
  }

  badgeEl.innerHTML = badgeHtml;
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function fillPaperCapsuleForm(data: any): void {
  const setVal = (id: string, val: string) => {
    const el = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null;
    if (el && val) el.value = val;
  };

  if (data.title) setVal('npTitle', cleanLatexToReadableMath(data.title));
  if (data.authors) setVal('npAuthors', data.authors);
  if (data.venue) setVal('npVenue', data.venue);
  if (data.targetProblem) setVal('npProblem', cleanLatexToReadableMath(data.targetProblem));
  if (data.coreMethod) setVal('npMethod', cleanLatexToReadableMath(data.coreMethod));
  if (data.keyFinding) setVal('npFinding', cleanLatexToReadableMath(data.keyFinding));
  if (data.limitation) setVal('npLimitation', cleanLatexToReadableMath(data.limitation));
}

export async function runAiPaperExtract(): Promise<void> {
  const input = (
    document.getElementById('aiPaperSmartInput') as HTMLTextAreaElement | null
  )?.value.trim();
  if (!input) {
    alert('請先在上方輸入框貼上論文資訊（支援 arXiv/DOI/研討會網址、Abstract 摘要、論文文字或 BibTeX）！');
    return;
  }

  const btnText = document.getElementById('triggerAiPaperExtractBtnText');
  if (btnText) btnText.textContent = '⚡ 正在檢索與深度解析論文...';

  let resolvedMeta = null;
  try {
    resolvedMeta = await PaperMetadataService.resolveAcademicPaperMetadata(input);
  } catch (e) {
    console.warn('學術元數據預解析異常：', e);
  }

  const rateCheck = checkSharedAiRateLimit();
  if (!rateCheck.allowed) {
    if (btnText) btnText.textContent = '⚡ 一鍵 AI 萃取並填入';
    const wantPersonalKey = confirm(
      `⏳ 系統預設共用 Key 為了保護全體額度，每分鐘限用 1 次（還需等待 ${rateCheck.remainingSec} 秒）。\n\n` +
        `💡 提示：您可以免費綁定「個人專屬 Gemini Key」，即可享受完全無限制、免等待的專屬額度！\n\n` +
        `• 點擊【確定】立即免費領取/設定個人 Key\n` +
        `• 點擊【取消】使用內建離線學術語義引擎`
    );
    if (wantPersonalKey) {
      if ((window as any).openGeminiApiKeyModal) (window as any).openGeminiApiKeyModal();
      return;
    }
    const offlineResult = AiService.runOfflinePaperExtract(input, resolvedMeta);
    fillPaperCapsuleForm(offlineResult);
    showToast('⚡ 已透過內建高階學術語義引擎提煉完成！');
    return;
  }

  try {
    const result = await AiService.extractPaperCapsule(input, resolvedMeta);
    if (result) {
      fillPaperCapsuleForm(result);
      showToast('🎉 AI 已成功為您提煉 6 大關鍵學術維度並自動填入！');
    }
  } catch (e: any) {
    console.error(e);
    showToast('解析失敗：' + e.message);
  } finally {
    if (btnText) btnText.textContent = '⚡ 一鍵 AI 萃取並填入';
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

export function saveNewPaperCapsule(): void {
  const title = cleanLatexToReadableMath(
    (document.getElementById('npTitle') as HTMLInputElement | null)?.value.trim() || ''
  );
  const problem = cleanLatexToReadableMath(
    (document.getElementById('npProblem') as HTMLTextAreaElement | null)?.value.trim() || ''
  );
  if (!title || !problem) return showToast('請填寫論文標題與核心問題！');

  const venueVal =
    (document.getElementById('npVenue') as HTMLInputElement | null)?.value.trim() || '2025';
  const yearMatch = venueVal.match(/\b(19\d\d|20\d\d)\b/);
  const yearVal = yearMatch ? parseInt(yearMatch[1], 10) : new Date().getFullYear();

  const papers = getStoredPapers();
  papers.unshift({
    id: `p-${Date.now()}`,
    title,
    authors: (document.getElementById('npAuthors') as HTMLInputElement | null)?.value.trim() || 'Author et al.',
    venue: venueVal,
    year: yearVal,
    tags: [],
    targetProblem: problem,
    coreMethod:
      cleanLatexToReadableMath(
        (document.getElementById('npMethod') as HTMLTextAreaElement | null)?.value.trim() || ''
      ) || '詳見內文',
    keyFinding:
      cleanLatexToReadableMath(
        (document.getElementById('npFinding') as HTMLTextAreaElement | null)?.value.trim() || ''
      ) || '詳見內文',
    limitation:
      cleanLatexToReadableMath(
        (document.getElementById('npLimitation') as HTMLTextAreaElement | null)?.value.trim() || ''
      ) || '無顯著局限性',
    createdAt: new Date().toISOString(),
    reviewSchedule: {
      nextReviewDate: new Date().toISOString(),
      intervalDays: 1,
      repetitionCount: 0,
      easeFactor: 2.5,
    },
  });

  savePapers(papers);
  closeNewPaperModal();

  const smartInput = document.getElementById('aiPaperSmartInput') as HTMLTextAreaElement | null;
  if (smartInput) smartInput.value = '';
  ['npTitle', 'npAuthors', 'npVenue', 'npProblem', 'npMethod', 'npFinding', 'npLimitation'].forEach((id) => {
    const el = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null;
    if (el) el.value = '';
  });

  showToast('🎉 已成功建立論文膠囊！');
}
