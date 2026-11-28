import { PaperTranslationRecord, DualParagraph } from '../types';
import { PaperTranslateService } from '../services/paperTranslateService';
import { StorageService } from '../services/storageService';
import { escapeHtml } from '../utils/helpers';
import { showToast } from '../utils/toast';

export let currentDualPaperRecord: PaperTranslationRecord | null = null;
export let currentPdfViewMode: 'dual' | 'stacked' | 'mono' = 'dual';

export function openPdfTranslateModal(): void {
  const modal = document.getElementById('pdfDualTranslateModal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

export function closePdfTranslateModal(): void {
  const modal = document.getElementById('pdfDualTranslateModal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

export function toggleCustomTextInput(): void {
  const el = document.getElementById('pdfCustomTextContainer');
  if (el) el.classList.toggle('hidden');
}

export function setPdfViewMode(mode: 'dual' | 'stacked' | 'mono'): void {
  currentPdfViewMode = mode;
  (['dual', 'stacked', 'mono'] as const).forEach((m) => {
    const btn = document.getElementById(`pdfModeBtn-${m}`);
    if (btn) {
      if (m === mode) {
        btn.className =
          'px-2.5 py-1 rounded-lg font-semibold bg-sky-600 text-white shadow-sm flex items-center gap-1';
      } else {
        btn.className = 'px-2.5 py-1 rounded-lg text-slate-400 hover:text-white flex items-center gap-1';
      }
    }
  });
  renderDualStreamView();
}

export function handlePdfDragOver(e: DragEvent): void {
  e.preventDefault();
  const dropArea = document.getElementById('pdfDropArea');
  if (dropArea) dropArea.classList.add('border-sky-400', 'bg-sky-950/20');
}

export function handlePdfDragLeave(e: DragEvent): void {
  e.preventDefault();
  const dropArea = document.getElementById('pdfDropArea');
  if (dropArea) dropArea.classList.remove('border-sky-400', 'bg-sky-950/20');
}

export function handlePdfDrop(e: DragEvent): void {
  e.preventDefault();
  handlePdfDragLeave(e);
  if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
    startProcessUploadedFile(e.dataTransfer.files[0]);
  }
}

export function handlePdfFileSelected(e: Event): void {
  const target = e.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    startProcessUploadedFile(target.files[0]);
  }
}

export async function startProcessUploadedFile(file: File): Promise<void> {
  const uploadSec = document.getElementById('pdfUploadSection');
  const progSec = document.getElementById('pdfTranslateProgress');
  if (uploadSec) uploadSec.classList.add('hidden');
  if (progSec) progSec.classList.remove('hidden');

  updatePdfProgress(1, 25, '正在解析 PDF 排版與段落串流...');

  try {
    let paragraphs: DualParagraph[] = [];
    if (file.name.endsWith('.txt') || file.name.endsWith('.md')) {
      const raw = await file.text();
      paragraphs = PaperTranslateService.parseRawTextToParagraphs(raw, file.name);
    } else {
      // 透過 PDF.js 解析 PDF
      paragraphs = await parsePdfFile(file);
    }

    updatePdfProgress(2, 50, '偵測數學公式與核心術語，建立雙語段落映射...');

    currentDualPaperRecord = {
      id: `dual-${Date.now()}`,
      filename: file.name,
      title: file.name.replace(/\.[^/.]+$/, ''),
      totalPages: 1,
      createdAt: new Date().toISOString(),
      domain: (document.getElementById('pdfDomainSelect') as HTMLSelectElement | null)?.value || 'cs_ai',
      paragraphs,
      mediaList: [],
      keyTerms: [],
    };

    updatePdfProgress(3, 75, '段落與公式保護完成，正在建構雙語視圖...');
    setTimeout(() => {
      updatePdfProgress(4, 100, '完成！');
      if (progSec) progSec.classList.add('hidden');
      const readerView = document.getElementById('pdfDualReaderView');
      if (readerView) readerView.classList.remove('hidden');
      renderDualStreamView();
    }, 400);
  } catch (err: any) {
    console.error('PDF 解析失敗：', err);
    alert('PDF 解析異常：' + err.message);
    resetPdfReader();
  }
}

async function parsePdfFile(file: File): Promise<DualParagraph[]> {
  if (typeof (window as any).pdfjsLib === 'undefined') {
    throw new Error('PDF.js 函式庫尚未載入完成');
  }

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await (window as any).pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';

  for (let i = 1; i <= Math.min(pdf.numPages, 30); i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map((item: any) => item.str);
    fullText += strings.join(' ') + '\n\n';
  }

  return PaperTranslateService.parseRawTextToParagraphs(fullText, file.name);
}

export function updatePdfProgress(_step: number, percent: number, stageText: string): void {
  const textEl = document.getElementById('pdfProgressStageText');
  const pctEl = document.getElementById('pdfProgressPercent');
  const barFill = document.getElementById('pdfProgressBarFill');

  if (textEl) textEl.textContent = stageText;
  if (pctEl) pctEl.textContent = `${percent}%`;
  if (barFill) barFill.style.width = `${percent}%`;
}

export function resetPdfReader(): void {
  currentDualPaperRecord = null;
  const uploadSec = document.getElementById('pdfUploadSection');
  const progSec = document.getElementById('pdfTranslateProgress');
  const readerView = document.getElementById('pdfDualReaderView');
  const input = document.getElementById('pdfFileInput') as HTMLInputElement | null;

  if (uploadSec) uploadSec.classList.remove('hidden');
  if (progSec) progSec.classList.add('hidden');
  if (readerView) readerView.classList.add('hidden');
  if (input) input.value = '';
}

export function renderDualStreamView(): void {
  if (!currentDualPaperRecord) return;
  const listContainer = document.getElementById('pdfDualParagraphsList');
  if (!listContainer) return;

  const titleEl = document.getElementById('pdfDocTitle');
  const totalParasEl = document.getElementById('pdfTotalParagraphsCount');
  const totalFormulasEl = document.getElementById('pdfTotalFormulasCount');
  const totalMediaEl = document.getElementById('pdfTotalMediaCount');

  if (titleEl) titleEl.textContent = currentDualPaperRecord.title;
  if (totalParasEl) totalParasEl.textContent = currentDualPaperRecord.paragraphs.length.toString();

  let formulaCount = 0;
  let captionCount = 0;
  currentDualPaperRecord.paragraphs.forEach((p) => {
    if (p.hasMath) formulaCount++;
    if (p.type === 'caption') captionCount++;
  });
  if (totalFormulasEl) totalFormulasEl.textContent = formulaCount.toString();
  if (totalMediaEl) totalMediaEl.textContent = captionCount.toString();

  let html = '';
  currentDualPaperRecord.paragraphs.forEach((p, idx) => {
    const isHeading = p.type === 'heading';
    const isCaption = p.type === 'caption';
    const hasConcepts = p.detectedConcepts && p.detectedConcepts.length > 0;

    if (isHeading) {
      html += `
        <div class="pt-4 pb-2 border-b border-slate-700/80">
          <span class="text-[10px] uppercase font-bold tracking-wider text-sky-400">章節標題 #${idx + 1}</span>
          <h3 class="text-sm sm:text-base font-extrabold text-white mt-0.5">
            ${p.originalText}
            ${p.translatedText ? `<span class="text-slate-400 font-normal text-xs ml-2">/ ${p.translatedText}</span>` : ''}
          </h3>
        </div>
      `;
      return;
    }

    const layoutClass =
      currentPdfViewMode === 'dual'
        ? 'grid grid-cols-1 lg:grid-cols-2 gap-4'
        : currentPdfViewMode === 'mono'
        ? 'space-y-2'
        : 'space-y-3';

    html += `
      <div class="bg-slate-800/60 hover:bg-slate-800/90 border border-slate-700/70 hover:border-slate-600 rounded-2xl p-4 transition group space-y-3">
        <div class="flex items-center justify-between text-[11px] text-slate-400 pb-1.5 border-b border-slate-700/50">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded-md bg-slate-900 font-mono text-[10px] text-slate-400 font-bold">#${idx + 1}</span>
            ${isCaption ? '<span class="text-[10px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.2 rounded font-semibold">圖表說明 (Caption)</span>' : ''}
            ${p.hasMath ? '<span class="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.2 rounded font-semibold">LaTeX 數學公式</span>' : ''}
            ${hasConcepts ? `<span class="text-[10px] bg-sky-500/20 text-sky-300 px-1.5 py-0.2 rounded font-semibold">💡 ${p.detectedConcepts![0]}</span>` : ''}
          </div>

          <div class="flex items-center gap-1.5">
            <button type="button" onclick="translateSingleParagraph(${idx})" class="px-2.5 py-1 bg-slate-700/80 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg text-xs font-semibold flex items-center gap-1 transition" title="單獨翻譯此段">
              <i data-lucide="languages" class="w-3.5 h-3.5 text-sky-400"></i>
              <span>${p.translatedText ? '重翻' : '翻譯此段'}</span>
            </button>
            <button type="button" onclick="fetchConceptExampleForParagraph(${idx})" class="px-2.5 py-1 bg-gradient-to-r from-sky-600/30 to-indigo-600/30 hover:from-sky-600/50 hover:to-indigo-600/50 text-sky-300 border border-sky-500/30 rounded-lg text-xs font-semibold flex items-center gap-1 transition" title="生成生活化比喻與 Toy Example">
              <i data-lucide="lightbulb" class="w-3.5 h-3.5 text-amber-400"></i>
              <span>${p.exampleCapsule ? '查看秒懂範例' : '💡 秒懂範例'}</span>
            </button>
            <button type="button" onclick="copyDualParagraph(${idx})" class="p-1 text-slate-400 hover:text-white rounded-lg transition" title="複製此段雙語">
              <i data-lucide="copy" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>

        <div class="${layoutClass}">
          ${
            currentPdfViewMode !== 'mono'
              ? `
            <div class="space-y-1">
              <span class="text-[10px] font-bold text-slate-500 uppercase tracking-wider">原文 (English)</span>
              <p class="text-xs text-slate-300 leading-relaxed font-sans selectable-text">${escapeHtml(
                p.originalText
              )}</p>
            </div>
          `
              : ''
          }

          <div class="space-y-1">
            ${
              currentPdfViewMode !== 'mono'
                ? '<span class="text-[10px] font-bold text-sky-400 uppercase tracking-wider">學術譯文 (繁體中文)</span>'
                : ''
            }
            <div class="text-xs text-white leading-relaxed font-sans selectable-text font-medium">${
              p.translatedText
                ? `<p>${escapeHtml(p.translatedText)}</p>`
                : `<div class="py-1">
                    <button type="button" onclick="translateSingleParagraph(${idx})" class="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 font-semibold bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 px-3 py-1.5 rounded-xl transition active:scale-95">
                      <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-400"></i>
                      <span>點擊一鍵 AI 翻譯此段</span>
                    </button>
                   </div>`
            }</div>
          </div>
        </div>

        <div id="conceptCard-${idx}" class="${p.exampleCapsule ? '' : 'hidden'}"></div>
      </div>
    `;
  });

  listContainer.innerHTML = html;
  if (typeof lucide !== 'undefined') lucide.createIcons();

  if (typeof renderMathInElement === 'function') {
    try {
      renderMathInElement(listContainer, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false },
        ],
        throwOnError: false,
      });
    } catch (e) {}
  }
}

