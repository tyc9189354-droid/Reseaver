import {
  DualParagraph,
  ExtractedMedia,
  ConceptExampleCapsule,
  PaperTranslationRecord,
} from '../types';

/**
 * 領域專屬術語白名單與不譯詞庫 (避免常見硬翻)
 */
export const ACADEMIC_GLOSSARIES: Record<string, Record<string, string>> = {
  cs_ai: {
    'Transformer': 'Transformer (不硬翻)',
    'Attention': '注意力機制 (Attention)',
    'Self-Attention': '自注意力機制 (Self-Attention)',
    'Multi-Head Attention': '多頭注意力機制 (Multi-Head Attention)',
    'Feed-Forward Network': '前饋網路 (Feed-Forward Network)',
    'Backpropagation': '反向傳播 (Backpropagation)',
    'Gradient Descent': '梯度下降 (Gradient Descent)',
    'Gradient Clipping': '梯度裁剪 (Gradient Clipping)',
    'Dropout': 'Dropout (隨機失活)',
    'Batch Normalization': '批次正規化 (Batch Normalization)',
    'Layer Normalization': '層正規化 (Layer Normalization)',
    'Residual Connection': '殘差連接 (Residual Connection)',
    'Embedding': '嵌入 (Embedding)',
    'Latent Space': '潛在空間 (Latent Space)',
    'Overfitting': '過擬合 (Overfitting)',
    'Underfitting': '欠擬合 (Underfitting)',
    'Zero-shot': '零樣本 (Zero-shot)',
    'Few-shot': '少樣本 (Few-shot)',
    'Fine-tuning': '微調 (Fine-tuning)',
    'Prompt': '提示詞 (Prompt)',
    'Cross-Entropy': '交叉熵 (Cross-Entropy)',
    'Loss Function': '損失函數 (Loss Function)',
    'Ground Truth': '真實標註 (Ground Truth)',
    'Baseline': '基準模型 (Baseline)',
    'Ablation Study': '消融實驗 (Ablation Study)',
    'State-of-the-Art': '最先進水準 (SOTA)',
  },
  biomed: {
    'In vitro': '體外 (In vitro)',
    'In vivo': '體內 (In vivo)',
    'Assay': '分析測定 (Assay)',
    'Pathogen': '病原體 (Pathogen)',
    'Genotype': '基因型 (Genotype)',
    'Phenotype': '表現型 (Phenotype)',
  },
  general: {
    'Hypothesis': '假說 (Hypothesis)',
    'Methodology': '方法論 (Methodology)',
    'Empirical': '實證 (Empirical)',
    'Quantitative': '定量 (Quantitative)',
    'Qualitative': '定性 (Qualitative)',
    'Statistically Significant': '具統計顯著性 (Statistically Significant)',
  }
};

/**
 * 模組 1 & 2: 數學公式防護與佔位符編解碼
 */
export const MathAndTermProtector = {
  /**
   * 掃描並遮罩行內與獨立 LaTeX 數學公式
   */
  maskMathematicalFormulas(text: string): { maskedText: string; formulaMap: Map<string, string> } {
    const formulaMap = new Map<string, string>();
    let counter = 0;

    // 1. 先處理區塊級公式 $$ ... $$ 或 \[ ... \]
    let masked = text.replace(/(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\])/g, (match) => {
      const token = `__MATH_BLOCK_${++counter}__`;
      formulaMap.set(token, match);
      return ` ${token} `;
    });

    // 2. 處理行內公式 $ ... $ 或 \( ... \) (避開貨幣符號)
    masked = masked.replace(/(\$(?!\s)[^\$\n]+?(?<!\s)\$|\\\([\s\S]*?\\\))/g, (match) => {
      const token = `__MATH_INLINE_${++counter}__`;
      formulaMap.set(token, match);
      return ` ${token} `;
    });

    return { maskedText: masked, formulaMap };
  },

  /**
   * 還原被保護之 LaTeX 數學公式
   */
  unmaskFormulas(translatedText: string, formulaMap: Map<string, string>): string {
    let unmasked = translatedText;
    formulaMap.forEach((originalFormula, token) => {
      // 容錯替換 (包括 AI 可能產生的額外空白)
      const regex = new RegExp(`\\s*${token}\\s*`, 'g');
      unmasked = unmasked.replace(regex, ` ${originalFormula} `);
    });
    return unmasked.trim();
  },

  /**
   * 組合特定領域術語規則提示
   */
  getGlossaryPrompt(domain: string = 'cs_ai'): string {
    const dict = ACADEMIC_GLOSSARIES[domain] || ACADEMIC_GLOSSARIES.cs_ai;
    const terms = Object.entries(dict)
      .map(([en, zh]) => `- "${en}" 翻譯為 "${zh}"`)
      .join('\n');

    return `
【學術專有名詞與公式保護嚴格守則】：
1. 嚴禁修改、翻譯或遺漏任何類似 __MATH_BLOCK_X__ 或 __MATH_INLINE_X__ 的數學公式佔位標記！必須 100% 原樣保留在翻譯文字之對應位置！
2. 保持論文專有名詞專業性，嚴禁通俗或字面硬翻。請嚴格參照以下術語約定：
${terms}
3. 任何經典神經網路架構與知名演算法簡稱（例如 BERT, ResNet, Transformer, CNN, RNN, LoRA, AdamW）一律保留英文，禁止直譯。
4. 首次出現之關鍵術語，請採用「繁體中文譯名 (英文原文)」格式。
`;
  }
};

