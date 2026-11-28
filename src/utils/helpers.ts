import {
  ADMIN_OWNER_EMAILS,
  STORAGE_KEY_GMAIL,
  STORAGE_KEY_GEMINI_KEY,
  STORAGE_KEY_SHARED_AI_TIMESTAMP,
} from '../config/constants';

export function escapeHtml(str: string): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function formatTimeMS(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600).toString().padStart(2, '0');
  const m = Math.floor((totalSec % 3600) / 60).toString().padStart(2, '0');
  const s = (totalSec % 60).toString().padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export function formatRelativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return '剛剛';
  if (diffMins < 60) return `${diffMins} 分鐘前`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours} 小時前`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} 天前`;
}

export function copyToClipboard(text: string, successMsg?: string): Promise<boolean> {
  return navigator.clipboard.writeText(text).then(
    () => {
      if (successMsg && typeof window !== 'undefined' && (window as any).showToast) {
        (window as any).showToast(successMsg);
      }
      return true;
    },
    (err) => {
      console.error('複製失敗', err);
      return false;
    }
  );
}

export function downloadFile(content: string, filename: string, mimeType = 'text/markdown;charset=utf-8;'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function hashUserPassword(password: string): Promise<string> {
  try {
    const enc = new TextEncoder().encode(password + '_reseaver_salt_key');
    const buf = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  } catch (e) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      hash = (hash << 5) - hash + password.charCodeAt(i);
      hash |= 0;
    }
    return 'fallback_' + Math.abs(hash).toString(36);
  }
}

export function isOwnerAdminUser(): boolean {
  if (typeof window === 'undefined') return false;
  const email = (localStorage.getItem(STORAGE_KEY_GMAIL) || '').trim().toLowerCase();
  return ADMIN_OWNER_EMAILS.includes(email);
}

export function checkSharedAiRateLimit(): {
  allowed: boolean;
  remainingSec: number;
  isCustom: boolean;
  isOwner: boolean;
} {
  if (isOwnerAdminUser()) {
    return { allowed: true, remainingSec: 0, isCustom: false, isOwner: true };
  }

  const customKey = localStorage.getItem(STORAGE_KEY_GEMINI_KEY);
  if (customKey && customKey.trim()) {
    return { allowed: true, remainingSec: 0, isCustom: true, isOwner: false };
  }

  const lastCall = parseInt(localStorage.getItem(STORAGE_KEY_SHARED_AI_TIMESTAMP) || '0', 10);
  const now = Date.now();
  const cooldownMs = 60 * 1000; // 60 秒冷卻
  const elapsed = now - lastCall;

  if (elapsed < cooldownMs) {
    const remainingSec = Math.ceil((cooldownMs - elapsed) / 1000);
    return { allowed: false, remainingSec, isCustom: false, isOwner: false };
  }

  return { allowed: true, remainingSec: 0, isCustom: false, isOwner: false };
}

export function recordSharedAiUsage(): void {
  if (isOwnerAdminUser()) return;
  const customKey = localStorage.getItem(STORAGE_KEY_GEMINI_KEY);
  if (!customKey || !customKey.trim()) {
    localStorage.setItem(STORAGE_KEY_SHARED_AI_TIMESTAMP, Date.now().toString());
  }
}