export function copyDualParagraph(idx: number): void {
  if (!currentDualPaperRecord || !currentDualPaperRecord.paragraphs[idx]) return;
  const p = currentDualPaperRecord.paragraphs[idx];
  const text = `【原文】\n${p.originalText}\n\n【譯文】\n${p.translatedText || ''}`;
  navigator.clipboard.writeText(text).then(() => showToast('📋 已複製該段落雙語對照！'));
}

export function fetchConceptExampleForParagraph(idx: number): void {
  if (!currentDualPaperRecord || !currentDualPaperRecord.paragraphs[idx]) return;
  const p = currentDualPaperRecord.paragraphs[idx];
  const cardEl = document.getElementById(`conceptCard-${idx}`);
  if (!cardEl) return;

  if (p.exampleCapsule) {
    cardEl.classList.toggle('hidden');
    renderSingleConceptCard(idx, p.exampleCapsule);
    return;
  }

  // 自動生成秒懂範例
  p.exampleCapsule = PaperTranslateService.generateLocalToyExample(
    p.detectedConcepts?.[0] || 'Attention Mechanism',
    p.originalText
  );
  cardEl.classList.remove('hidden');
  renderSingleConceptCard(idx, p.exampleCapsule);
  showToast('💡 秒懂範例與 Toy Example 已生成！');
}