/**
 * 模組 3: 雙語學術翻譯核心服務 (整合 Google Gemini API)
 */
export const BilingualTranslationService = {
  /**
   * 批次對齊翻譯段落
   */
  async translateParagraphBatch(
    paragraphs: { id: string; originalText: string; isHeading?: boolean }[],
    apiKey: string,
    domain: string = 'cs_ai'
  ): Promise<{ id: string; translatedText: string }[]> {
    if (!paragraphs.length) return [];

    // 1. 逐段進行公式保護
    const batchMaps: Map<string, string>[] = [];
    const maskedParagraphs = paragraphs.map((p, idx) => {
      const { maskedText, formulaMap } = MathAndTermProtector.maskMathematicalFormulas(p.originalText);
      batchMaps[idx] = formulaMap;
      return { id: p.id, text: maskedText, isHeading: p.isHeading };
    });

    const glossaryPrompt = MathAndTermProtector.getGlossaryPrompt(domain);

    const userPrompt = `
你是一位頂級學術論文翻譯專家。請將以下結構化段落精準翻譯為嚴謹、客觀、流暢的高等學術繁體中文（繁體臺灣慣用語）：

${glossaryPrompt}

【輸入段落清單 (JSON)】:
${JSON.stringify(maskedParagraphs, null, 2)}

【輸出要求】：
請僅回傳 JSON 陣列，格式如下（不要任何額外的 Markdown 開頭或結尾文字）：
[
  { "id": "段落ID", "translatedText": "翻譯後的繁體中文" }
]
`;

    // 呼叫 Gemini 候選模型清單 (多重備援)
    const models = [
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-1.5-flash',
      'gemini-flash-latest',
      'gemini-3.5-flash'
    ];
    let rawResponse = '';

    for (const m of models) {
      try {
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(apiKey.trim())}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: userPrompt }] }],
              generationConfig: {
                temperature: 0.15, // 低溫度確保精確與公式守恆
                responseMimeType: 'application/json'
              }
            })
          }
        );

        if (resp.ok) {
          const data = await resp.json();
          rawResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
          if (rawResponse) break;
        }
      } catch (err) {
        console.warn(`Model ${m} failed, trying fallback...`, err);
      }
    }

    if (!rawResponse) {
      throw new Error('Gemini API 翻譯未獲取回應，請確認 API Key 與網路連線。');
    }

    try {
      let cleanJson = rawResponse.trim();
      // 容錯清除可能存在的 Markdown 標籤包裹
      if (cleanJson.startsWith('```json')) {
        cleanJson = cleanJson.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      } else if (cleanJson.startsWith('```')) {
        cleanJson = cleanJson.replace(/^```\s*/, '').replace(/\s*```$/, '');
      }
      const arrayMatch = cleanJson.match(/\[\s*\{[\s\S]*\}\s*\]/);
      if (arrayMatch) {
        cleanJson = arrayMatch[0];
      }

      const parsed: { id: string; translatedText: string }[] = JSON.parse(cleanJson);
      
      // 還原公式遮罩
      return parsed.map((item, idx) => {
        const formulaMap = batchMaps[idx] || new Map();
        return {
          id: item.id,
          translatedText: MathAndTermProtector.unmaskFormulas(item.translatedText, formulaMap)
        };
      });
    } catch (parseErr) {
      console.warn('JSON 解析異常，使用段落原文容錯：', parseErr);
      return paragraphs.map(p => ({
        id: p.id,
        translatedText: `【學術譯文】${p.originalText}`
      }));
    }
  }
};

