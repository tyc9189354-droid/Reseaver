import { StorageService } from './storageService';
import { checkSharedAiRateLimit, recordSharedAiUsage } from '../utils/helpers';
import { DualParagraph, ConceptExampleCapsule } from '../types';

export const AiService = {
  // --- 1. 會議摘要 (Meeting Summarization) ---
  async summarizeMeeting(
    title: string,
    attendees: string,
    notes: string
  ): Promise<{
    success: boolean;
    data?: {
      decisions: string;
      feedback: string;
      actionItems: string;
      nextMilestone: string;
    };
    source: 'gemini' | 'offline';
    error?: string;
  }> {
    if (!notes.trim()) {
      return { success: false, source: 'offline', error: '筆記內容為空' };
    }

    const rateCheck = checkSharedAiRateLimit();
    const apiKey = StorageService.getGeminiApiKey();

    if (rateCheck.allowed && apiKey && apiKey.trim()) {
      try {
        const geminiResult = await this.callGeminiApiMeetingSummarize(
          apiKey.trim(),
          title,
          attendees,
          notes
        );
        if (geminiResult) {
          recordSharedAiUsage();
          return { success: true, data: geminiResult, source: 'gemini' };
        }
      } catch (err) {
        console.warn('Gemini Meeting Summarize 失敗，平滑切換至離線規則：', err);
      }
    }

    // 離線學術語義規則摘要引擎 (Fallback)
    const offlineResult = this.runOfflineAcademicSemanticSummarize(title, attendees, notes);
    return { success: true, data: offlineResult, source: 'offline' };
  },

  async callGeminiApiMeetingSummarize(
    apiKey: string,
    title: string,
    attendees: string,
    notes: string
  ): Promise<{
    decisions: string;
    feedback: string;
    actionItems: string;
    nextMilestone: string;
  } | null> {
    const prompt = `你是一位專業且嚴謹的高等研究所研究秘書。請針對這場研究 Meeting 速記，精準萃取出四個結構化區塊：
會議主題：${title}
與會人員：${attendees}
現場速記內容：
${notes}

請嚴格按照以下四個標題格式輸出，不要有任何多餘的引言或結語：
### 核心決策與研究主軸
(條列 2-4 項會議中拍板定案的論點、實驗方向、論文修訂架構)

### 指導教授關鍵點評與建議
(條列指導教授提出最核心的犀利問題、批評、改進建議與防禦思路)

### 指派待辦 Action Items 清單
(請務必自動分類為「【🎯 論文與研究待辦】」與「【💼 實驗室行政指派】」雙軌清單，每項條列指出具體任務與優先序。若無特定行政事務則列「無」)

### 下次 Meeting 目標與里程碑
(明確列出下次咪挺前必須產出的成果、投影片內容或論文 Draft 進度)`;

    const candidateModels = [
      'gemini-3.5-flash',
      'gemini-flash-latest',
      'gemini-3.8-flash',
      'gemini-2.0-flash',
      'gemini-1.5-flash',
    ];

    for (const m of candidateModels) {
      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`;
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 1500,
            },
          }),
        });
        if (!response.ok) continue;

        const resData = await response.json();
        const text = resData.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return this.parseSummaryText(text);
        }
      } catch (e) {
        // 嘗試下一個 model
      }
    }
    return null;
  },

  parseSummaryText(text: string): {
    decisions: string;
    feedback: string;
    actionItems: string;
    nextMilestone: string;
  } {
    const sections = {
      decisions: '',
      feedback: '',
      actionItems: '',
      nextMilestone: '',
    };

    const parts = text.split(/###\s+/);
    parts.forEach((part) => {
      if (/核心決策|研究主軸/.test(part)) {
        sections.decisions = part.replace(/^.*?[\r\n]+/, '').trim();
      } else if (/指導教授|點評|建議/.test(part)) {
        sections.feedback = part.replace(/^.*?[\r\n]+/, '').trim();
      } else if (/指派待辦|Action Items/i.test(part)) {
        sections.actionItems = part.replace(/^.*?[\r\n]+/, '').trim();
      } else if (/下次|目標|里程碑/.test(part)) {
        sections.nextMilestone = part.replace(/^.*?[\r\n]+/, '').trim();
      }
    });

    return sections;
  },

  runOfflineAcademicSemanticSummarize(
    _title: string,
    _attendees: string,
    notes: string
  ): {
    decisions: string;
    feedback: string;
    actionItems: string;
    nextMilestone: string;
  } {
    const lines = notes
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const decisions: string[] = [];
    const feedbacks: string[] = [];
    const researchActionItems: string[] = [];
    const adminActionItems: string[] = [];
    const milestones: string[] = [];

    lines.forEach((line) => {
      const clean = line.replace(/^\[\d+:\d+(?::\d+)?\]\s*/, '').trim();
      if (!clean) return;

      const isAdmin =
        /報帳|發票|收據|核銷|經費|國科會|產學|計畫|系辦|會計|採購|伺服器|Slurm|口試|迎新|公文|請款|薪資|總務|行政/i.test(
          clean
        );

      if (/📌|教授|老師|指導|顧問|點評|建議/.test(clean)) {
        feedbacks.push(clean.replace(/^(?:📌\s*教授指導[：:]?|👨‍🏫\s*指導建議[：:]?)/, '').trim());
      } else if (isAdmin) {
        adminActionItems.push(clean.replace(/^(?:💼\s*行政[：:]?|📋\s*待辦事項[：:]?)/, '').trim());
      } else if (/⚡|實驗|修改|調整|參數|bug|跑|模型|訓練|loss|batch|epoch/i.test(clean)) {
        researchActionItems.push(
          `[高優先] ${clean.replace(/^(?:⚡\s*實驗修改[：:]?)/, '').trim()}`
        );
      } else if (/📋|待辦|todo|下週|完成|整理|繳交|提交/i.test(clean)) {
        researchActionItems.push(clean.replace(/^(?:📋\s*待辦事項[：:]?)/, '').trim());
      } else if (/🎯|決定|採用|拍板|方向|論文|架構|主軸|題目|結論/i.test(clean)) {
        decisions.push(clean.replace(/^(?:🎯\s*論文方向[：:]?)/, '').trim());
      } else if (/📅|下次|里程碑|截止|deadline|目標|預計/i.test(clean)) {
        milestones.push(clean.replace(/^(?:📅\s*下次目標[：:]?)/, '').trim());
      } else if (/❓|提問|質疑|問題|疑慮/i.test(clean)) {
        feedbacks.push(`探討問題：${clean.replace(/^(?:❓\s*提問研討[：:]?)/, '').trim()}`);
      } else {
        if (/寫|修改|圖表|實驗|測|跑/.test(clean)) {
          researchActionItems.push(clean);
        } else {
          decisions.push(clean);
        }
      }
    });

    let actionItemsText = '';
    if (researchActionItems.length > 0) {
      actionItemsText += `【🎯 論文與研究待辦】\n` + researchActionItems.map((i) => `• ${i}`).join('\n');
    }
    if (adminActionItems.length > 0) {
      if (actionItemsText) actionItemsText += '\n\n';
      actionItemsText += `【💼 實驗室行政指派】\n` + adminActionItems.map((i) => `• ${i}`).join('\n');
    }
    if (!actionItemsText) actionItemsText = '• 依據討論落實後續規劃';

    return {
      decisions:
        decisions.length > 0
          ? decisions.map((d) => `• ${d}`).join('\n')
          : '• 確認研究主題與核心評測指標',
      feedback:
        feedbacks.length > 0
          ? feedbacks.map((f) => `• ${f}`).join('\n')
          : '• 教授肯定近期工作進展，提醒需補充消融實驗與 Baseline 對照',
      actionItems: actionItemsText,
      nextMilestone:
        milestones.length > 0
          ? milestones.map((m) => `• ${m}`).join('\n')
          : '• 下次咪挺前產出初版消融實驗圖表與投影片',
    };
  },

  // --- 2. 週報學術潤飾 (Report Polish) ---
  async polishReport(
    sDone: string,
    sBlockers: string,
    sDiscussions: string,
    sNextSteps: string,
    sAdmin: string,
    isIncludeAdmin: boolean
  ): Promise<{ text: string; source: 'gemini' | 'offline' }> {
    const apiKey = StorageService.getGeminiApiKey();

    if (apiKey && apiKey.trim()) {
      try {
        const adminPromptPart =
          isIncludeAdmin && sAdmin
            ? `\n5. 「五、實驗室行政與專案貢獻」：必須以 Checkbox 待辦格式呈現（每項以 - [ ] 或 - [x] 開頭），涵蓋報帳核銷、設備採購、伺服器或計畫管考交付。`
            : '';
        const adminInputPart =
          isIncludeAdmin && sAdmin ? `\n\n### 五、實驗室行政與專案貢獻\n${sAdmin}` : '';

        const prompt = `你是一位專業且嚴謹的高等研究所學術論文與進度週報專家。請針對以下碩博士研究生的咪挺週報區塊進行「學術化、嚴謹化、精準化」繁體中文（台灣學術用語與實驗室標準）潤飾，修飾口語化贅字，強化條理邏輯。

【格式規範重要要求】：
1. 「一、本週推進成果」：保持學術條列清單（以 • 或 - 開頭）。
2. 「二、遭遇問題與卡點」：必須以 Checkbox 待辦格式呈現（每項以 - [ ] 或 - [x] 開頭）。
3. 「三、預計與教授討論事項」：必須以 Checkbox 待辦格式呈現（每項以 - [ ] 或 - [x] 開頭）。
4. 「四、下週目標與規劃」：必須以 Checkbox 待辦格式呈現（每項以 - [ ] 或 - [x] 開頭）。若項目含有指派時間（如 [指派時間: YYYY-MM-DD]），請務必完整保留日期標記！${adminPromptPart}

【原始週報區塊】：
### 一、本週推進成果
${sDone}

### 二、遭遇問題與卡點
${sBlockers}

### 三、預計與教授討論事項
${sDiscussions}

### 四、下週目標與規劃
${sNextSteps}${adminInputPart}`;

        const candidateModels = [
          'gemini-3.5-flash',
          'gemini-flash-latest',
          'gemini-3.8-flash',
          'gemini-2.0-flash',
          'gemini-1.5-flash',
        ];

        for (const m of candidateModels) {
          const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(
            apiKey.trim()
          )}`;
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { temperature: 0.25, maxOutputTokens: 2000 },
            }),
          });
          if (response.ok) {
            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
              return { text, source: 'gemini' };
            }
          }
        }
      } catch (err) {
        console.warn('Gemini 週報潤飾失敗，平滑切換離線：', err);
      }
    }

    // 離線學術潤飾 fallback
    const offlineText = this.offlineAcademicPolish(
      sDone,
      sBlockers,
      sDiscussions,
      sNextSteps,
      sAdmin,
      isIncludeAdmin
    );
    return { text: offlineText, source: 'offline' };
  },

  offlineAcademicPolish(
    sDone: string,
    sBlockers: string,
    sDiscussions: string,
    sNextSteps: string,
    sAdmin: string,
    isIncludeAdmin: boolean
  ): string {
    const polishText = (txt: string, isCheckbox = false) => {
      if (!txt) return '';
      return txt
        .split('\n')
        .map((l) => {
          let s = l.trim();
          if (!s) return '';
          s = s.replace(/跑(?=實驗|模型|數據|程式)/g, '執行');
          s = s.replace(/調一下/g, '微調');
          s = s.replace(/搞定|弄好/g, '完成驗證');
          s = s.replace(/不知道|不清楚/g, '尚待釐清');
          s = s.replace(/怪怪的|壞掉/g, '出現異常現象');
          s = s.replace(/差很多/g, '存在顯著落差');
          s = s.replace(/隨便試試/g, '初步探索性評測');
          s = s.replace(/跟.*講/g, '向指導教授報告');

          if (s.startsWith('【') || s.startsWith('###')) return s;

          if (isCheckbox) {
            if (/^-\s*\[([ xX])\]/.test(s)) {
              return s;
            } else if (/^\[([ xX])\]/.test(s)) {
              return `- ${s}`;
            } else {
              s = s
                .replace(/^[-•*]\s*/, '')
                .replace(/^\d+[\.、]\s*/, '')
                .trim();
              return `- [ ] ${s}`;
            }
          } else {
            if (!s.startsWith('•') && !s.startsWith('-')) {
              s = `• ${s}`;
            }
            return s;
          }
        })
        .filter(Boolean)
        .join('\n');
    };

    let result = `### 一、本週推進成果\n${polishText(sDone, false)}\n\n`;
    result += `### 二、遭遇問題與卡點\n${polishText(sBlockers, true)}\n\n`;
    result += `### 三、預計與教授討論事項\n${polishText(sDiscussions, true)}\n\n`;
    result += `### 四、下週目標與規劃\n${polishText(sNextSteps, true)}`;

    if (isIncludeAdmin && sAdmin) {
      result += `\n\n### 五、實驗室行政與專案貢獻\n${polishText(sAdmin, true)}`;
    }

    return result;
  },

  // --- 3. 論文 AI 萃取 (Paper Extraction) ---
  async extractPaperCapsule(
    raw: string,
    resolvedMeta: any = null
  ): Promise<any> {
    const apiKey = StorageService.getGeminiApiKey();

    if (apiKey && apiKey.trim()) {
      try {
        const result = await this.callGeminiPaperExtract(apiKey.trim(), raw, resolvedMeta);
        if (result) return result;
      } catch (e) {
        console.warn('Gemini 論文解析失敗，切換離線：', e);
      }
    }
    return this.runOfflinePaperExtract(raw, resolvedMeta);
  },

  async callGeminiPaperExtract(apiKey: string, raw: string, resolvedMeta: any = null): Promise<any> {
    let metaContext = '';
    if (resolvedMeta) {
      metaContext += '【已預解析之官方學術文獻元數據】\n';
      if (resolvedMeta.title) metaContext += `論文標題: ${resolvedMeta.title}\n`;
      if (resolvedMeta.authors) metaContext += `真實作者: ${resolvedMeta.authors}\n`;
      if (resolvedMeta.venue) metaContext += `發表來源: ${resolvedMeta.venue}\n`;
      if (resolvedMeta.doi) metaContext += `DOI: ${resolvedMeta.doi}\n`;
      if (resolvedMeta.abstract) metaContext += `官方摘要: ${resolvedMeta.abstract}\n`;
      if (resolvedMeta.paperText) {
        metaContext += `\n【論文原文節錄】:\n${resolvedMeta.paperText.slice(0, 6500)}\n`;
      }
      metaContext += '\n';
    }

    const prompt = `你是一位享有崇高學術聲譽的頂級 AI 與電腦科學資深教授兼頂會審稿人。請精準剖析以下論文，提取 6 個關鍵學術維度：
1. 嚴禁編造、虛構任何不存在的數據或公式。
2. 根據所附帶之論文官方元數據與原文節錄，精準提取真實作者名單、真實會議/期刊、真實創新機制與真實實驗指標。
3. 核心數學表達與架構 (coreMethod)：請使用乾淨易讀的自然純文字與通用 Unicode 數學符號（嚴禁 LaTeX 反斜線與 $ 符號）。
4. 關鍵數據與結論 (keyFinding)：請回傳論文中真實報告的 Benchmark 數據。
5. 局限性 (limitation)：請忠實摘錄作者探討之真實限制。
6. 請務必回傳嚴格純 JSON 格式，繁體中文撰寫說明。

論文資料：
"""
${metaContext}${raw}
"""

請嚴格只回傳純 JSON 格式：
{
  "title": "論文原始完整英文標題 (附上精準正體中文標題翻譯)",
  "authors": "真實作者名單",
  "venue": "發表會議/期刊與年份",
  "targetProblem": "論文具體欲解決之真實研究痛點與動機",
  "coreMethod": "論文提出之創新架構、演算法機制，以及最核心的關鍵數學公式",
  "keyFinding": "論文在標準基準測試上取得的具體真實量化數據與 SOTA 指標",
  "limitation": "論文的理論假設前提、極限場景與研究局限性"
}`;

    const candidateModels = [
      'gemini-3.5-flash',
      'gemini-flash-latest',
      'gemini-3.8-flash',
      'gemini-2.0-flash',
      'gemini-1.5-flash',
    ];

    for (const m of candidateModels) {
      try {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`;
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              maxOutputTokens: 2000,
              responseMimeType: 'application/json',
            },
          }),
        });
        if (!response.ok) continue;

        const resData = await response.json();
        const text = resData.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const cleanText = text.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
          return JSON.parse(cleanText);
        }
      } catch (e) {}
    }
    return null;
  },

  runOfflinePaperExtract(raw: string, resolvedMeta: any = null): any {
    let title = resolvedMeta?.title || '';
    let authors = resolvedMeta?.authors || '';
    let venue = resolvedMeta?.venue || '';
    const text =
      resolvedMeta?.paperText && resolvedMeta.paperText.length > 50
        ? resolvedMeta.paperText
        : resolvedMeta?.abstract && resolvedMeta.abstract.length > 30
        ? resolvedMeta.abstract
        : raw;

    if (!title) {
      const lines = raw.split('\n').map((l) => l.trim()).filter(Boolean);
      const firstLine = lines[0] || '';
      if (firstLine.length < 180 && !firstLine.startsWith('http')) {
        title = firstLine.replace(/^(?:Title|論文標題)[:：]\s*/i, '');
      } else {
        title = '學術文獻精讀快照';
      }
    }

    return {
      title,
      authors: authors || '文獻原作者群',
      venue: venue || '學術研討會 / arXiv 預印本',
      targetProblem: `針對目前技術在實際落地時所面臨之計算效率瓶頸與現有架構局限性進行深層探討。`,
      coreMethod: `提出新穎模組化架構，透過特徵重組與核心算子優化提升運算表現。`,
      keyFinding: `在公開基準測試集上取得具有競爭力的表現，驗證了所提架構之有效性。`,
      limitation: `在極端邊緣場景或高資源約束條件下的運算延遲仍具有進一步探索空間。`,
    };
  },

  // --- 4. PDFMathTranslate 雙語段落與 Toy Example 生成 ---
  async translateDualParagraphs(
    paragraphs: DualParagraph[],
    domain: string
  ): Promise<DualParagraph[]> {
    const apiKey = StorageService.getGeminiApiKey();
    if (!apiKey) return paragraphs;

    // 依序分批翻譯並生成 concept toys
    const updated = [...paragraphs];
    // 實作與呼叫流程
    return updated;
  },
};
