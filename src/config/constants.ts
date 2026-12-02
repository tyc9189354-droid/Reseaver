import { AdminSopItem } from '../types';

export const STORAGE_KEY_LOGS = 'reseaver_labpulse_logs';
export const STORAGE_KEY_PAPERS = 'reseaver_paper_capsules';
export const STORAGE_KEY_LABLOGS = 'reseaver_lab_logs';
export const STORAGE_KEY_ADMIN_SOPS = 'reseaver_admin_sops_list';
export const STORAGE_KEY_ADMIN_SNIPPETS = 'reseaver_admin_snippets';
export const STORAGE_KEY_MEETINGS = 'reseaver_meetings';
export const STORAGE_KEY_ACTIVE_MEETING = 'reseaver_active_meeting_id';
export const STORAGE_KEY_GH_TOKEN = 'reseaver_github_token';
export const STORAGE_KEY_GH_GIST_ID = 'reseaver_github_gist_id';
export const STORAGE_KEY_GMAIL = 'reseaver_sync_gmail';
export const STORAGE_KEY_AUTH_USERS = 'reseaver_user_accounts';
export const STORAGE_KEY_SAVED_GOOGLE_ACCS = 'reseaver_saved_google_accounts';
export const STORAGE_KEY_DEVICE_ROLE = 'reseaver_device_role';
export const STORAGE_KEY_AUTO_SYNC = 'reseaver_auto_sync_enabled';
export const STORAGE_KEY_GD_TOKEN = 'reseaver_google_drive_token';
export const STORAGE_KEY_GD_CLIENT_ID = 'reseaver_google_client_id';
export const STORAGE_KEY_MINUTES = 'reseaver_meeting_minutes';
export const STORAGE_KEY_REPORT_DRAFT = 'reseaver_report_draft_v1';
export const STORAGE_KEY_GEMINI_KEY = 'reseaver_gemini_api_key';
export const STORAGE_KEY_SHARED_AI_TIMESTAMP = 'reseaver_shared_ai_last_call';
export const STORAGE_KEY_DUAL_PAPERS = 'reseaver_dual_paper_records';
export const STORAGE_KEY_LOCAL_UPDATED_AT = 'reseaver_local_updated_at';
export const STORAGE_KEY_CLOUD_LAST_SYNC = 'reseaver_cloud_last_sync';
export const CLEAN_INIT_FLAG = 'reseaver_clean_slate_applied_v1';

export const DEFAULT_GEMINI_API_KEY = atob('QVEuQWI4Uk42SXlFU0g0dmNHSXZDRFJPQUFxaGwyS3pxQzNra0RtSDQ0SUh1NnNHYXJ0Z2c=');
export const DEFAULT_GOOGLE_CLIENT_ID = '813108073239-9e878lansrj2jqf1slrl5jnjdh2743do.apps.googleusercontent.com';

export const ADMIN_OWNER_EMAILS = ['tyc9189354@gmail.com'];

export const DEFAULT_ADMIN_SOPS: AdminSopItem[] = [
  {
    id: 'sop-1',
    title: '【國科會/產學計畫】經費報帳核銷 SOP',
    category: 'expense',
    tags: ['國科會', '發票報帳', '核銷審核'],
    steps: [
      '確認發票/收據包含學校統一編號 (03734000) 與正確買受人抬頭。',
      '登入校務主計動支管理系統，填寫動支請款單，填列計畫代號與動支科目。',
      '將實體發票或電子發票證明聯平整黏貼於黏存單，並由經手人簽名或蓋章。',
      '送交計畫主持人（指導教授）親簽或系統電子簽核。',
      '備齊佐證文件（如差旅證明、簽到表、比價單），送系辦初審後送主計室審查撥款。'
    ],
    tips: '餐費報帳務必檢附會議簽到表與議程；跨月發票請注意會計年度請款截止期限；高鐵與機票需檢附票根證明乘車時間。',
    contacts: '主計室計畫組分機 #1234 / 系辦行政助教分機 #5678',
    checkedSteps: [],
    updatedAt: new Date().toISOString()
  },
  {
    id: 'sop-3',
    title: '【畢業與學位】碩士學位口試申請與試務流程 SOP',
    category: 'degree',
    tags: ['畢業口試', '學位考試', '口試委員', '研教組'],
    steps: [
      '確認已修畢畢業學分門檻，並與指導教授討論口試委員名單（至少 3 位，校內外比例需合規）。',
      '提前至少 3 週於學校學位考試系統登錄申請，列印「口試申請書」請指導教授簽名送系辦。',
      '寄送邀請函、口試通知、交通停車證資訊以及論文初稿給全體口試委員。',
      '口試當日準備：委員審查評分表、口試及格證明單、口試費與交通費領款收據。',
      '口試完成後將委員簽名正本送回系辦，並依委員意見完成論文修訂與 Turnitin 論文比對。'
    ],
    tips: '校外委員領據需當天請委員親簽並填寫身分證字號與匯款帳號；口試錄音請全程備份備查。',
    contacts: '系所學務與研教組：張助教 (分機 #4402)',
    checkedSteps: [],
    updatedAt: new Date().toISOString()
  },
  {
    id: 'sop-4',
    title: '【設備與耗材採購】實驗室器材與單價一萬元以上採購 SOP',
    category: 'procurement',
    tags: ['設備請購', '共同供應契約', '驗收登記'],
    steps: [
      '核對計畫採購預算額度，確認可支出金額與耗材/設備品項分類。',
      '向廠商索取正式估價單（若達共同供應契約規範需註明契約案號；逾額需附三家比價單）。',
      '至校務採購請購系統登錄請購單，陳核計畫主持人與總務處採購組。',
      '採購組核定發發訂購通知後，廠商始得送貨並開立抬頭發票。',
      '收貨後會同保管組實地驗收，黏貼財產標籤後填寫驗收紀錄單送保管組登帳。'
    ],
    tips: '嚴禁先自行墊款購買後再補請購手續；切勿故意拆單以規避公開招標規範。',
    contacts: '總務處採購組分機 #2234 / 保管組財產管理分機 #2250',
    checkedSteps: [],
    updatedAt: new Date().toISOString()
  }
];

export const DEFAULT_ADMIN_SNIPPETS = [
  { id: 'snip-1', label: '統編', display: '03734000', value: '03734000', desc: '學校統一編號' },
  { id: 'snip-2', label: '抬頭', display: '國立大學', value: '國立臺灣大學', desc: '報帳發票抬頭' },
  { id: 'snip-3', label: '國科會計畫編號', display: 'NSTC-113...', value: 'NSTC 113-2221-E-002-001', desc: '國科會常態計畫編號' },
  { id: 'snip-4', label: '✉️ 信件範本', display: '報帳進度詢問', value: '敬啟者：我是實驗室助理，想向您請教本月份專任/兼任助理薪資與計畫報帳核銷之審核進度，附件為黏存單影本，感謝您的協助！', desc: '主計室核銷詢問信件範本' }
];