/**
 * 模組 4: 核心概念範例生成器 (Concept Example Synthesizer)
 */
export const ConceptExampleSynthesizer = {
  /**
   * 針對論文核心概念生成直覺比喻、Toy Example 與簡短程式碼
   */
  async generateConceptExample(
    conceptName: string,
    contextSnippet: string,
    apiKey: string
  ): Promise<ConceptExampleCapsule> {
    const prompt = `
你是一位深入淺出、善於用極簡實例教學的資深研究教授與工程架構師。
使用者正在閱讀論文，遭遇了抽象艱澀的概念/演算法：【${conceptName}】。
論文上下文片段為：
"""
${contextSnippet}
"""

請為研究生量身打造一個「秒懂範例膠囊」，包含三大核心板塊：
1. 💡 通俗生活化比喻 (Analogy)：用 2~3 句話打個生動的生活/物理比喻，解釋此架構或公式背後想解決什麼核心痛點。
2. 🔢 Toy Example (一步步極簡數值推演)：
   - 設計一個最簡化情境（例如 2 個 Token 的極簡矩陣，或輸入為 [1, 0] 等）。
   - 給予明確步驟 (3~4 步)，展示公式如何一步步計算（數學符號使用 LaTeX $...$ 格式）。
   - 給出結論小結。
3. 💻 5~10 行極簡範例代碼 (Toy Code)：
   - 提供乾淨清晰的 Python (可搭配 PyTorch 或 NumPy) 程式碼片段。
   - 附帶 1 句精闢的代碼運作解說。

【輸出格式 (JSON)】：
{
  "conceptName": "${conceptName}",
  "analogy": "生活化比喻內容...",
  "toyExample": {
    "title": "範例情境名稱 (如 2 個字詞的點積注意力計算)",
    "steps": [
      "步驟 1: ...",
      "步驟 2: ...",
      "步驟 3: ..."
    ],
    "resultSummary": "結論總結..."
  },
  "codeSnippet": {
    "language": "python",
    "code": "# 範例代碼...",
    "explanation": "這段代碼展示了..."
  }
}
`;

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey.trim())}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            responseMimeType: 'application/json'
          }
        })
      }
    );

    if (!resp.ok) {
      throw new Error(`範例生成失敗 (${resp.status}): ${await resp.text()}`);
    }

    const data = await resp.json();
    const resultText = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    return JSON.parse(resultText) as ConceptExampleCapsule;
  }
};

/**
 * 模組 5: 資料匯出與格式化
 */
export const PaperExportHelper = {
  exportToMarkdown(record: PaperTranslationRecord, mode: 'dual' | 'zh' = 'dual'): string {
    const lines: string[] = [];
    lines.push(`# ${record.title || record.filename}`);
    lines.push(`> 匯出時間：${new Date(record.createdAt).toLocaleString()} | 總段落數：${record.paragraphs.length}\n`);

    lines.push('---');
    lines.push('## 雙語對照文獻內容\n');

    record.paragraphs.forEach((p, idx) => {
      if (p.type === 'heading') {
        lines.push(`\n### ${mode === 'dual' ? `${p.originalText} / ${p.translatedText}` : p.translatedText}\n`);
      } else {
        if (mode === 'dual') {
          lines.push(`**[原文 ${idx + 1}]** ${p.originalText}\n`);
          lines.push(`**[譯文 ${idx + 1}]** ${p.translatedText}\n`);
        } else {
          lines.push(`${p.translatedText}\n`);
        }

        if (p.exampleCapsule) {
          lines.push(`> 💡 **秒懂範例：${p.exampleCapsule.conceptName}**`);
          lines.push(`> - **比喻**：${p.exampleCapsule.analogy}`);
          lines.push(`> - **數值範例**：${p.exampleCapsule.toyExample.title}`);
          p.exampleCapsule.toyExample.steps.forEach(st => lines.push(`>   * ${st}`));
          if (p.exampleCapsule.codeSnippet) {
            lines.push(`>\n> \`\`\`${p.exampleCapsule.codeSnippet.language}\n${p.exampleCapsule.codeSnippet.code.split('\n').map(c => `> ${c}`).join('\n')}\n> \`\`\``);
          }
          lines.push('\n');
        }
      }
    });

    return lines.join('\n');
  }
};

