import { PaperTranslationRecord, DualParagraph } from '../types';
import { PaperTranslateService } from '../services/paperTranslateService';
import { StorageService } from '../services/storageService';
import { escapeHtml } from '../utils/helpers';
import { showToast } from '../utils/toast';

export let currentDualPaperRecord: PaperTranslationRecord | null = null;
export let currentPdfViewMode: 'paper' | 'dual' | 'stacked' | 'mono' = 'paper';
export let currentPdfStreamFilter: 'text' | 'media' | 'all' = 'text';

export function setPdfStreamFilter(filter: 'text' | 'media' | 'all'): void {
  currentPdfStreamFilter = filter;
  (['text', 'media', 'all'] as const).forEach((f) => {
    const btn = document.getElementById(`pdfStreamTab-${f}`);
    if (btn) {
      if (f === filter) {
        btn.className =
          'px-3 py-1.5 rounded-lg font-bold bg-sky-600 text-white shadow-sm flex items-center gap-1.5 transition';
      } else {
        btn.className =
          'px-3 py-1.5 rounded-lg text-slate-400 hover:text-white flex items-center gap-1.5 transition';
      }
    }
  });

  const hintEl = document.getElementById('pdfStreamFilterHint');
  if (hintEl) {
    if (filter === 'text') {
      hintEl.textContent = '圖表與實驗表格已獨立外置，閱讀正文不受圖表雜訊打斷';
    } else if (filter === 'media') {
      hintEl.textContent = '集中檢視論文全部架構圖表 (Figure) 與實驗基準評測表格 (Table)';
    } else {
      hintEl.textContent = '全段落與圖表混排閱讀模式';
    }
  }

  renderDualStreamView();
}

export function inspectFigureTable(label: string): void {
  setPdfStreamFilter('media');
  setTimeout(() => {
    const cleanId = label.replace(/[^a-zA-Z0-9]/g, '_');
    const card = document.getElementById(`pdfMediaCard-${cleanId}`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.add('ring-2', 'ring-sky-400', 'bg-slate-800');
      setTimeout(() => {
        card.classList.remove('ring-2', 'ring-sky-400');
      }, 2000);
    }
  }, 120);
}

