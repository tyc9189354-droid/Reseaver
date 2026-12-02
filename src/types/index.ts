export type LogCategory = 'progress' | 'blocker' | 'discussion' | 'idea' | 'admin';

export interface LogEntry {
  id: string;
  category: LogCategory;
  content: string;
  tags: string[];
  createdAt: string; // ISO 8601
  isArchived?: boolean;
}

export interface WeeklyReportSections {
  whatWasDone: string[];
  blockers: string[];
  discussionPoints: string[];
  nextSteps: string[];
  adminTasks?: string[]; // 實驗室行政與專案進度
}

export interface WeeklyReport {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  meetingDate?: string;
  sections: WeeklyReportSections;
  rawMarkdown: string;
  status: 'draft' | 'finalized';
  includeAdmin?: boolean;
}

// --- 會議指派 Action Item 雙軌結構 ---
export type ActionItemType = 'research' | 'admin';

export interface MeetingActionItem {
  id: string;
  text: string;
  type: ActionItemType; // 'research' 論文研究 vs 'admin' 實驗室行政
  priority?: 'high' | 'normal';
  completed: boolean;
  assignedDate?: string;
}

// --- Meeting 設定 (多組 Meeting 管理) ---
export interface MeetingItem {
  id: string;
  title: string;          // 例如：指導教授個別咪挺、實驗室大咪、CVPR 投稿截稿
  targetTime: string;     // ISO 8601 或 'YYYY-MM-DDTHH:mm'
  repeatWeekly: boolean;  // 是否每週自動循環
  updatedAt?: string;     // 最後更新時間戳記 (ISO 8601)
  description?: string;
  color?: string;         // 標籤顏色
}

// --- 咪挺速記、錄音與會議紀錄 ---
export interface MeetingSummaryData {
  decisions: string;
  feedback: string;
  actionItems: string;
  nextMilestone: string;
}

export interface MeetingMinuteRecord {
  id: string;
  title: string;
  dateTime: string;
  attendees: string;
  notes: string;
  durationText?: string;
  summary?: MeetingSummaryData;
  createdAt: string;
  updatedAt?: string;
}

// --- PaperCapsule (論文膠囊) ---
export interface PaperCapsule {
  id: string;
  title: string;
  authors: string;
  year: number;
  venue?: string; // e.g. NeurIPS, CVPR, ICLR
  tags: string[]; // e.g. ['#LLM', '#Attention', '#Baseline']
  targetProblem: string; // 核心解決的問題
  coreMethod: string;    // 核心技術 / 創新架構
  keyFinding: string;    // 關鍵指標 / 驗證成果
  limitation: string;    // 局限性 / 未來改進方向
  createdAt: string;
  reviewSchedule: {
    nextReviewDate: string;
    intervalDays: number;
    repetitionCount: number;
    easeFactor: number; // 預設 2.5 (SM-2 算法)
  };
}

// --- LabLog (實驗日誌與避坑) ---
export type LabLogType = 'run' | 'gotcha' | 'sop';

export interface LabLogEntry {
  id: string;
  type: LabLogType;
  title: string;
  createdAt: string;
  tags: string[];
  parameters?: {
    model?: string;
    batchSize?: number;
    learningRate?: string;
    optimizer?: string;
    epochs?: number;
    metrics?: string;
  };
  notes?: string;
  symptom?: string;
  rootCause?: string;
  solution?: string;
  // 向下相容欄位
  sopSteps?: string[];
  sopNotes?: string;
}

// --- 行政 SOP (獨立模組) ---
export type AdminSopCategory = 'expense' | 'procurement' | 'server' | 'degree' | 'general';

export interface AdminSopItem {
  id: string;
  title: string;
  category: AdminSopCategory;
  tags: string[];
  steps: string[];
  tips?: string;        // 避雷提醒 / 常見退件原因
  contacts?: string;    // 聯絡窗口與分機
  snippets?: { label: string; text: string }[]; // 常用速查代碼/抬頭
  checkedSteps?: number[]; // 已勾選完成之步驟索引
  updatedAt: string;
}

// --- 常用行政速查 Snippet ---
export interface AdminSnippetItem {
  id: string;
  label: string;
  value: string;
  display?: string;
  desc?: string;
  text?: string;
}

// --- PDFMathTranslate Dual-Mode & Concept Example (論文雙語精讀與範例解析) ---
export interface ConceptExampleCapsule {
  conceptName: string;          // 核心概念/演算法名稱 (如 Multi-Head Attention)
  analogy: string;              // 通俗生活化比喻
  toyExample: {
    title: string;              // 範例情境 (如 2 個字詞的注意力權重推演)
    steps: string[];            // 一步步數值計算/流程 (支援 KaTeX 公式)
    resultSummary: string;      // 結論小結
  };
  codeSnippet?: {
    language: string;           // 如 'python'
    code: string;               // 5~10 行極簡示意代碼
    explanation?: string;       // 代碼關鍵解說
  };
}

export interface ExtractedMedia {
  id: string;
  type: 'figure' | 'table';
  label: string;                // 如 'Figure 1', 'Table 2'
  originalCaption: string;      // 原文說明文字
  translatedCaption?: string;   // 譯文說明文字
  pageIndex: number;
  imageDataUrl?: string;        // 提取的截圖 DataURL (可選)
}

export interface DualParagraph {
  id: string;
  order: number;
  type: 'heading' | 'paragraph' | 'equation' | 'caption';
  originalText: string;
  translatedText: string;
  hasMath: boolean;
  mathFormulas?: string[];      // 提取並保護的公式陣列
  detectedConcepts?: string[];  // 識別出的核心概念/術語
  exampleCapsule?: ConceptExampleCapsule; // AI 生成的秒懂範例卡
  mediaAnchorId?: string;       // 關聯的圖表 ID
}

export interface PaperTranslationRecord {
  id: string;
  filename: string;
  title: string;
  totalPages: number;
  createdAt: string;            // ISO 8601
  domain: string;               // 領域 (如 'cs_ai', 'biomed', 'general')
  paragraphs: DualParagraph[];  // 雙語對齊段落陣列
  mediaList: ExtractedMedia[];  // 提取的圖表清單
  keyTerms: { en: string; zh: string }[]; // 術語對照表
}

// --- 跨裝置同步 (P2P / Gist / Google Drive) ---
export interface ReseaverSyncPayload {
  version: string;
  timestamp: string;
  logs: LogEntry[];
  meetings: MeetingItem[];
  activeMeetingId?: string | null;
  papers: PaperCapsule[];
  labLogs: LabLogEntry[];
  adminSops?: AdminSopItem[];
  adminSnippets?: AdminSnippetItem[];
  minutes?: MeetingMinuteRecord[];
  reportDraft?: any;
}

// --- 使用者帳號與 SSO ---
export interface UserAccount {
  passwordHash?: string;
  provider: 'local' | 'google';
  name?: string;
  email?: string;
  picture?: string;
  createdAt: string;
  lastLoginAt: string;
}

export type UserAccountsMap = Record<string, UserAccount>;