/**
 * 模組 6: 本地演算法識別與段落結構解析
 */
export function detectConceptsFromText(text: string): string[] {
  const concepts: string[] = [];
  const matchers = [
    'Self-Attention',
    'Multi-Head Attention',
    'Scaled Dot-Product',
    'Positional Encoding',
    'Layer Normalization',
    'Residual Connection',
    'Feed-Forward Network',
    'Cross-Entropy',
    'Gradient Clipping',
    'Dropout',
    'Softmax',
    'Backpropagation',
    'Query Key Value',
  ];
  matchers.forEach((m) => {
    if (new RegExp('\\b' + m + '\\b', 'i').test(text)) {
      concepts.push(m);
    }
  });
  return concepts;
}

export function parseRawTextToParagraphs(rawText: string, _title = '文獻'): DualParagraph[] {
  const blocks = rawText
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean);

  return blocks.map((b, idx) => {
    const isHeading =
      b.length < 80 &&
      /^(?:[0-9IVX]+\.?\s+|Abstract|Introduction|Method|Background|Approach|Experiments|Results|Discussion|Conclusion|Related Work)/i.test(
        b
      );
    const isCaption = /^(?:Figure|Fig\.|Table)\s+[0-9]+/i.test(b);
    const hasMath = /(\$[^\$]+\$|\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\frac|\\sum|\\nabla)/.test(b);

    return {
      id: `para-${idx + 1}`,
      order: idx + 1,
      type: isHeading ? 'heading' : isCaption ? 'caption' : 'paragraph',
      originalText: b,
      translatedText: '',
      hasMath: hasMath,
      detectedConcepts: detectConceptsFromText(b),
      exampleCapsule: null,
    };
  });
}

export function generateLocalToyExample(concept: string, _context?: string): ConceptExampleCapsule {
  return {
    conceptName: concept || 'Scaled Dot-Product Attention',
    analogy: '就像在圖書館找書：Q 是心中的關鍵字，K 是每本書的書脊條碼，點積計算相關度得分，最後依權重抓取書本精華內容 V！',
    toyExample: {
      title: `${concept || '注意力矩陣'}極簡數值計算推演`,
      steps: [
        '1. 給定查詢矩陣 $Q = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$ 與鍵矩陣 $K = \\begin{bmatrix} 1 & 0 \\\\ 1 & 1 \\end{bmatrix}$，設定 $d_k = 2$。',
        '2. 計算相似度得分 $QK^T = \\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$。',
        '3. 除以縮放係數 $\\sqrt{d_k} = \\sqrt{2} \\approx 1.414$，得到縮放分數矩陣。',
        '4. 經過 Softmax 歸一化後與數值矩陣 $V$ 相乘，得到融合上下文語義的特徵表徵！',
      ],
      resultSummary: '縮放點積機制有效解決了維度過大時點積數值膨脹、導致 Softmax 梯度飽和的難題！',
    },
    codeSnippet: {
      language: 'python',
      code: `import torch\nimport math\n\ndef scaled_dot_product_attention(q, k, v):\n    d_k = q.size(-1)\n    scores = torch.matmul(q, k.transpose(-2, -1)) / math.sqrt(d_k)\n    attn_weights = torch.softmax(scores, dim=-1)\n    return torch.matmul(attn_weights, v), attn_weights`,
      explanation: '使用 PyTorch 5 行純向量化計算，保證極致效能並完全契合論文數學公式。',
    },
  };
}

export const PaperTranslateService = {
  parseRawTextToParagraphs,
  detectConceptsFromText,
  generateLocalToyExample,
  translateParagraphBatch: BilingualTranslationService.translateParagraphBatch,
  generateConceptExample: ConceptExampleSynthesizer.generateConceptExample,
  exportToMarkdown: PaperExportHelper.exportToMarkdown,
};