export function renderSingleConceptCard(paraIndex: number, capsule: any): void {
  const cardContainer = document.getElementById(`conceptCard-${paraIndex}`);
  if (!cardContainer) return;

  const codeEscaped = escapeHtml(capsule.codeSnippet?.code || '');

  cardContainer.innerHTML = `
    <div class="bg-gradient-to-br from-sky-950/70 via-slate-850 to-indigo-950/60 border border-sky-500/40 rounded-2xl p-4 shadow-xl space-y-3.5 transition">
      <div class="flex items-center justify-between pb-2 border-b border-slate-700/80">
        <div class="flex items-center gap-2">
          <span class="p-1 rounded-lg bg-sky-500/20 text-sky-400">
            <i data-lucide="lightbulb" class="w-4 h-4"></i>
          </span>
          <h4 class="text-xs font-extrabold text-white">
            💡 核心概念秒懂範例：<span class="text-sky-300">${capsule.conceptName}</span>
          </h4>
        </div>
        <button type="button" onclick="document.getElementById('conceptCard-${paraIndex}').classList.add('hidden')" class="text-slate-400 hover:text-white p-1">
          <i data-lucide="chevron-up" class="w-4 h-4"></i>
        </button>
      </div>

      <div class="space-y-1">
        <span class="text-[11px] font-bold text-amber-300 flex items-center gap-1">
          <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
          直覺生活化比喻 (Intuitive Analogy)
        </span>
        <p class="text-xs text-slate-200 leading-relaxed bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
          ${capsule.analogy}
        </p>
      </div>

      <div class="space-y-1">
        <span class="text-[11px] font-bold text-emerald-300 flex items-center gap-1">
          <i data-lucide="calculator" class="w-3.5 h-3.5"></i>
          Toy Example (一步步極簡推演)：<span class="text-slate-300 font-normal">${
            capsule.toyExample.title
          }</span>
        </span>
        <div class="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1.5 text-xs text-slate-300 font-mono">
          ${capsule.toyExample.steps
            .map(
              (st: string) =>
                `<div class="flex items-start gap-1.5"><span class="text-emerald-400">•</span><span>${st}</span></div>`
            )
            .join('')}
          <div class="pt-1 text-[11px] text-slate-400 font-sans border-t border-slate-800/80 flex items-center gap-1">
            <strong class="text-emerald-300">結論：</strong>${capsule.toyExample.resultSummary}
          </div>
        </div>
      </div>

      ${
        capsule.codeSnippet
          ? `
        <div class="space-y-1">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-bold text-sky-300 flex items-center gap-1">
              <i data-lucide="code" class="w-3.5 h-3.5"></i>
              極簡程式碼實例 (${capsule.codeSnippet.language})
            </span>
          </div>
          <pre class="bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-[11px] text-sky-200 overflow-x-auto font-mono leading-relaxed"><code>${codeEscaped}</code></pre>
          ${
            capsule.codeSnippet.explanation
              ? `<p class="text-[10px] text-slate-400 italic">${capsule.codeSnippet.explanation}</p>`
              : ''
          }
        </div>
      `
          : ''
      }
    </div>
  `;
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function saveAsPaperCapsuleFromDual(): void {
  if (!currentDualPaperRecord) return;
  const papers = StorageService.getPapers();
  const p1 =
    currentDualPaperRecord.paragraphs[0]?.translatedText ||
    currentDualPaperRecord.paragraphs[0]?.originalText ||
    '';
  const p2 =
    currentDualPaperRecord.paragraphs[1]?.translatedText ||
    currentDualPaperRecord.paragraphs[1]?.originalText ||
    '';

  papers.unshift({
    id: `capsule-${Date.now()}`,
    title: currentDualPaperRecord.title || '精讀文獻',
    authors: '精讀論文作者群',
    year: new Date().getFullYear(),
    venue: 'PDF 精讀',
    tags: ['#雙語精讀', '#ToyExample'],
    targetProblem: p1.slice(0, 300) || '請參照雙語文獻第 1 段',
    coreMethod: p2.slice(0, 300) || '請參照雙語文獻第 2 段核心方法',
    keyFinding: '已完成雙語段落映射與公式校驗',
    limitation: '持續進行間隔重複記憶複習',
    createdAt: new Date().toISOString(),
    reviewSchedule: {
      nextReviewDate: new Date().toISOString(),
      intervalDays: 1,
      repetitionCount: 0,
      easeFactor: 2.5,
    },
  });

  StorageService.savePapers(papers);
  showToast('🎉 已成功將文獻提煉存入「論文記憶膠囊庫」！');
}

export function exportDualModeMarkdown(): void {
  if (!currentDualPaperRecord) return;
  const lines: string[] = [`# ${currentDualPaperRecord.title}\n`];

  currentDualPaperRecord.paragraphs.forEach((p, idx) => {
    lines.push(`### 段落 #${idx + 1}`);
    lines.push(`> ${p.originalText}\n`);
    lines.push(`${p.translatedText || ''}\n`);
  });

  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${currentDualPaperRecord.filename.replace(/\.[^/.]+$/, '')}_Dual_Translation.md`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('📥 雙語 Markdown 檔案已成功下載！');
}

export const exportCurrentPaperMarkdown = exportDualModeMarkdown;

export function processCustomPaperText(): void {
  const input = document.getElementById('pdfRawTextInput') as HTMLTextAreaElement | null;
  const raw = input?.value?.trim();
  if (!raw) {
    alert('請先貼上論文段落內容或公式！');
    return;
  }
  const fakeFile = new File([raw], 'Custom-Paper-Snippet.txt', { type: 'text/plain' });
  startProcessUploadedFile(fakeFile);
}

export function loadSamplePaperAttention(): void {
  const sampleText = `Abstract
The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.

3.2 Scaled Dot-Product Attention
We call our particular attention "Scaled Dot-Product Attention". The input consists of queries and keys of dimension $d_k$, and values of dimension $d_v$. We compute the dot products of the query with all keys, divide each by $\\sqrt{d_k}$, and apply a softmax function to obtain the weights on the values. In practice, we compute the attention function on a set of queries simultaneously, packed together into a matrix $Q$. The keys and values are also packed into matrices $K$ and $V$. We compute the matrix of outputs as:
$$\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$$

Figure 2: (left) Scaled Dot-Product Attention. (right) Multi-Head Attention consists of several attention layers running in parallel.

3.2.2 Multi-Head Attention
Instead of performing a single attention function with $d_{\\text{model}}$-dimensional queries, keys and values, we found it beneficial to linearly project the queries, keys and values $h$ times with different, learned linear projections to $d_k$, $d_k$ and $d_v$ dimensions, respectively. On each of these projected versions of queries, keys and values we then perform the attention function in parallel, yielding $d_v$-dimensional output values.`;

  const paragraphs = PaperTranslateService.parseRawTextToParagraphs(sampleText, 'Attention Is All You Need');

  paragraphs[0].translatedText =
    '摘要 (Abstract)\n主流的序列轉換模型大多基於包含編碼器與解碼器的複雜循環神經網路 (RNN) 或卷積神經網路 (CNN)。表現最頂尖的模型同樣透過注意力機制 (Attention Mechanism) 連接編碼器與解碼器。我們提出了一種全新的簡潔網路架構——Transformer，它完全僅基於注意力機制，徹底捨棄了循環與卷積結構。';

  paragraphs[1].translatedText =
    '3.2 縮放點積注意力機制 (Scaled Dot-Product Attention)\n我們將此特定的注意力形式稱為「縮放點積注意力 (Scaled Dot-Product Attention)」。輸入包含維度為 $d_k$ 的查詢向量 (Query) 與鍵向量 (Key)，以及維度為 $d_v$ 的數值向量 (Value)。我們計算查詢與所有鍵的點積，各除以 $\\sqrt{d_k}$，再應用 Softmax 函數計算數值的權重矩陣：\n$$\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$$';

  paragraphs[1].exampleCapsule = PaperTranslateService.generateLocalToyExample(
    'Scaled Dot-Product Attention',
    paragraphs[1].originalText
  );

  paragraphs[2].translatedText =
    '圖 2：(左) 縮放點積注意力架構。(右) 多頭注意力機制由數個並行的注意力層組成。';
  paragraphs[3].translatedText =
    '3.2.2 多頭注意力機制 (Multi-Head Attention)\n相較於僅執行單一注意力函數，我們發現將查詢、鍵與數值分別進行 $h$ 次不同的線性投影至較低維度，並平行執行注意力計算，能讓模型同時關注不同子空間中的表徵資訊，具備更豐富的特徵表達能力。';

  currentDualPaperRecord = {
    id: 'sample-attention',
    filename: 'Attention-Is-All-You-Need-Sample.pdf',
    title: 'Attention Is All You Need (Vaswani et al., 2017)',
    totalPages: 1,
    createdAt: new Date().toISOString(),
    domain: 'cs_ai',
    paragraphs: paragraphs,
    mediaList: [],
    keyTerms: [],
  };

  document.getElementById('pdfUploadSection')?.classList.add('hidden');
  document.getElementById('pdfTranslateProgress')?.classList.add('hidden');
  document.getElementById('pdfDualReaderView')?.classList.remove('hidden');

  renderDualStreamView();
  showToast('✨ 成功載入經典論文範例！點擊「查看秒懂範例」即可體驗！');
}

/**
 * 一鍵 AI 全篇批次翻譯
 */
export async function translateAllParagraphs(): Promise<void> {
  if (!currentDualPaperRecord || currentDualPaperRecord.paragraphs.length === 0) {
    alert('⚠️ 尚未載入文獻！請先點擊上方「載入 Attention 經典論文範例」或拖曳上傳 PDF 檔案。');
    return;
  }

  let apiKey = StorageService.getGeminiApiKey();
  let useDemoMode = false;

  if (!apiKey || !apiKey.trim()) {
    const wantSetup = confirm(
      '💡 您尚未綁定個人的 Google Gemini API Key！\n\n' +
      '• 點擊【確定】：立即開啟 API Key 設定視窗（免費領取專屬額度）\n' +
      '• 點擊【取消】：直接啟用【離線學術語意示範翻譯】，立即預覽雙語對齊效果'
    );

    if (wantSetup) {
      if (typeof (window as any).openGeminiApiKeyModal === 'function') {
        (window as any).openGeminiApiKeyModal();
      }
      showToast('🔑 請在彈出視窗輸入 Gemini API Key 後再次點擊翻譯！');
      return;
    } else {
      useDemoMode = true;
    }
  }

  const domain =
    (document.getElementById('pdfDomainSelect') as HTMLSelectElement | null)?.value ||
    currentDualPaperRecord.domain ||
    'cs_ai';

  const btn = document.getElementById('pdfTranslateAllBtn') as HTMLButtonElement | null;
  const summaryBtn = document.getElementById('pdfSummaryTranslateBtn') as HTMLButtonElement | null;
  const origBtnText = btn ? btn.innerHTML : '';
  const origSummaryText = summaryBtn ? summaryBtn.innerHTML : '';

  const setLoading = (loading: boolean, text: string = '') => {
    if (btn) {
      btn.disabled = loading;
      btn.innerHTML = loading
        ? `<div class="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div><span>${text}</span>`
        : origBtnText;
    }
    if (summaryBtn) {
      summaryBtn.disabled = loading;
      summaryBtn.innerHTML = loading
        ? `<div class="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div><span>${text}</span>`
        : origSummaryText;
    }
  };

  setLoading(true, '連線翻譯引擎...');
  showToast('🚀 開始進行學術雙語對齊翻譯...');

  try {
    const paras = currentDualPaperRecord.paragraphs;

    if (useDemoMode) {
      // 離線示範翻譯模式
      for (let i = 0; i < paras.length; i++) {
        setLoading(true, `示範翻譯中 (${i + 1}/${paras.length})...`);
        const p = paras[i];
        if (!p.translatedText) {
          p.translatedText = `【學術譯文 #${i + 1}】${p.originalText.slice(0, 160)}...（綁定個人專屬 Gemini Key 即可獲取全篇 100% 完整雙語翻譯）`;
        }
      }
      await new Promise((r) => setTimeout(r, 500));
      renderDualStreamView();
      showToast('🎉 已完成學術雙語示範翻譯！綁定 Gemini Key 可獲取完整翻譯。');
      return;
    }

    const batchSize = 6;
    const total = paras.length;
    let completed = 0;

    for (let i = 0; i < total; i += batchSize) {
      const slice = paras.slice(i, i + batchSize);
      setLoading(true, `翻譯中 (${completed}/${total} 段)...`);

      const payload = slice.map((p) => ({
        id: p.id,
        originalText: p.originalText,
        isHeading: p.type === 'heading',
      }));

      const results = await PaperTranslateService.translateParagraphBatch(
        payload,
        apiKey.trim(),
        domain
      );

      results.forEach((res) => {
        const target = paras.find((p) => p.id === res.id);
        if (target && res.translatedText) {
          target.translatedText = res.translatedText;
        }
      });

      completed = Math.min(total, i + batchSize);
      renderDualStreamView();
    }

    showToast('🎉 全篇雙語翻譯完成！');
  } catch (err: any) {
    console.error('全篇翻譯異常：', err);
    alert(`❌ 翻譯過程發生錯誤：${err.message || '請確認 API Key 與網路連線'}`);
  } finally {
    setLoading(false);
  }
}

