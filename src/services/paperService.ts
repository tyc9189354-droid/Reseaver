import { PaperCapsule } from '../types';
import { StorageService } from './storageService';

export const PaperService = {
  getStoredPapers(): PaperCapsule[] {
    return StorageService.getPapers();
  },

  savePapers(papers: PaperCapsule[]): void {
    StorageService.savePapers(papers);
  },

  addPaper(paper: Omit<PaperCapsule, 'id' | 'createdAt' | 'reviewSchedule'>): PaperCapsule {
    const list = this.getStoredPapers();
    const newPaper: PaperCapsule = {
      ...paper,
      id: `paper-${Date.now()}`,
      createdAt: new Date().toISOString(),
      reviewSchedule: {
        nextReviewDate: new Date().toISOString(),
        intervalDays: 1,
        repetitionCount: 0,
        easeFactor: 2.5,
      },
    };
    list.unshift(newPaper);
    this.savePapers(list);
    return newPaper;
  },

  deletePaper(id: string): void {
    const list = this.getStoredPapers().filter((p) => p.id !== id);
    this.savePapers(list);
  },

  /**
   * 間隔重複演算法 (簡化版 SuperMemo-2)
   * rating: 1 (忘記/困難), 2 (普通), 3 (熟練/容易)
   */
  processReview(paper: PaperCapsule, rating: 1 | 2 | 3): PaperCapsule {
    const schedule = { ...paper.reviewSchedule };

    if (rating === 1) {
      schedule.intervalDays = 1;
      schedule.repetitionCount = 0;
      schedule.easeFactor = Math.max(1.3, schedule.easeFactor - 0.2);
    } else if (rating === 2) {
      schedule.repetitionCount += 1;
      schedule.intervalDays = Math.max(1, Math.round(schedule.intervalDays * 1.5));
    } else {
      schedule.repetitionCount += 1;
      if (schedule.repetitionCount === 1) {
        schedule.intervalDays = 2;
      } else if (schedule.repetitionCount === 2) {
        schedule.intervalDays = 4;
      } else {
        schedule.intervalDays = Math.round(schedule.intervalDays * schedule.easeFactor);
      }
      schedule.easeFactor += 0.1;
    }

    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + schedule.intervalDays);
    schedule.nextReviewDate = nextDate.toISOString();

    const updated = {
      ...paper,
      reviewSchedule: schedule,
    };

    const papers = this.getStoredPapers();
    const idx = papers.findIndex((p) => p.id === paper.id);
    if (idx >= 0) {
      papers[idx] = updated;
      this.savePapers(papers);
    }

    return updated;
  },

  /**
   * 將 LaTeX 語法全面轉換為自然易讀的純文字數學表達
   */
  cleanLatexToReadableMath(text: string): string {
    if (!text || typeof text !== 'string') return '';
    let s = text;

    s = s.replace(/\\(?:begin|end)\s*\{[a-zA-Z0-9*]+\}/g, '');
    s = s
      .replace(/\\left\s*\\([{}])/g, '$1')
      .replace(/\\right\s*\\([{}])/g, '$1')
      .replace(/\\left\s*([(\[{|.]|\\[{}])/g, '$1')
      .replace(/\\right\s*([)\]}|.]|\\[{}])/g, '$1')
      .replace(/\\left|\\right/g, '');

    for (let i = 0; i < 5; i++) {
      s = s.replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, '($1 / $2)');
    }
    s = s.replace(/\\frac\s*([a-zA-Z0-9])\s*([a-zA-Z0-9])/g, '($1 / $2)');

    s = s.replace(/\\sqrt\s*\[([^\]]+)\]\s*\{([^{}]+)\}/g, '$1√($2)');
    s = s.replace(/\\sqrt\s*\{([^{}]+)\}/g, '√($1)');

    for (let i = 0; i < 5; i++) {
      s = s.replace(
        /\\(?:text|mathrm|mathbf|mathit|mathsf|operatorname|mathcal|boldsymbol|bm|mathbb)\s*\{([^{}]+)\}/g,
        '$1'
      );
    }
    s = s.replace(
      /\\(?:text|mathrm|mathbf|mathit|mathsf|operatorname|mathcal|boldsymbol|bm|mathbb)\s+([a-zA-Z0-9])/g,
      '$1'
    );

    const greekMap: Record<string, string> = {
      alpha: 'α',
      beta: 'β',
      gamma: 'γ',
      Gamma: 'Γ',
      delta: 'δ',
      Delta: 'Δ',
      epsilon: 'ε',
      varepsilon: 'ε',
      zeta: 'ζ',
      eta: 'η',
      theta: 'θ',
      Theta: 'Θ',
      iota: 'ι',
      kappa: 'κ',
      lambda: 'λ',
      Lambda: 'Λ',
      mu: 'μ',
      nu: 'ν',
      xi: 'ξ',
      Xi: 'Ξ',
      pi: 'π',
      Pi: 'Π',
      rho: 'ρ',
      sigma: 'σ',
      Sigma: 'Σ',
      tau: 'τ',
      upsilon: 'υ',
      phi: 'φ',
      Phi: 'Φ',
      chi: 'χ',
      psi: 'ψ',
      Psi: 'Ψ',
      omega: 'ω',
      Omega: 'Ω',
    };

    for (const [k, v] of Object.entries(greekMap)) {
      s = s.replace(new RegExp(`\\\\${k}\\b`, 'g'), v);
    }

    const symbolMap: Record<string, string> = {
      times: '×',
      cdot: '·',
      div: '÷',
      pm: '±',
      mp: '∓',
      le: '≤',
      leq: '≤',
      ge: '≥',
      geq: '≥',
      ne: '≠',
      neq: '≠',
      approx: '≈',
      equiv: '≡',
      in: '∈',
      notin: '∉',
      subset: '⊂',
      subseteq: '⊆',
      cap: '∩',
      cup: '∪',
      forall: '∀',
      exists: '∃',
      nabla: '∇',
      partial: '∂',
      infty: '∞',
      sum: '∑',
      prod: '∏',
      int: '∫',
      leftarrow: '←',
      rightarrow: '→',
      Leftarrow: '⇐',
      Rightarrow: '⇒',
      leftrightarrow: '↔',
      iff: '⇔',
      mapsto: '↦',
      sim: '~',
      perp: '⊥',
      circ: '∘',
      ldots: '...',
      cdots: '...',
      dots: '...',
    };

    for (const [k, v] of Object.entries(symbolMap)) {
      s = s.replace(new RegExp(`\\\\${k}\\b`, 'g'), v);
    }

    s = s.replace(/\\([a-zA-Z]+)/g, '$1');
    s = s.replace(/\$/g, '');
    s = s.replace(/\s+/g, ' ').trim();
    return s;
  },
};