export function jumpToParagraph(idx: number): void {
  setPdfStreamFilter('text');
  setTimeout(() => {
    const el = document.getElementById(`paraCard-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('ring-2', 'ring-sky-400');
      setTimeout(() => el.classList.remove('ring-2', 'ring-sky-400'), 2000);
    }
  }, 120);
}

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

export function setPdfViewMode(mode: 'paper' | 'dual' | 'stacked' | 'mono'): void {
  currentPdfViewMode = mode;
  (['paper', 'dual', 'stacked', 'mono'] as const).forEach((m) => {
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

/**
 * 智能學術段落渲染器：安全轉義 HTML 同時完整保留 LaTeX 數學公式，並確保重要數學式獨立一行展示
 */
export function formatAcademicParagraphHtml(text: string): string {
  if (!text) return '';

  // 1. 抽取並保護公式標記，避免 HTML 轉義破壞 LaTeX 特殊符號 (如 &amp; 破壞矩陣)
  const mathTokens: { token: string; raw: string; isDisplay: boolean }[] = [];
  let tokenCounter = 0;

  // 匹配區塊級公式 $$ ... $$ 或 \[ ... \]
  let processed = text.replace(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\])/g, (match) => {
    const token = `___ACAD_MATH_BLOCK_${++tokenCounter}___`;
    mathTokens.push({ token, raw: match.trim(), isDisplay: true });
    return `\n${token}\n`;
  });

  // 匹配行內公式 $ ... $ 或 \( ... \)
  processed = processed.replace(/(\$(?!\s)[^\$\n]+?(?<!\s)\$|\\\([\s\S]*?\\\))/g, (match) => {
    // 若行內公式包含大型矩陣或長等式，提升為獨立行顯示
    const isBigEquation =
      match.includes('\\begin{') ||
      match.includes('\\frac') ||
      match.includes('\\sum') ||
      (match.includes('=') && match.length > 25);
    const token = `___ACAD_MATH_INLINE_${++tokenCounter}___`;
    mathTokens.push({ token, raw: match.trim(), isDisplay: isBigEquation });
    return isBigEquation ? `\n${token}\n` : token;
  });

  // 2. 逐行安全處理與組裝
  const rawLines = processed.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const resultHtmlParts: string[] = [];

  for (const line of rawLines) {
    // 檢查是否正好是獨立公式 Token
    const matchedToken = mathTokens.find((mt) => mt.token === line);
    if (matchedToken) {
      let formula = matchedToken.raw;
      // 標準化成 $$ ... $$ 以便 KaTeX 渲染獨立區塊
      if (formula.startsWith('\\[') && formula.endsWith('\\]')) {
        formula = '$$' + formula.slice(2, -2) + '$$';
      } else if (!formula.startsWith('$$')) {
        formula = '$$' + formula.replace(/^\$|\$$/g, '') + '$$';
      }
      resultHtmlParts.push(
        `<div class="my-2.5 py-2 px-3 bg-slate-900/90 rounded-xl border border-sky-500/30 text-center text-sky-200 overflow-x-auto shadow-inner text-xs sm:text-sm font-mono select-all">${formula}</div>`
      );
      continue;
    }

    // 一般文字行 (其中可能內嵌微小變數公式)
    let escapedLine = escapeHtml(line);

    // 還原行內公式 (不對公式內部 LaTeX 進行轉義)
    mathTokens.forEach((mt) => {
      if (escapedLine.includes(mt.token)) {
        if (mt.isDisplay) {
          let formula = mt.raw;
          if (!formula.startsWith('$$')) {
            formula = '$$' + formula.replace(/^\$|\$$/g, '') + '$$';
          }
          escapedLine = escapedLine.replace(
            mt.token,
            `<div class="my-2.5 py-2 px-3 bg-slate-900/90 rounded-xl border border-sky-500/30 text-center text-sky-200 overflow-x-auto shadow-inner text-xs sm:text-sm font-mono select-all">${formula}</div>`
          );
        } else {
          escapedLine = escapedLine.replace(mt.token, mt.raw);
        }
      }
    });

    resultHtmlParts.push(`<div class="mb-1 leading-relaxed">${escapedLine}</div>`);
  }

  return resultHtmlParts.join('');
}

/**
 * 格式化秒懂範例推演步驟：將每個重要數學式獨立成一行展示，並保留 KaTeX 原始碼不被轉義
 */
export function formatToyStepHtml(stepText: string): string {
  if (!stepText) return '';

  const mathBlocks: { token: string; raw: string }[] = [];
  let counter = 0;

  let textWithTokens = stepText.replace(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\])/g, (match) => {
    const token = `__TOY_BLOCK_${++counter}__`;
    mathBlocks.push({ token, raw: match.trim() });
    return `\n${token}\n`;
  });

  // 如果行內公式包含矩陣 \begin{bmatrix} 或長等式，抽離成獨立行
  textWithTokens = textWithTokens.replace(/(\$(?!\s)[^\$\n]+?(?<!\s)\$)/g, (match) => {
    if (match.includes('\\begin{') || (match.includes('=') && match.length > 20)) {
      const token = `__TOY_BLOCK_${++counter}__`;
      mathBlocks.push({ token, raw: '$$' + match.replace(/^\$|\$$/g, '') + '$$' });
      return `\n${token}\n`;
    }
    return match;
  });

  const lines = textWithTokens.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const htmlParts: string[] = [];

  for (const line of lines) {
    const blockMatch = mathBlocks.find((mb) => mb.token === line);
    if (blockMatch) {
      let formula = blockMatch.raw;
      if (!formula.startsWith('$$')) {
        formula = '$$' + formula.replace(/^\$|\$$/g, '') + '$$';
      }
      htmlParts.push(
        `<div class="my-2 py-2 px-3 bg-slate-950/90 rounded-xl border border-emerald-500/35 text-center text-emerald-300 overflow-x-auto font-mono text-xs shadow-inner select-all">${formula}</div>`
      );
    } else {
      let escaped = escapeHtml(line);
      mathBlocks.forEach((mb) => {
        escaped = escaped.replace(mb.token, mb.raw);
      });
      htmlParts.push(`<div class="text-xs text-slate-200 leading-relaxed font-sans">${escaped}</div>`);
    }
  }

  return htmlParts.join('');
}

export function renderDualStreamView(): void {
  if (!currentDualPaperRecord) return;
  const listContainer = document.getElementById('pdfDualParagraphsList');
  const mediaContainer = document.getElementById('pdfMediaSection');
  if (!listContainer) return;

  const titleEl = document.getElementById('pdfDocTitle');
  const totalParasEl = document.getElementById('pdfTotalParagraphsCount');
  const totalFormulasEl = document.getElementById('pdfTotalFormulasCount');
  const totalMediaEl = document.getElementById('pdfTotalMediaCount');

  if (titleEl) titleEl.textContent = currentDualPaperRecord.title;
  const activeTitleEl = document.getElementById('pdfActiveDocTitle');
  if (activeTitleEl) {
    activeTitleEl.textContent = `文獻：${currentDualPaperRecord.title} · 共 ${currentDualPaperRecord.paragraphs.length} 段落 · 雙語精讀`;
  }
  if (totalParasEl) totalParasEl.textContent = currentDualPaperRecord.paragraphs.length.toString();

  // 統計所有圖表/表格與公式
  const mediaList: { idx: number; label: string; isTable: boolean; p: DualParagraph }[] = [];
  let formulaCount = 0;
  let captionCount = 0;

  currentDualPaperRecord.paragraphs.forEach((p, idx) => {
    if (p.hasMath) formulaCount++;
    const isMediaCaption = p.type === 'caption' || /^(?:Figure|Fig\.|Table)\s+[0-9A-Za-z.]+/i.test(p.originalText);
    if (isMediaCaption) {
      captionCount++;
      const isTable = /^(?:Table)\s+[0-9A-Za-z.]+/i.test(p.originalText);
      const match = p.originalText.match(/^(?:Figure|Fig\.|Table)\s+[0-9A-Za-z.]+/i);
      const label = match ? match[0] : (isTable ? `Table #${mediaList.length + 1}` : `Figure #${mediaList.length + 1}`);
      mediaList.push({ idx, label, isTable, p });
    }
  });

  if (totalFormulasEl) totalFormulasEl.textContent = formulaCount.toString();
  if (totalMediaEl) totalMediaEl.textContent = captionCount.toString();
  const streamMediaCountEl = document.getElementById('pdfStreamMediaCount');
  if (streamMediaCountEl) streamMediaCountEl.textContent = mediaList.length.toString();

  // ========================================================
  // 分流模式 1: 專屬圖表與實驗數據專區 (Media Section Only)
  // ========================================================
  if (currentPdfStreamFilter === 'media') {
    listContainer.classList.add('hidden');
    if (mediaContainer) {
      mediaContainer.classList.remove('hidden');

      if (mediaList.length === 0) {
        mediaContainer.innerHTML = `
          <div class="bg-slate-800/60 border border-slate-700/70 rounded-2xl p-8 text-center space-y-3">
            <div class="w-12 h-12 mx-auto rounded-full bg-slate-700/50 flex items-center justify-center text-slate-400">
              <i data-lucide="image-off" class="w-6 h-6"></i>
            </div>
            <p class="text-sm font-semibold text-slate-300">本篇文獻未檢測到以 Figure 或 Table 開頭的獨立圖表標註</p>
            <p class="text-xs text-slate-500">所有正文與公式均完整保留在「正文精讀」串流中。</p>
            <button type="button" onclick="setPdfStreamFilter('text')" class="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold transition inline-flex items-center gap-1.5 shadow-md">
              <i data-lucide="book-open" class="w-3.5 h-3.5"></i>
              <span>返回正文精讀</span>
            </button>
          </div>
        `;
      } else {
        let mediaHtml = `
          <div class="bg-gradient-to-r from-indigo-950/60 to-slate-850 border border-indigo-500/30 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-md mb-2">
            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold">
                <i data-lucide="bar-chart-2" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="text-xs sm:text-sm font-extrabold text-white flex items-center gap-2">
                  <span>文獻圖表與實驗表格獨立歸納庫</span>
                  <span class="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-semibold">共 ${mediaList.length} 個圖表</span>
                </h4>
                <p class="text-[11px] text-slate-400">所有 Figure 與 Table 皆從正文串流獨立抽離，配備專屬雙語說明、正文引用回跳與原理推演。</p>
              </div>
            </div>
            <button type="button" onclick="setPdfStreamFilter('text')" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition">
              <i data-lucide="arrow-left" class="w-3.5 h-3.5 text-sky-400"></i>
              <span>返回正文精讀</span>
            </button>
          </div>
          <div class="grid grid-cols-1 gap-4">
        `;

        mediaList.forEach((item) => {
          const cleanId = item.label.replace(/[^a-zA-Z0-9]/g, '_');
          const isTable = item.isTable;
          const badgeClass = isTable
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
            : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
          const iconName = isTable ? 'table' : 'line-chart';
          const badgeText = isTable ? '📊 實驗基準評測 (Table)' : '📈 架構與流程圖 (Figure)';

          mediaHtml += `
            <div id="pdfMediaCard-${cleanId}" class="bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 rounded-2xl p-5 shadow-lg transition space-y-4 group">
              <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-700/60">
                <div class="flex items-center gap-2.5">
                  <span class="px-2.5 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 ${badgeClass}">
                    <i data-lucide="${iconName}" class="w-3.5 h-3.5"></i>
                    <span>${item.label}</span>
                  </span>
                  <span class="text-xs font-extrabold text-white">${badgeText}</span>
                  <span class="text-[10px] bg-slate-900 text-slate-400 px-2 py-0.5 rounded font-mono">段落 #${item.idx + 1}</span>
                </div>

                <div class="flex items-center gap-2">
                  <button type="button" onclick="jumpToParagraph(${item.idx})" class="px-2.5 py-1 bg-slate-700/80 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg text-xs font-semibold flex items-center gap-1 transition" title="跳至正文提及此處之段落">
                    <i data-lucide="locate-fixed" class="w-3.5 h-3.5 text-sky-400"></i>
                    <span>跳轉至提及正文</span>
                  </button>
                  <button type="button" onclick="translateSingleParagraph(${item.idx})" class="px-2.5 py-1 bg-slate-700/80 hover:bg-slate-700 text-slate-200 border border-slate-600 rounded-lg text-xs font-semibold flex items-center gap-1 transition" title="翻譯圖表標題與說明">
                    <i data-lucide="languages" class="w-3.5 h-3.5 text-sky-400"></i>
                    <span>${item.p.translatedText ? '重翻說明' : '翻譯說明'}</span>
                  </button>
                  <button type="button" onclick="fetchConceptExampleForParagraph(${item.idx})" class="px-2.5 py-1 bg-gradient-to-r from-sky-600/30 to-indigo-600/30 hover:from-sky-600/50 hover:to-indigo-600/50 text-sky-300 border border-sky-500/30 rounded-lg text-xs font-semibold flex items-center gap-1 transition" title="生成針對此圖表/表格原理的專屬 Toy Example">
                    <i data-lucide="lightbulb" class="w-3.5 h-3.5 text-amber-400"></i>
                    <span>${item.p.exampleCapsule ? '查看原理範例' : '💡 圖表原理解析'}</span>
                  </button>
                </div>
              </div>

              <!-- 圖表說明雙語展示 -->
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <div class="space-y-1">
                  <span class="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <i data-lucide="file-text" class="w-3 h-3 text-slate-400"></i>
                    <span>圖表原始說明 (English Caption)</span>
                  </span>
                  <div class="text-xs text-slate-300 leading-relaxed font-sans selectable-text">
                    ${formatAcademicParagraphHtml(item.p.originalText)}
                  </div>
                </div>

                <div class="space-y-1">
                  <span class="text-[10px] font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1">
                    <i data-lucide="languages" class="w-3 h-3 text-sky-400"></i>
                    <span>學術譯文說明 (繁體中文)</span>
                  </span>
                  <div class="text-xs text-white leading-relaxed font-sans selectable-text font-medium">
                    ${
                      item.p.translatedText
                        ? `<div class="space-y-1">${formatAcademicParagraphHtml(item.p.translatedText)}</div>`
                        : `<div class="py-1">
                            <button type="button" onclick="translateSingleParagraph(${item.idx})" class="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 font-semibold bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 px-3 py-1.5 rounded-xl transition active:scale-95">
                              <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-400"></i>
                              <span>點擊翻譯圖表與實驗數據說明</span>
                            </button>
                           </div>`
                    }
                  </div>
                </div>
              </div>

              <!-- 專屬秒懂範例卡片容器 -->
              <div id="conceptCard-${item.idx}" class="hidden"></div>
            </div>
          `;
        });

        mediaHtml += `</div>`;
        mediaContainer.innerHTML = mediaHtml;
      }
    }

    if (typeof lucide !== 'undefined') lucide.createIcons();
    if (mediaContainer && typeof renderMathInElement === 'function') {
      try {
        renderMathInElement(mediaContainer, {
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
    return;
  }

  // ========================================================
  // 分流模式 2 & 3: 正文精讀 (Text Stream) 或 全部混排 (All)
  // ========================================================
  if (mediaContainer) mediaContainer.classList.add('hidden');
  listContainer.classList.remove('hidden');

  if (currentPdfViewMode === 'paper') {
    listContainer.innerHTML = renderAcademicPaperDocumentHtml();
  } else {
    let html = '';
    currentDualPaperRecord.paragraphs.forEach((p, idx) => {
      const isHeading = p.type === 'heading';
      const isCaption = p.type === 'caption' || /^(?:Figure|Fig\.|Table)\s+[0-9A-Za-z.]+/i.test(p.originalText);
      const hasConcepts = p.detectedConcepts && p.detectedConcepts.length > 0;

      // 若在「正文精讀」模式下，徹底過濾圖表與表格 Caption，確保正文閱讀不中斷
      if (currentPdfStreamFilter === 'text' && isCaption) {
        return;
      }

      if (isHeading) {
        html += `
          <div id="paraCard-${idx}" class="pt-4 pb-2 border-b border-slate-700/80">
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

      // 檢測段落中是否引用了圖表，並生成一鍵查看膠囊
      const figMatches = Array.from(p.originalText.matchAll(/\b(Figure\s+[0-9A-Za-z.]+|Fig\.\s*[0-9A-Za-z.]+|Table\s+[0-9A-Za-z.]+)\b/gi));
      let figureChipsHtml = '';
      if (figMatches.length > 0) {
        const uniqueFigs = Array.from(new Set(figMatches.map(m => m[0].trim())));
        figureChipsHtml = `
          <div class="flex flex-wrap items-center gap-1.5 pt-1">
            <span class="text-[10px] text-slate-500 font-medium">段落引用：</span>
            ${uniqueFigs.map(figLabel => `
              <button type="button" onclick="inspectFigureTable('${figLabel}')" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 text-[10px] font-semibold transition active:scale-95" title="點擊直接查看 ${figLabel} 專屬數據與解析">
                <i data-lucide="bar-chart-2" class="w-3 h-3 text-indigo-400"></i>
                <span>查看 ${figLabel} 專屬圖表數據</span>
              </button>
            `).join('')}
          </div>
        `;
      }

      html += `
        <div id="paraCard-${idx}" class="bg-slate-800/60 hover:bg-slate-800/90 border ${isCaption ? 'border-indigo-500/40 bg-indigo-950/20' : 'border-slate-700/70 hover:border-slate-600'} rounded-2xl p-4 transition group space-y-3">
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
              <button type="button" onclick="fetchConceptExampleForParagraph(${idx})" class="px-2.5 py-1 bg-gradient-to-r from-sky-600/30 to-indigo-600/30 hover:from-sky-600/50 hover:to-indigo-600/50 text-sky-300 border border-sky-500/30 rounded-lg text-xs font-semibold flex items-center gap-1 transition" title="查看下方對應的參考範例">
                <i data-lucide="lightbulb" class="w-3.5 h-3.5 text-amber-400"></i>
                <span>前往參考範例</span>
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
                <div class="text-xs text-slate-300 leading-relaxed font-sans selectable-text">${formatAcademicParagraphHtml(
                  p.originalText
                )}</div>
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
                  ? `<div class="space-y-1">${formatAcademicParagraphHtml(p.translatedText)}</div>`
                  : `<div class="py-1">
                      <button type="button" onclick="translateSingleParagraph(${idx})" class="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 font-semibold bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 px-3 py-1.5 rounded-xl transition active:scale-95">
                        <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-400"></i>
                        <span>點擊一鍵 AI 翻譯此段</span>
                      </button>
                     </div>`
              }</div>
            </div>
          </div>

          ${figureChipsHtml}
        </div>
      `;
    });

    listContainer.innerHTML = html;
  }

  // 統一於最下方渲染所有參考範例 (Reference Toy Examples)
  renderBottomReferenceExamples();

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

/**
 * 論文精排模式渲染器：比照學術論文全篇繁體中文排版（置中標題、摘要框、章節標題、定義/定理框、註記/註腳框、純淨正文）
 */
function renderAcademicPaperDocumentHtml(): string {
  if (!currentDualPaperRecord) return '';
  const docTitle = escapeHtml(currentDualPaperRecord.title || '學術論文精讀');
  const domainMap: Record<string, string> = {
    cs_ai: '資訊工程 / 密碼學與人工智慧',
    biomed: '生物醫學 / 臨床研究',
    physics_math: '物理 / 應用數學',
    general: '高等學術文獻',
  };
  const domainLabel = domainMap[currentDualPaperRecord.domain || 'cs_ai'] || '高等學術文獻';

  let bodyHtml = '';
  currentDualPaperRecord.paragraphs.forEach((p, idx) => {
    const isCaption = p.type === 'caption' || /^(?:Figure|Fig\.|Table)\s+[0-9A-Za-z.]+/i.test(p.originalText);
    if (currentPdfStreamFilter === 'text' && isCaption) {
      return;
    }

    const displayText = (p.translatedText && p.translatedText.trim()) ? p.translatedText : p.originalText;
    const isUntranslated = !p.translatedText || !p.translatedText.trim();

    // 檢測段落引用的圖表晶片
    const figMatches = Array.from(p.originalText.matchAll(/\b(Figure\s+[0-9A-Za-z.]+|Fig\.\s*[0-9A-Za-z.]+|Table\s+[0-9A-Za-z.]+)\b/gi));
    let figureChipsHtml = '';
    if (figMatches.length > 0) {
      const uniqueFigs = Array.from(new Set(figMatches.map(m => m[0].trim())));
      figureChipsHtml = `
        <div class="flex flex-wrap items-center gap-1.5 mt-2">
          ${uniqueFigs.map(figLabel => `
            <button type="button" onclick="inspectFigureTable('${figLabel}')" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-indigo-500/15 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 text-[10px] font-semibold transition">
              <i data-lucide="bar-chart-2" class="w-3 h-3 text-indigo-400"></i>
              <span>查看 ${figLabel}</span>
            </button>
          `).join('')}
        </div>
      `;
    }

    // 1. 摘要區塊 (Abstract Box)
    if (/^(?:摘要|Abstract)\b/i.test(displayText) || /^(?:摘要|Abstract)\b/i.test(p.originalText)) {
      const cleaned = displayText.replace(/^(?:摘要\s*(?:\(Abstract\))?|Abstract)\s*[:：]?\s*/i, '');
      bodyHtml += `
        <div id="paraCard-${idx}" class="bg-sky-950/35 border border-sky-500/30 rounded-2xl p-5 sm:p-6 space-y-2.5 shadow-inner group relative">
          <div class="flex items-center justify-between">
            <h3 class="text-sm sm:text-base font-extrabold text-sky-300 tracking-wide">摘要 (Abstract)</h3>
            ${isUntranslated ? `<button type="button" onclick="translateSingleParagraph(${idx})" class="text-[11px] px-2.5 py-1 rounded-lg bg-sky-600/30 hover:bg-sky-600/50 text-sky-200 border border-sky-500/40 font-semibold transition">✨ 翻譯摘要</button>` : ''}
          </div>
          <div class="text-xs sm:text-sm text-slate-200 leading-7 font-sans selectable-text">${formatAcademicParagraphHtml(cleaned)}</div>
          ${figureChipsHtml}
        </div>
      `;
      return;
    }

    // 2. 定義 / 定理 / 引理 / 推論 / 斷言 (Blue Callout Box)
    if (/^(?:定義|定理|引理|推論|斷言|Definition|Theorem|Lemma|Corollary|Claim)\s*[0-9.]*/i.test(displayText)) {
      const lines = displayText.split(/\r?\n/);
      const titleLine = lines[0];
      const restText = lines.slice(1).join('\n').trim() || displayText;
      const hasSplit = lines.length > 1;
      bodyHtml += `
        <div id="paraCard-${idx}" class="border-l-4 border-sky-400 bg-sky-950/30 border-y border-r border-sky-500/20 rounded-r-2xl p-4 sm:p-5 space-y-2 shadow-sm">
          ${hasSplit ? `<div class="text-xs sm:text-sm font-extrabold text-sky-300">${escapeHtml(titleLine)}</div>` : ''}
          <div class="text-xs sm:text-sm text-slate-100 leading-7 font-sans selectable-text">${formatAcademicParagraphHtml(hasSplit ? restText : displayText)}</div>
          ${figureChipsHtml}
        </div>
      `;
      return;
    }

    // 3. 註記 (Amber Callout Box)
    if (/^(?:註記|備註|Remark|Note)\s*[0-9.]*/i.test(displayText)) {
      bodyHtml += `
        <div id="paraCard-${idx}" class="border-l-4 border-amber-400 bg-amber-950/25 border-y border-r border-amber-500/20 rounded-r-2xl p-4 sm:p-5 space-y-1.5">
          <div class="text-xs sm:text-sm text-amber-100/95 leading-7 font-sans selectable-text">${formatAcademicParagraphHtml(displayText)}</div>
          ${figureChipsHtml}
        </div>
      `;
      return;
    }

    // 4. 註腳 (Slate Footnote Box)
    if (/^(?:註腳|Footnote)\s*[0-9.]*/i.test(displayText)) {
      bodyHtml += `
        <div id="paraCard-${idx}" class="bg-slate-800/70 border border-slate-700/80 rounded-xl px-4 py-2.5 text-xs text-slate-300 leading-relaxed selectable-text">
          ${formatAcademicParagraphHtml(displayText)}
        </div>
      `;
      return;
    }

    // 5. 章節標題 (Section Heading)
    if (p.type === 'heading' || (displayText.length < 90 && /^[0-9]+(\.[0-9]+)*\s+/.test(displayText))) {
      const isSub = /^[0-9]+\.[0-9]+/.test(displayText);
      bodyHtml += `
        <div id="paraCard-${idx}" class="${isSub ? 'pt-3' : 'pt-5 pb-1.5 border-b border-slate-700/80'}">
          <h${isSub ? '4' : '3'} class="${isSub ? 'text-sm sm:text-base font-bold text-sky-300' : 'text-base sm:text-lg font-extrabold text-white'} tracking-tight">
            ${escapeHtml(displayText)}
          </h${isSub ? '4' : '3'}>
        </div>
      `;
      return;
    }

    // 6. 一般學術正文段落 (Clean Continuous Prose)
    bodyHtml += `
      <div id="paraCard-${idx}" class="group relative py-1">
        <div class="text-xs sm:text-sm text-slate-200 leading-7 font-sans selectable-text">
          ${formatAcademicParagraphHtml(displayText)}
        </div>
        ${isUntranslated ? `
          <div class="mt-1.5 flex items-center gap-2">
            <button type="button" onclick="translateSingleParagraph(${idx})" class="inline-flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 font-semibold bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 px-2.5 py-1 rounded-lg transition">
              <i data-lucide="sparkles" class="w-3 h-3 text-amber-400"></i>
              <span>翻譯此段 (#${idx + 1})</span>
            </button>
          </div>
        ` : ''}
        ${figureChipsHtml}
      </div>
    `;
  });

  return `
    <article class="max-w-4xl mx-auto bg-slate-900/95 border border-slate-700/80 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
      <!-- 論文標題與元數據置中頁首 -->
      <header class="text-center space-y-2 pb-5 border-b border-slate-700/80">
        <div class="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/30 px-2.5 py-0.5 rounded-full mb-1">
          <span>全篇繁體中文精排譯文</span>
          <span>·</span>
          <span>${domainLabel}</span>
        </div>
        <h2 class="text-lg sm:text-2xl font-extrabold text-white tracking-tight leading-snug">${docTitle}</h2>
        <p class="text-xs text-slate-400">共 ${currentDualPaperRecord.paragraphs.length} 段落 · 排版感知 · 公式零變造</p>
      </header>

      <!-- 正文內容流 -->
      <div class="space-y-4">
        ${bodyHtml}
      </div>
    </article>
  `;
}

/**
 * 統一於最下方渲染所有核心概念之參考範例 (Reference Toy Examples)
 */
export function renderBottomReferenceExamples(): void {
  const container = document.getElementById('pdfReferenceExamplesSection');
  if (!container || !currentDualPaperRecord) return;

  // 收集全篇去重後的核心概念與對應段落索引
  const seenConcepts = new Set<string>();
  const exampleEntries: { paraIdx: number; capsule: any }[] = [];

  currentDualPaperRecord.paragraphs.forEach((p, idx) => {
    const concepts = p.detectedConcepts && p.detectedConcepts.length > 0
      ? p.detectedConcepts
      : PaperTranslateService.detectConceptsFromText(p.originalText);

    const primaryConcept = concepts[0];
    if (!primaryConcept && !p.exampleCapsule) return;

    const capsule =
      p.exampleCapsule ||
      PaperTranslateService.generateLocalToyExample(primaryConcept, p.originalText);

    if (capsule && capsule.conceptName && !seenConcepts.has(capsule.conceptName)) {
      seenConcepts.add(capsule.conceptName);
      p.exampleCapsule = capsule;
      exampleEntries.push({ paraIdx: idx, capsule });
    }
  });

  if (exampleEntries.length === 0) {
    container.innerHTML = '';
    return;
  }

  const cardsHtml = exampleEntries
    .map(({ paraIdx, capsule }, exIdx) => {
      const codeEscaped = escapeHtml(capsule.codeSnippet?.code || '');
      const analogyFormatted = formatToyStepHtml(capsule.analogy || '');
      const resultSummaryFormatted = formatToyStepHtml(capsule.toyExample?.resultSummary || '');

      return `
        <div id="refExampleCard-${paraIdx}" class="bg-gradient-to-br from-sky-950/60 via-slate-900 to-indigo-950/50 border border-sky-500/35 rounded-2xl p-5 shadow-xl space-y-3.5 transition">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-700/80">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-lg bg-sky-500/20 text-sky-300 font-mono text-[11px] font-bold">範例 ${exIdx + 1}</span>
              <h4 class="text-xs sm:text-sm font-extrabold text-white">
                💡 <span class="text-sky-300">${escapeHtml(capsule.conceptName)}</span>
              </h4>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="jumpToParagraph(${paraIdx})" class="text-[11px] text-slate-300 hover:text-white px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center gap-1 transition">
                <i data-lucide="arrow-up" class="w-3 h-3 text-sky-400"></i>
                <span>回段落 #${paraIdx + 1}</span>
              </button>
              <button type="button" onclick="regenerateConceptExampleWithAi(${paraIdx})" class="text-[11px] text-sky-300 hover:text-white px-2.5 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 flex items-center gap-1 transition" title="以個人 Gemini Key 重新生成專屬範例">
                <i data-lucide="sparkles" class="w-3 h-3 text-amber-400"></i>
                <span>AI 重生</span>
              </button>
            </div>
          </div>

          <div class="space-y-1">
            <span class="text-[11px] font-bold text-amber-300 flex items-center gap-1">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
              直覺生活化比喻 (Intuitive Analogy)
            </span>
            <div class="bg-slate-900/60 p-3 rounded-xl border border-slate-800">
              ${analogyFormatted}
            </div>
          </div>

          <div class="space-y-1">
            <span class="text-[11px] font-bold text-emerald-300 flex items-center gap-1">
              <i data-lucide="calculator" class="w-3.5 h-3.5"></i>
              Toy Example (一步步極簡推演)：<span class="text-slate-300 font-normal">${escapeHtml(capsule.toyExample?.title || '')}</span>
            </span>
            <div class="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs text-slate-300">
              ${(capsule.toyExample?.steps || [])
                .map(
                  (st: string, sIdx: number) => `
                    <div class="border-b border-slate-800/60 pb-2 last:border-0 last:pb-0">
                      <div class="flex items-start gap-2">
                        <span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold mt-0.5">Step ${sIdx + 1}</span>
                        <div class="flex-1 space-y-1">
                          ${formatToyStepHtml(st)}
                        </div>
                      </div>
                    </div>
                  `
                )
                .join('')}
              <div class="pt-2 text-[11px] text-slate-300 font-sans border-t border-slate-800/80">
                <strong class="text-emerald-300 mr-1">結論：</strong>
                ${resultSummaryFormatted}
              </div>
            </div>
          </div>

          ${
            capsule.codeSnippet
              ? `
            <div class="space-y-1">
              <span class="text-[11px] font-bold text-sky-300 flex items-center gap-1">
                <i data-lucide="code" class="w-3.5 h-3.5"></i>
                極簡程式碼實例 (${escapeHtml(capsule.codeSnippet.language || 'python')})
              </span>
              <pre class="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] text-sky-200 overflow-x-auto font-mono leading-relaxed"><code>${codeEscaped}</code></pre>
              ${
                capsule.codeSnippet.explanation
                  ? `<p class="text-[10px] text-slate-400 italic">${escapeHtml(capsule.codeSnippet.explanation)}</p>`
                  : ''
              }
            </div>
          `
              : ''
          }
        </div>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-850/90 border border-sky-500/30 rounded-2xl p-4 shadow-md">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
            <i data-lucide="lightbulb" class="w-5 h-5"></i>
          </div>
          <div>
            <h3 class="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
              <span>參考範例與核心概念推演 (Reference Toy Examples)</span>
              <span class="text-[10px] bg-sky-500/20 text-sky-300 border border-sky-500/30 px-2 py-0.5 rounded-full font-semibold">共 ${exampleEntries.length} 個範例</span>
            </h3>
            <p class="text-[11px] text-slate-400">所有參考範例統一彙整於文獻最下方，保持上方論文翻譯排版純淨連貫。</p>
          </div>
        </div>
      </div>

      <div class="space-y-4">
        ${cardsHtml}
      </div>
    </div>
  `;

  if (typeof lucide !== 'undefined') lucide.createIcons();
  if (typeof renderMathInElement === 'function') {
    try {
      renderMathInElement(container, {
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

export async function fetchConceptExampleForParagraph(idx: number): Promise<void> {
  if (!currentDualPaperRecord || !currentDualPaperRecord.paragraphs[idx]) return;
  const p = currentDualPaperRecord.paragraphs[idx];
  const inlineCardEl = document.getElementById(`conceptCard-${idx}`);

  // 若在圖表專區中有內嵌展開區，保留內嵌切換；否則統一滾動至最下方的參考範例專區
  if (inlineCardEl) {
    if (p.exampleCapsule) {
      if (!inlineCardEl.innerHTML.trim() || inlineCardEl.classList.contains('hidden')) {
        inlineCardEl.classList.remove('hidden');
        renderSingleConceptCard(idx, p.exampleCapsule);
      } else {
        inlineCardEl.classList.add('hidden');
      }
      return;
    }
  } else {
    const refCard = document.getElementById(`refExampleCard-${idx}`);
    if (refCard) {
      refCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      refCard.classList.add('ring-2', 'ring-sky-400');
      setTimeout(() => refCard.classList.remove('ring-2', 'ring-sky-400'), 2000);
      return;
    }
  }

  const detected = p.detectedConcepts && p.detectedConcepts.length > 0
    ? p.detectedConcepts[0]
    : PaperTranslateService.detectConceptsFromText(p.originalText)[0] || 'Academic Concept';

  const apiKey = StorageService.getGeminiApiKey();

  if (apiKey && apiKey.trim()) {
    if (inlineCardEl) {
      inlineCardEl.classList.remove('hidden');
      inlineCardEl.innerHTML = `
        <div class="bg-gradient-to-br from-sky-950/70 via-slate-850 to-indigo-950/60 border border-sky-500/40 rounded-2xl p-6 shadow-xl flex items-center justify-center gap-3">
          <div class="w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
          <span class="text-xs text-sky-200 font-medium">AI 正在深度解析該段落並客製「秒懂範例膠囊」與數值推演...</span>
        </div>
      `;
    }

    try {
      const aiCapsule = await PaperTranslateService.generateConceptExample(
        detected,
        p.originalText,
        apiKey.trim()
      );
      if (aiCapsule && aiCapsule.toyExample) {
        p.exampleCapsule = aiCapsule;
        if (inlineCardEl) renderSingleConceptCard(idx, p.exampleCapsule);
        renderBottomReferenceExamples();
        const refEl = document.getElementById(`refExampleCard-${idx}`);
        if (!inlineCardEl && refEl) refEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        showToast('🎉 AI 客製參考範例與數值推演已生成！');
        return;
      }
    } catch (err) {
      console.warn('AI 生成秒懂範例失敗，自動平滑切換至專屬本地演算法庫：', err);
    }
  }

  // 離線或本地回退生成
  p.exampleCapsule = PaperTranslateService.generateLocalToyExample(
    detected,
    p.originalText
  );
  if (inlineCardEl) {
    inlineCardEl.classList.remove('hidden');
    renderSingleConceptCard(idx, p.exampleCapsule);
  }
  renderBottomReferenceExamples();
  const refEl = document.getElementById(`refExampleCard-${idx}`);
  if (!inlineCardEl && refEl) {
    refEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    refEl.classList.add('ring-2', 'ring-sky-400');
    setTimeout(() => refEl.classList.remove('ring-2', 'ring-sky-400'), 2000);
  }
  showToast('💡 參考範例已更新於文獻最下方！');
}

export async function regenerateConceptExampleWithAi(idx: number): Promise<void> {
  if (!currentDualPaperRecord || !currentDualPaperRecord.paragraphs[idx]) return;
  const p = currentDualPaperRecord.paragraphs[idx];
  const cardEl = document.getElementById(`refExampleCard-${idx}`) || document.getElementById(`conceptCard-${idx}`);

  const apiKey = StorageService.getGeminiApiKey();
  if (!apiKey || !apiKey.trim()) {
    if (confirm('💡 尚未設定個人專屬 Gemini API Key！\n\n是否前往設定 API Key 以啟用深度 AI 客製化生成？')) {
      if (typeof (window as any).openGeminiApiKeyModal === 'function') {
        (window as any).openGeminiApiKeyModal();
      }
    }
    return;
  }

  const detected = p.detectedConcepts && p.detectedConcepts.length > 0
    ? p.detectedConcepts[0]
    : PaperTranslateService.detectConceptsFromText(p.originalText)[0] || 'Academic Concept';

  if (cardEl) {
    cardEl.classList.remove('hidden');
    cardEl.innerHTML = `
      <div class="bg-gradient-to-br from-sky-950/70 via-slate-850 to-indigo-950/60 border border-sky-500/40 rounded-2xl p-6 shadow-xl flex items-center justify-center gap-3">
        <div class="w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
        <span class="text-xs text-sky-200 font-medium">AI 正在為本段落重新提煉最新參考範例與獨立公式推演...</span>
      </div>
    `;
  }

  try {
    const aiCapsule = await PaperTranslateService.generateConceptExample(
      detected,
      p.originalText,
      apiKey.trim()
    );
    p.exampleCapsule = aiCapsule;
    if (document.getElementById(`conceptCard-${idx}`)) renderSingleConceptCard(idx, p.exampleCapsule);
    renderBottomReferenceExamples();
    showToast('✨ AI 重新生成客製參考範例成功！');
  } catch (err: any) {
    console.error('AI 重新生成失敗：', err);
    p.exampleCapsule = PaperTranslateService.generateLocalToyExample(detected, p.originalText);
    if (document.getElementById(`conceptCard-${idx}`)) renderSingleConceptCard(idx, p.exampleCapsule);
    renderBottomReferenceExamples();
    showToast('⚠️ AI 連線異常，已還原為專屬本地推演範例');
  }
}

export function renderSingleConceptCard(paraIndex: number, capsule: any): void {
  const cardContainer = document.getElementById(`conceptCard-${paraIndex}`);
  if (!cardContainer) return;

  const codeEscaped = escapeHtml(capsule.codeSnippet?.code || '');
  const analogyFormatted = formatToyStepHtml(capsule.analogy || '');
  const resultSummaryFormatted = formatToyStepHtml(capsule.toyExample?.resultSummary || '');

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
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="regenerateConceptExampleWithAi(${paraIndex})" class="text-[11px] text-sky-300 hover:text-white px-2 py-0.5 rounded-md bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 flex items-center gap-1 transition" title="以個人 Gemini Key 重新生成本段專屬範例">
            <i data-lucide="sparkles" class="w-3 h-3 text-amber-400"></i>
            <span>AI 重生</span>
          </button>
          <button type="button" onclick="document.getElementById('conceptCard-${paraIndex}').classList.add('hidden')" class="text-slate-400 hover:text-white p-1" title="收合範例卡">
            <i data-lucide="chevron-up" class="w-4 h-4"></i>
          </button>
        </div>
      </div>

      <div class="space-y-1">
        <span class="text-[11px] font-bold text-amber-300 flex items-center gap-1">
          <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
          直覺生活化比喻 (Intuitive Analogy)
        </span>
        <div class="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
          ${analogyFormatted}
        </div>
      </div>

      <div class="space-y-1">
        <span class="text-[11px] font-bold text-emerald-300 flex items-center gap-1">
          <i data-lucide="calculator" class="w-3.5 h-3.5"></i>
          Toy Example (一步步極簡推演)：<span class="text-slate-300 font-normal">${
            capsule.toyExample.title
          }</span>
        </span>
        <div class="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-2 text-xs text-slate-300">
          ${capsule.toyExample.steps
            .map(
              (st: string, sIdx: number) => `
                <div class="border-b border-slate-800/60 pb-2 last:border-0 last:pb-0">
                  <div class="flex items-start gap-2">
                    <span class="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold mt-0.5">Step ${sIdx + 1}</span>
                    <div class="flex-1 space-y-1">
                      ${formatToyStepHtml(st)}
                    </div>
                  </div>
                </div>
              `
            )
            .join('')}
          <div class="pt-2 text-[11px] text-slate-300 font-sans border-t border-slate-800/80">
            <strong class="text-emerald-300 mr-1">結論：</strong>
            ${resultSummaryFormatted}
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

  // 渲染卡片內部的 KaTeX 數學公式
  if (typeof renderMathInElement === 'function') {
    try {
      renderMathInElement(cardContainer, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false },
        ],
        throwOnError: false,
      });
    } catch (e) {
      console.warn('KaTeX render error in Concept Card:', e);
    }
  }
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

  // Paragraph 0: Abstract (Transformer Architecture)
  paragraphs[0].translatedText =
    '摘要 (Abstract)\n主流的序列轉換模型大多基於包含編碼器與解碼器的複雜循環神經網路 (RNN) 或卷積神經網路 (CNN)。表現最頂尖的模型同樣透過注意力機制 (Attention Mechanism) 連接編碼器與解碼器。我們提出了一種全新的簡潔網路架構——Transformer，它完全僅基於注意力機制，徹底捨棄了循環與卷積結構。';
  paragraphs[0].exampleCapsule = PaperTranslateService.generateLocalToyExample(
    'Transformer Architecture',
    paragraphs[0].originalText
  );

  // Paragraph 1: 3.2 Scaled Dot-Product Attention
  paragraphs[1].translatedText =
    '3.2 縮放點積注意力機制 (Scaled Dot-Product Attention)\n我們將此特定的注意力形式稱為「縮放點積注意力 (Scaled Dot-Product Attention)」。輸入包含維度為 $d_k$ 的查詢向量 (Query) 與鍵向量 (Key)，以及維度為 $d_v$ 的數值向量 (Value)。我們計算查詢與所有鍵的點積，各除以 $\\sqrt{d_k}$，再應用 Softmax 函數計算數值的權重矩陣：\n$$\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$$';
  paragraphs[1].exampleCapsule = PaperTranslateService.generateLocalToyExample(
    'Scaled Dot-Product Attention',
    paragraphs[1].originalText
  );

  // Paragraph 2: Figure 2 Architecture
  paragraphs[2].translatedText =
    '圖 2：(左) 縮放點積注意力架構。(右) 多頭注意力機制由數個並行的注意力層組成。';
  paragraphs[2].exampleCapsule = PaperTranslateService.generateLocalToyExample(
    'Attention Architecture',
    paragraphs[2].originalText
  );

  // Paragraph 3: 3.2.2 Multi-Head Attention
  paragraphs[3].translatedText =
    '3.2.2 多頭注意力機制 (Multi-Head Attention)\n相較於僅執行單一注意力函數，我們發現將查詢、鍵與數值分別進行 $h$ 次不同的線性投影至較低維度，並平行執行注意力計算，能讓模型同時關注不同子空間中的表徵資訊，具備更豐富的特徵表達能力：\n$$\\text{MultiHead}(Q, K, V) = \\text{Concat}(\\text{head}_1, \\dots, \\text{head}_h)W^O$$';
  paragraphs[3].exampleCapsule = PaperTranslateService.generateLocalToyExample(
    'Multi-Head Attention',
    paragraphs[3].originalText
  );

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