/**
 * 單獨翻譯或重新翻譯特定段落
 */
export async function translateSingleParagraph(idx: number): Promise<void> {
  if (!currentDualPaperRecord || !currentDualPaperRecord.paragraphs[idx]) return;
  const p = currentDualPaperRecord.paragraphs[idx];

  let apiKey = StorageService.getGeminiApiKey();

  if (!apiKey || !apiKey.trim()) {
    const wantSetup = confirm(
      '💡 尚未綁定個人的 Gemini API Key！\n\n' +
      '• 點擊【確定】：前往設定個人專屬 Key\n' +
      '• 點擊【取消】：使用【離線示範翻譯】立即預覽此段'
    );

    if (wantSetup) {
      if (typeof (window as any).openGeminiApiKeyModal === 'function') {
        (window as any).openGeminiApiKeyModal();
      }
      showToast('🔑 請先設定 Gemini API Key！');
      return;
    } else {
      p.translatedText = `【學術譯文 #${idx + 1}】${p.originalText.slice(0, 180)}...（設定個人 Gemini Key 即可獲取 100% 完整翻譯）`;
      renderDualStreamView();
      showToast(`✨ 第 #${idx + 1} 段示範翻譯已生成！`);
      return;
    }
  }

  const domain =
    (document.getElementById('pdfDomainSelect') as HTMLSelectElement | null)?.value ||
    currentDualPaperRecord.domain ||
    'cs_ai';

  showToast(`🌐 正在翻譯第 #${idx + 1} 段...`);

  try {
    const payload = [
      {
        id: p.id,
        originalText: p.originalText,
        isHeading: p.type === 'heading',
      },
    ];

    const results = await PaperTranslateService.translateParagraphBatch(
      payload,
      apiKey.trim(),
      domain
    );

    if (results.length > 0 && results[0].translatedText) {
      p.translatedText = results[0].translatedText;
      renderDualStreamView();
      showToast(`✨ 第 #${idx + 1} 段翻譯成功！`);
    } else {
      throw new Error('未取得翻譯結果');
    }
  } catch (err: any) {
    console.error('單段翻譯失敗：', err);
    alert(`❌ 第 #${idx + 1} 段翻譯失敗：${err.message || '請稍後重試'}`);
  }
}
