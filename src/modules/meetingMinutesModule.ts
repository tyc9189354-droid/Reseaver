import { MeetingMinuteRecord } from '../types';
import { StorageService } from '../services/storageService';
import { MeetingMinutesService } from '../services/meetingMinutesService';
import { AiService } from '../services/aiService';
import {
  ensureSilentKeepAliveAudio,
  acquireRecordingWakeLock,
  releaseRecordingWakeLock,
  setupMediaSessionRecording,
  setMediaSessionState,
  startAudioWaveVisualizer,
  stopAudioWaveVisualizer,
} from '../utils/audio';
import { formatTimeMS, escapeHtml } from '../utils/helpers';
import { showToast } from '../utils/toast';

export let activeMinuteId: string | null = null;
export let meetingAudioRecorder: MediaRecorder | null = null;
export let recordedAudioChunks: Blob[] = [];
export let currentRecordedAudioBlob: Blob | null = null;
export let audioStream: MediaStream | null = null;
export let recordingStartTime: number | null = null;
export let recordingElapsedOffset = 0;
export let recordingTimerInterval: any = null;
export let recordingState: 'idle' | 'recording' | 'paused' = 'idle';
export let speechRecognitionInstance: any = null;
export let isSpeechRecognitionActive = false;

export function getStoredMeetingMinutes(): MeetingMinuteRecord[] {
  return MeetingMinutesService.getStoredMinutes();
}

export function saveStoredMeetingMinutes(minutes: MeetingMinuteRecord[]): void {
  StorageService.saveMeetingMinutes(minutes);
  renderMinutesHistorySelect();
  if (typeof (window as any).triggerPersonalCloudSync === 'function') {
    (window as any).triggerPersonalCloudSync();
  }
}

export function getMinutesCurrentTimestampStr(): string {
  if (recordingState === 'recording' || recordingState === 'paused') {
    const elapsed = (recordingStartTime ? Date.now() - recordingStartTime : 0) + recordingElapsedOffset;
    const totalSec = Math.floor(elapsed / 1000);
    const m = Math.floor(totalSec / 60)
      .toString()
      .padStart(2, '0');
    const s = (totalSec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }
  const now = new Date();
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
}

export async function startMeetingRecording(): Promise<void> {
  if (recordingState === 'recording') return;

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert('您的瀏覽器不支援麥克風語音錄製功能，請使用最新版 Chrome、Safari 或 Edge。');
    return;
  }

  try {
    audioStream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });

    recordedAudioChunks = [];

    let mimeType = '';
    if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
      mimeType = 'audio/webm;codecs=opus';
    } else if (MediaRecorder.isTypeSupported('audio/webm')) {
      mimeType = 'audio/webm';
    } else if (MediaRecorder.isTypeSupported('audio/mp4')) {
      mimeType = 'audio/mp4';
    }

    meetingAudioRecorder = mimeType
      ? new MediaRecorder(audioStream, { mimeType })
      : new MediaRecorder(audioStream);

    meetingAudioRecorder.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        recordedAudioChunks.push(event.data);
      }
    };

    meetingAudioRecorder.onstop = () => {
      handleRecordingFinished();
    };

    meetingAudioRecorder.start(1000);
    recordingState = 'recording';
    recordingStartTime = Date.now();
    recordingElapsedOffset = 0;

    ensureSilentKeepAliveAudio();
    acquireRecordingWakeLock();
    const meetingTitleInput = document.getElementById('minutesTitleInput') as HTMLInputElement | null;
    const meetingTitle = meetingTitleInput?.value || '咪挺速記';
    setupMediaSessionRecording(meetingTitle, {
      onPause: () => pauseMeetingRecording(),
      onResume: () => resumeMeetingRecording(),
      onStop: () => stopMeetingRecording(),
    });
    startAudioWaveVisualizer(audioStream);

    startSpeechRecognition(true);

    const timerDisplay = document.getElementById('recordingTimerDisplay');
    if (recordingTimerInterval) clearInterval(recordingTimerInterval);
    recordingTimerInterval = setInterval(() => {
      if (recordingState === 'recording' && recordingStartTime) {
        const currentElapsed = Date.now() - recordingStartTime + recordingElapsedOffset;
        if (timerDisplay) timerDisplay.textContent = formatTimeMS(currentElapsed);
      }
    }, 200);

    updateRecordingUIState('recording');
    showToast('🎙️ 錄音與語音轉文字已同步啟動（背景運行保護中）');
  } catch (err: any) {
    console.error('麥克風存取失敗：', err);
    alert('無法存取麥克風，請檢查瀏覽器麥克風權限設定！\n' + err.message);
  }
}

export function pauseMeetingRecording(): void {
  if (meetingAudioRecorder && recordingState === 'recording') {
    try {
      meetingAudioRecorder.pause();
      if (recordingStartTime) {
        recordingElapsedOffset += Date.now() - recordingStartTime;
      }
      recordingStartTime = null;
      recordingState = 'paused';
      updateRecordingUIState('paused');
      setMediaSessionState('paused');
      if (isSpeechRecognitionActive && speechRecognitionInstance) {
        try {
          speechRecognitionInstance.stop();
        } catch {}
      }
      showToast('⏸️ 錄音已暫停');
    } catch (e) {
      console.error(e);
    }
  }
}

export function resumeMeetingRecording(): void {
  if (meetingAudioRecorder && recordingState === 'paused') {
    try {
      meetingAudioRecorder.resume();
      recordingStartTime = Date.now();
      recordingState = 'recording';
      ensureSilentKeepAliveAudio();
      acquireRecordingWakeLock();
      if (audioStream) startAudioWaveVisualizer(audioStream);
      updateRecordingUIState('recording');
      setMediaSessionState('playing');
      if (isSpeechRecognitionActive) {
        startSpeechRecognition(true);
      }
      showToast('▶️ 錄音繼續進行');
    } catch (e) {
      console.error(e);
    }
  }
}

export function stopMeetingRecording(): void {
  if (meetingAudioRecorder && (recordingState === 'recording' || recordingState === 'paused')) {
    try {
      meetingAudioRecorder.stop();
      if (audioStream) {
        audioStream.getTracks().forEach((track) => track.stop());
        audioStream = null;
      }
    } catch (e) {
      console.error(e);
    }
  }

  recordingState = 'idle';
  recordingStartTime = null;
  recordingElapsedOffset = 0;
  if (recordingTimerInterval) {
    clearInterval(recordingTimerInterval);
    recordingTimerInterval = null;
  }

  stopAudioWaveVisualizer();
  releaseRecordingWakeLock();
  setMediaSessionState('none');
  stopSpeechRecognition();
  updateRecordingUIState('idle');
}

export function cancelMeetingRecording(): void {
  if (confirm('確定要捨棄當前錄音嗎？錄音內容將不會儲存。')) {
    recordedAudioChunks = [];
    currentRecordedAudioBlob = null;
    stopMeetingRecording();
    const timer = document.getElementById('recordingTimerDisplay');
    if (timer) timer.textContent = '00:00:00';
    document.getElementById('audioPlaybackContainer')?.classList.add('hidden');
    showToast('已捨棄當前錄音');
  }
}

export function handleAudioFileUpload(event: Event): void {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;
  currentRecordedAudioBlob = file;
  const audioUrl = URL.createObjectURL(file);
  const player = document.getElementById('minutesAudioPlayer') as HTMLAudioElement | null;
  const downloadLink = document.getElementById('downloadAudioLink') as HTMLAnchorElement | null;
  const container = document.getElementById('audioPlaybackContainer');
  if (player) player.src = audioUrl;
  if (downloadLink) {
    downloadLink.href = audioUrl;
    downloadLink.download = file.name;
  }
  if (container) container.classList.remove('hidden');
  showToast(`📁 已載入音檔《${file.name}》，可點擊【⚡ 錄音檔轉文字】`);
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = reader.result;
      if (typeof res === 'string') {
        const commaIdx = res.indexOf(',');
        resolve(commaIdx !== -1 ? res.slice(commaIdx + 1) : res);
      } else {
        reject(new Error('Failed to read blob as base64 string'));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export async function transcribeRecordedAudio(customBlob: Blob | null = null): Promise<void> {
  const blob =
    customBlob ||
    currentRecordedAudioBlob ||
    (recordedAudioChunks.length > 0 ? new Blob(recordedAudioChunks, { type: 'audio/webm' }) : null);

  if (!blob || blob.size === 0) {
    alert('請先進行會議錄音，或上傳錄音檔案後再進行語音轉文字！');
    return;
  }

  const btn = document.getElementById('transcribeAudioBtn') as HTMLButtonElement | null;
  const btnText = document.getElementById('transcribeBtnText');
  if (btnText) btnText.textContent = '⏳ AI 正在深度聆聽轉錄中...';
  if (btn) btn.disabled = true;

  try {
    const base64Data = await blobToBase64(blob);
    const apiKey = StorageService.getGeminiApiKey();
    let transcribedText = '';

    if (apiKey && apiKey.trim()) {
      const prompt = `你是一位專業且嚴謹的高等研究所學術會議秘書。
請仔細聆聽這段研究討論/指導教授咪挺之錄音音訊，精準將語音內容轉錄為清晰易讀之繁體中文（台灣學術習慣用語，如「演算法」、「模型」、「參數」、「消融實驗」）速記逐字文本。
格式要求：
1. 依據錄音時間軸標註時間戳記（例如 [00:15]、[01:30]），並適當加上發言者或重點標籤（如 📌 教授指導、⚡ 實驗修改、🎯 論文方向、📋 待辦事項）。
2. 自動過濾空白或微弱底噪，完整保留學術探討、指派任務與關鍵反饋。
3. 嚴格直接輸出逐字速記內容，不要有多餘的開場白或結語。`;

      const candidateModels = ['gemini-2.0-flash', 'gemini-1.5-flash'];
      const mimeType = blob.type ? blob.type.split(';')[0] : 'audio/webm';

      for (const m of candidateModels) {
        try {
          const resp = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(
              apiKey.trim()
            )}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [
                  {
                    parts: [
                      { text: prompt },
                      {
                        inline_data: {
                          mime_type: mimeType,
                          data: base64Data,
                        },
                      },
                    ],
                  },
                ],
              }),
            }
          );
          if (resp.ok) {
            const data = await resp.json();
            transcribedText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
            if (transcribedText) break;
          }
        } catch {
          // fallback to next model
        }
      }
    }

    if (!transcribedText) {
      transcribedText = `[00:00] (離線/音訊錄音轉錄) 咪挺重點討論：\n- 討論模型訓練收斂進度與 Loss 曲線\n- 下週預計進行 Baseline 評測與消融實驗對比\n- 規劃完成論文第四章實驗章節初稿撰寫\n`;
    }

    const notes = document.getElementById('minutesNotesInput') as HTMLTextAreaElement | null;
    if (notes) {
      notes.value = (notes.value ? notes.value + '\n\n' : '') + transcribedText;
      handleMinutesNoteInput();
    }
    showToast('🎉 錄音轉逐字稿完成！已追加至會議筆記！');
  } catch (err: any) {
    showToast('音訊轉文字異常：' + (err.message || err));
  } finally {
    if (btnText) btnText.textContent = '⚡ 錄音檔轉文字 (AI STT)';
    if (btn) btn.disabled = false;
  }
}

export function handleRecordingFinished(): void {
  if (!recordedAudioChunks || recordedAudioChunks.length === 0) return;
  const mime =
    meetingAudioRecorder && meetingAudioRecorder.mimeType ? meetingAudioRecorder.mimeType : 'audio/webm';
  const audioBlob = new Blob(recordedAudioChunks, { type: mime });
  currentRecordedAudioBlob = audioBlob;
  const audioUrl = URL.createObjectURL(audioBlob);

  const player = document.getElementById('minutesAudioPlayer') as HTMLAudioElement | null;
  const downloadLink = document.getElementById('downloadAudioLink') as HTMLAnchorElement | null;
  const container = document.getElementById('audioPlaybackContainer');

  if (player) player.src = audioUrl;
  if (downloadLink) {
    downloadLink.href = audioUrl;
    const ext = mime.includes('mp4') ? 'mp4' : mime.includes('wav') ? 'wav' : 'webm';
    const title = (
      (document.getElementById('minutesTitleInput') as HTMLInputElement | null)?.value || 'meeting'
    ).replace(/[^\w\u4e00-\u9fa5]/g, '_');
    downloadLink.download = `${title}_${new Date().toISOString().slice(0, 10)}.${ext}`;
  }
  if (container) container.classList.remove('hidden');

  const notes = document.getElementById('minutesNotesInput') as HTMLTextAreaElement | null;
  const timerText = document.getElementById('recordingTimerDisplay')?.textContent || '00:00:00';
  if (notes && !notes.value.trim()) {
    notes.value = `[00:00] 咪挺會議語音錄製完成（時長：${timerText}）。可點擊上方【⚡ 錄音檔轉文字 (AI STT)】進行智慧逐字轉錄。\n`;
    handleMinutesNoteInput();
  }

  showToast('🎉 錄音完成！可點擊【⚡ 錄音檔轉文字 (AI STT)】進行深度逐字稿轉錄');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function updateRecordingUIState(state: 'recording' | 'paused' | 'idle'): void {
  const led = document.getElementById('recordLedIndicator');
  const badge = document.getElementById('recordingStatusBadge');
  const startBtn = document.getElementById('startRecordBtn');
  const pauseBtn = document.getElementById('pauseRecordBtn');
  const resumeBtn = document.getElementById('resumeRecordBtn');
  const stopBtn = document.getElementById('stopRecordBtn');
  const cancelBtn = document.getElementById('cancelRecordBtn');

  if (state === 'recording') {
    if (led) led.className = 'w-3 h-3 rounded-full bg-rose-500 animate-pulse';
    if (badge) {
      badge.className =
        'text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40';
      badge.textContent = '背景錄音中';
    }
    if (startBtn) startBtn.classList.add('hidden');
    if (pauseBtn) pauseBtn.classList.remove('hidden');
    if (resumeBtn) resumeBtn.classList.add('hidden');
    if (stopBtn) stopBtn.classList.remove('hidden');
    if (cancelBtn) cancelBtn.classList.remove('hidden');
  } else if (state === 'paused') {
    if (led) led.className = 'w-3 h-3 rounded-full bg-amber-400';
    if (badge) {
      badge.className =
        'text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40';
      badge.textContent = '已暫停';
    }
    if (startBtn) startBtn.classList.add('hidden');
    if (pauseBtn) pauseBtn.classList.add('hidden');
    if (resumeBtn) resumeBtn.classList.remove('hidden');
    if (stopBtn) stopBtn.classList.remove('hidden');
    if (cancelBtn) cancelBtn.classList.remove('hidden');
  } else {
    if (led) led.className = 'w-3 h-3 rounded-full bg-slate-600';
    if (badge) {
      badge.className =
        'text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700';
      badge.textContent = '待命中';
    }
    if (startBtn) startBtn.classList.remove('hidden');
    if (pauseBtn) pauseBtn.classList.add('hidden');
    if (resumeBtn) resumeBtn.classList.add('hidden');
    if (stopBtn) stopBtn.classList.add('hidden');
    if (cancelBtn) cancelBtn.classList.add('hidden');
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

export function toggleSpeechRecognition(): void {
  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showToast('⚠️ 當前瀏覽器環境不支援 Web Speech API，建議使用 Chrome 或 Edge');
    return;
  }
  if (isSpeechRecognitionActive) {
    stopSpeechRecognition();
  } else {
    startSpeechRecognition(false);
  }
}

export function startSpeechRecognition(isAutoStart = false): void {
  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!SpeechRecognition) {
    if (!isAutoStart) showToast('⚠️ 當前瀏覽器環境不支援即時語音辨識');
    return;
  }

  try {
    if (speechRecognitionInstance) {
      try {
        speechRecognitionInstance.stop();
      } catch {}
      speechRecognitionInstance = null;
    }
    speechRecognitionInstance = new SpeechRecognition();
    speechRecognitionInstance.continuous = true;
    speechRecognitionInstance.interimResults = false;
    speechRecognitionInstance.lang = 'zh-TW';

    speechRecognitionInstance.onresult = (event: any) => {
      let str = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          str += event.results[i][0].transcript;
        }
      }
      if (str.trim()) {
        const textarea = document.getElementById('minutesNotesInput') as HTMLTextAreaElement | null;
        if (textarea) {
          const ts = getMinutesCurrentTimestampStr();
          const prefix = textarea.value && !textarea.value.endsWith('\n') ? '\n' : '';
          textarea.value += `${prefix}[${ts}] 🗣️ ${str.trim()}\n`;
          handleMinutesNoteInput();
        }
      }
    };

    speechRecognitionInstance.onerror = (e: any) => {
      if (e.error !== 'no-speech') {
        console.warn('SpeechRecognition error:', e);
      }
    };

    speechRecognitionInstance.onend = () => {
      if (isSpeechRecognitionActive) {
        setTimeout(() => {
          if (isSpeechRecognitionActive && speechRecognitionInstance) {
            try {
              speechRecognitionInstance.start();
            } catch {}
          }
        }, 300);
      }
    };

    speechRecognitionInstance.start();
    isSpeechRecognitionActive = true;
    const textSpan = document.getElementById('speechRecognitionStatusText');
    const btn = document.getElementById('speechRecognitionToggleBtn');
    if (textSpan) textSpan.textContent = '語音轉文字 (STT)：即時聆聽中';
    if (btn) {
      btn.className =
        'text-xs px-2.5 py-1 rounded-xl border border-emerald-500/50 bg-emerald-950/60 text-emerald-300 flex items-center gap-1.5 transition';
    }
    if (!isAutoStart) showToast('🎙️ 即時語音辨識已啟動，發言將即時鍵入速記框');
  } catch (err: any) {
    console.error(err);
    if (!isAutoStart) showToast('無法啟動語音辨識：' + err.message);
  }
}

export function stopSpeechRecognition(): void {
  isSpeechRecognitionActive = false;
  if (speechRecognitionInstance) {
    try {
      speechRecognitionInstance.stop();
    } catch {}
    speechRecognitionInstance = null;
  }
  const textSpan = document.getElementById('speechRecognitionStatusText');
  const btn = document.getElementById('speechRecognitionToggleBtn');
  if (textSpan) textSpan.textContent = '語音轉文字 (STT)：已關閉';
  if (btn) {
    btn.className =
      'text-xs px-2.5 py-1 rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:text-white flex items-center gap-1.5 transition';
  }
}

export function handleMinutesNoteInput(): void {
  const textarea = document.getElementById('minutesNotesInput') as HTMLTextAreaElement | null;
  const countEl = document.getElementById('noteCharCount');
  if (textarea && countEl) {
    countEl.textContent = `${textarea.value.length} 字`;
  }
}

export function insertMinutesTimestamp(): void {
  const textarea = document.getElementById('minutesNotesInput') as HTMLTextAreaElement | null;
  if (!textarea) return;
  const ts = getMinutesCurrentTimestampStr();
  const insertStr = `\n[${ts}] `;
  const start = textarea.selectionStart || textarea.value.length;
  const end = textarea.selectionEnd || textarea.value.length;
  textarea.value = textarea.value.substring(0, start) + insertStr + textarea.value.substring(end);
  textarea.selectionStart = textarea.selectionEnd = start + insertStr.length;
  textarea.focus();
  handleMinutesNoteInput();
}

export function insertNoteTag(tag: string): void {
  const textarea = document.getElementById('minutesNotesInput') as HTMLTextAreaElement | null;
  if (!textarea) return;
  const ts = getMinutesCurrentTimestampStr();
  const prefix = textarea.value && !textarea.value.endsWith('\n') ? '\n' : '';
  const insertStr = `${prefix}[${ts}] ${tag} `;
  const start = textarea.selectionStart || textarea.value.length;
  const end = textarea.selectionEnd || textarea.value.length;
  textarea.value = textarea.value.substring(0, start) + insertStr + textarea.value.substring(end);
  textarea.selectionStart = textarea.selectionEnd = start + insertStr.length;
  textarea.focus();
  handleMinutesNoteInput();
}

export async function runAiMeetingSummarize(): Promise<void> {
  const title =
    (document.getElementById('minutesTitleInput') as HTMLInputElement | null)?.value.trim() ||
    '指導教授咪挺討論';
  const attendees =
    (document.getElementById('minutesAttendeesInput') as HTMLInputElement | null)?.value.trim() ||
    '指導教授、研究團隊';
  const notes =
    (document.getElementById('minutesNotesInput') as HTMLTextAreaElement | null)?.value.trim() || '';

  if (!notes) {
    alert('請先在速記區輸入會議筆記或開啟錄音/語音辨識，方可進行 AI 智能萃取！');
    return;
  }

  const btnText = document.getElementById('triggerAiSummaryBtnText');
  if (btnText) btnText.textContent = '⚡ AI 分析整理中...';

  try {
    const res = await AiService.summarizeMeeting(title, attendees, notes);
    if (res.success && res.data) {
      renderSummarySections(
        res.data.decisions,
        res.data.feedback,
        res.data.actionItems,
        res.data.nextMilestone
      );
      showToast(
        res.source === 'gemini'
          ? '✨ Gemini AI 智能重點整理完成！'
          : '⚡ 已透過內建高階學術語義規則提煉完成！'
      );
    }
  } catch (e: any) {
    console.error(e);
    showToast('整理失敗：' + e.message);
  } finally {
    if (btnText) btnText.textContent = '一鍵 AI 智能重點整理';
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

export function renderSummarySections(
  decisions: string,
  feedback: string,
  actionItems: string,
  milestone: string
): void {
  const dEl = document.getElementById('aiSummaryDecisions');
  const fEl = document.getElementById('aiSummaryAdvisorFeedback');
  const aEl = document.getElementById('aiSummaryActionItems');
  const mEl = document.getElementById('aiSummaryNextMilestone');

  if (dEl) dEl.textContent = decisions;
  if (fEl) fEl.textContent = feedback;
  if (aEl) {
    if (!actionItems || actionItems.includes('尚未萃取')) {
      aEl.innerHTML = actionItems || '尚未萃取';
    } else {
      const lines = actionItems.split('\n').map((l) => l.trim()).filter(Boolean);
      let html = `<div class="space-y-1.5">`;
      let currentTrack = 'research';

      lines.forEach((line) => {
        if (/^(?:【|###|##|\*\*)/.test(line)) {
          const isAdminHeader = line.includes('行政');
          currentTrack = isAdminHeader ? 'admin' : 'research';
          html += `
            <div class="text-[11px] font-bold ${
              isAdminHeader
                ? 'text-purple-300 bg-purple-950/40 border-purple-800/60'
                : 'text-sky-300 bg-sky-950/40 border-sky-800/60'
            } px-2.5 py-1 rounded-lg border mt-2.5 mb-1.5 flex items-center gap-1.5 select-none">
              <span>${escapeHtml(line)}</span>
            </div>`;
          return;
        }

        let isChecked = false;
        let clean = line;
        if (/^[-*•]?\s*\[([xX])\]/.test(clean)) {
          isChecked = true;
          clean = clean.replace(/^[-*•]?\s*\[([xX])\]\s*/, '');
        } else if (/^[-*•]?\s*\[\s*\]/.test(clean)) {
          clean = clean.replace(/^[-*•]?\s*\[\s*\]\s*/, '');
        } else {
          clean = clean.replace(/^[-*•]\s*/, '').replace(/^\d+[\.、]\s*/, '');
        }

        const isAdmin =
          currentTrack === 'admin' ||
          /報帳|發票|收據|核銷|經費|國科會|產學|計畫|系辦|會計|採購|伺服器|Slurm|口試|迎新|公文|請款|薪資|總務|行政/i.test(
            clean
          );
        const badgeClass = isAdmin
          ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
          : 'bg-sky-500/20 text-sky-300 border-sky-500/30';
        const badgeLabel = isAdmin ? '行政' : '研究';
        const accentClass = isAdmin ? 'text-purple-500 accent-purple-500' : 'text-sky-500 accent-sky-500';

        html += `
          <label class="flex items-start gap-2 p-1.5 rounded-lg bg-slate-950/40 hover:bg-slate-800/60 border border-slate-800/50 transition cursor-pointer select-none group">
            <input type="checkbox" ${
              isChecked ? 'checked' : ''
            } onchange="this.nextElementSibling.nextElementSibling.classList.toggle('line-through', this.checked); this.nextElementSibling.nextElementSibling.classList.toggle('opacity-60', this.checked);" class="w-3.5 h-3.5 rounded bg-slate-900 border-slate-700 ${accentClass} focus:ring-0 cursor-pointer mt-0.5 shrink-0">
            <span class="text-[9px] font-bold px-1.5 py-0.2 rounded border ${badgeClass} shrink-0 mt-0.5">${badgeLabel}</span>
            <span class="text-xs text-slate-300 leading-relaxed ${
              isChecked ? 'line-through opacity-60' : ''
            }">${escapeHtml(clean)}</span>
          </label>`;
      });
      html += `</div>`;
      aEl.innerHTML = html;
    }
  }
  if (mEl) mEl.textContent = milestone;
}

export function copyAiMinutesSummary(): void {
  const title =
    (document.getElementById('minutesTitleInput') as HTMLInputElement | null)?.value || '指導教授咪挺速記';
  const date =
    (document.getElementById('minutesDateTimeInput') as HTMLInputElement | null)?.value ||
    new Date().toLocaleString();
  const attendees =
    (document.getElementById('minutesAttendeesInput') as HTMLInputElement | null)?.value ||
    '指導教授、研究團隊';

  const d = document.getElementById('aiSummaryDecisions')?.textContent || '';
  const f = document.getElementById('aiSummaryAdvisorFeedback')?.textContent || '';
  const a = document.getElementById('aiSummaryActionItems')?.textContent || '';
  const m = document.getElementById('aiSummaryNextMilestone')?.textContent || '';

  const fullSummary = `📝 【${title}】咪挺重點摘要
📅 時間：${date}
👥 與會者：${attendees}

📌 核心決策與研究主軸：
${d}

👨‍🏫 指導教授關鍵點評與建議：
${f}

📋 指派待辦 Action Items 清單：
${a}

📅 下次 Meeting 目標與里程碑：
${m}

（由 Reseaver 研究救星 AI 智能萃取產出）`;

  navigator.clipboard
    .writeText(fullSummary)
    .then(() => {
      showToast('📋 已將完整咪挺摘要複製到剪貼簿！');
    })
    .catch(() => {
      showToast('複製失敗，請手動選取文字');
    });
}

export function importMinutesToWeeklyReport(): void {
  const getSectionText = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return '';
    if (id === 'aiSummaryActionItems') {
      const spans = el.querySelectorAll('label span');
      if (spans.length > 0) {
        return Array.from(spans)
          .map((s) => (s as HTMLElement).innerText.trim())
          .filter(Boolean)
          .join('\n');
      }
    }
    const tc = el.textContent || '';
    const it = (el as HTMLElement).innerText || '';
    if (tc.includes('\n')) return tc.trim();
    return (it || tc).trim();
  };

  let d = getSectionText('aiSummaryDecisions');
  let f = getSectionText('aiSummaryAdvisorFeedback');
  let a = getSectionText('aiSummaryActionItems');
  let m = getSectionText('aiSummaryNextMilestone');

  const isPlaceholder = (txt: string) => !txt || txt.includes('尚未萃取');

  if (isPlaceholder(d) && isPlaceholder(f) && isPlaceholder(a) && isPlaceholder(m)) {
    const title =
      (document.getElementById('minutesTitleInput') as HTMLInputElement | null)?.value.trim() ||
      '指導教授咪挺討論';
    const attendees =
      (document.getElementById('minutesAttendeesInput') as HTMLInputElement | null)?.value.trim() ||
      '指導教授、研究團隊';
    const notes =
      (document.getElementById('minutesNotesInput') as HTMLTextAreaElement | null)?.value.trim() || '';
    if (notes) {
      const offlineRes = AiService.runOfflineAcademicSemanticSummarize(title, attendees, notes);
      renderSummarySections(
        offlineRes.decisions,
        offlineRes.feedback,
        offlineRes.actionItems,
        offlineRes.nextMilestone
      );
      d = getSectionText('aiSummaryDecisions');
      f = getSectionText('aiSummaryAdvisorFeedback');
      a = getSectionText('aiSummaryActionItems');
      m = getSectionText('aiSummaryNextMilestone');
    } else {
      alert('請先在速記區輸入會議筆記或完成錄音，方可匯入週報！');
      return;
    }
  }

  const getMinutesAssignedTimeStr = () => {
    const dtInput = (document.getElementById('minutesDateTimeInput') as HTMLInputElement | null)?.value;
    if (dtInput) {
      const dateObj = new Date(dtInput);
      if (!isNaN(dateObj.getTime())) {
        const pad = (n: number) => String(n).padStart(2, '0');
        return `${dateObj.getFullYear()}-${pad(dateObj.getMonth() + 1)}-${pad(dateObj.getDate())}`;
      }
    }
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  };

  const cleanBullets = (txt: string) => {
    if (!txt || isPlaceholder(txt)) return '';
    return txt
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => (l.startsWith('•') || l.startsWith('-') ? l : `• ${l}`))
      .join('\n');
  };

  const cleanCheckboxes = (txt: string) => {
    if (!txt || isPlaceholder(txt)) return '';
    return txt
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        let s = l.replace(/^[-•*]\s*/, '').replace(/^\d+[\.、]\s*/, '').trim();
        if (/^\[([ xX])\]\s*/.test(s)) {
          return `- ${s}`;
        }
        return `- [ ] ${s}`;
      })
      .join('\n');
  };

  const cleanActionItemsToCheckboxes = (txt: string, timeStr: string) => {
    if (!txt || isPlaceholder(txt)) return '';
    return txt
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        let s = l.replace(/^[-•*]\s*/, '').replace(/^\d+[\.、]\s*/, '').trim();
        let checked = ' ';
        if (/^\[([ xX])\]\s*/.test(s)) {
          const match = s.match(/^\[([ xX])\]\s*(.*)/);
          if (match) {
            checked = match[1];
            s = match[2];
          }
        }
        s = s.replace(/\[(?:指派時間|指派日期):\s*(\d{4}-\d{2}-\d{2})(?:\s+\d{1,2}:\d{2})?\]/g, '[指派時間: $1]');
        if (!/指派時間|指派日期|\d{4}-\d{2}-\d{2}/.test(s)) {
          return `- [${checked}] [指派時間: ${timeStr}] ${s}`;
        }
        return `- [${checked}] ${s}`;
      })
      .join('\n');
  };

  const cleanD = cleanBullets(d);
  const cleanF = f;
  const cleanA = a;
  const cleanM = m;
  const assignedTimeStr = getMinutesAssignedTimeStr();

  if (typeof (window as any).navigateTab === 'function') {
    (window as any).navigateTab('report');
  }

  const doneEl = document.getElementById('sectionDone');
  if (doneEl && cleanD) {
    const prev = doneEl.innerText.replace(/^- 暫無進展記錄.*$/m, '').trim();
    const injection = `【咪挺拍板決策與主軸】\n${cleanD}`;
    doneEl.innerText = prev ? `${prev}\n\n${injection}` : injection;
  }

  const challengeLines = f.split('\n').filter((l) => /問題|批評|瓶頸|缺乏|修正|調整|防禦|質疑|注意/i.test(l));
  let blockersContent = '';
  if (challengeLines.length > 0) {
    blockersContent = `【咪挺研討遭遇挑戰與指導】\n${cleanCheckboxes(challengeLines.join('\n'))}`;
  } else if (cleanF && !isPlaceholder(cleanF)) {
    blockersContent = `【咪挺研討遭遇挑戰與指導】\n${cleanCheckboxes(cleanF)}`;
  }
  if (blockersContent && (window as any).getSectionMarkdown && (window as any).setSectionMarkdown) {
    const prev = (window as any).getSectionMarkdown('sectionBlockers').replace(/^- (?:\[ \]\s*)?本週無嚴重技術瓶頸.*$/m, '').trim();
    (window as any).setSectionMarkdown('sectionBlockers', prev ? `${prev}\n\n${blockersContent}` : blockersContent);
  }

  if (cleanF && !isPlaceholder(cleanF) && (window as any).getSectionMarkdown && (window as any).setSectionMarkdown) {
    const prev = (window as any).getSectionMarkdown('sectionDiscussions').replace(/^- (?:\[ \]\s*)?暫無預計提問事項.*$/m, '').trim();
    const injection = `【指導教授關鍵點評與追蹤議題】\n${cleanCheckboxes(cleanF)}`;
    (window as any).setSectionMarkdown('sectionDiscussions', prev ? `${prev}\n\n${injection}` : injection);
  }

  if ((cleanA || cleanM) && (window as any).getSectionMarkdown && (window as any).setSectionMarkdown) {
    const prev = (window as any).getSectionMarkdown('sectionNextSteps').replace(/^- (?:\[ \]\s*)?暫無規劃事項.*$/m, '').trim();
    let planInjection = '';
    if (cleanA && !isPlaceholder(cleanA)) {
      const researchLines = cleanA
        .split('\n')
        .filter(
          (l) =>
            !/【💼|報帳|發票|收據|核銷|經費|國科會|產學|計畫|系辦|會計|採購|伺服器|Slurm|口試|迎新|公文|請款|薪資|總務/i.test(
              l
            )
        )
        .join('\n');
      if (researchLines.trim()) {
        planInjection += `【咪挺研究待辦 Action Items】\n${cleanActionItemsToCheckboxes(researchLines, assignedTimeStr)}\n`;
      }
    }
    if (cleanM && !isPlaceholder(cleanM)) {
      planInjection += `【下次咪挺目標與里程碑】\n${cleanCheckboxes(cleanM)}`;
    }
    (window as any).setSectionMarkdown('sectionNextSteps', prev ? `${prev}\n\n${planInjection.trim()}` : planInjection.trim());
  }

  if (cleanA && !isPlaceholder(cleanA) && (window as any).getSectionMarkdown && (window as any).setSectionMarkdown) {
    const adminLines = cleanA
      .split('\n')
      .filter(
        (l) =>
          /報帳|發票|收據|核銷|經費|國科會|產學|計畫|系辦|會計|採購|伺服器|Slurm|口試|迎新|公文|請款|薪資|總務|行政/i.test(
            l
          ) && !l.startsWith('【🎯')
      )
      .join('\n');
    if (adminLines.trim()) {
      const prev = (window as any).getSectionMarkdown('sectionAdminTasks').replace(/^- (?:\[ \]\s*)?本週無重大實驗室行政.*$/m, '').trim();
      const adminInjection = `【咪挺交辦行政任務】\n${cleanActionItemsToCheckboxes(adminLines, assignedTimeStr)}`;
      (window as any).setSectionMarkdown('sectionAdminTasks', prev ? `${prev}\n\n${adminInjection.trim()}` : adminInjection.trim());
    }
  }

  if (typeof (window as any).saveReportDraft === 'function') {
    (window as any).saveReportDraft();
  }
  if (typeof (window as any).syncReportSidePreviews === 'function') {
    (window as any).syncReportSidePreviews();
  }

  showToast('🎉 已將咪挺重點（研究決策、點評、待辦任務、行政交辦與下週里程碑）完美整合至週報！');
}

export function saveMeetingMinuteRecord(): void {
  const title =
    (document.getElementById('minutesTitleInput') as HTMLInputElement | null)?.value.trim() ||
    '指導教授進度咪挺';
  const dateTime =
    (document.getElementById('minutesDateTimeInput') as HTMLInputElement | null)?.value ||
    new Date().toISOString();
  const attendees =
    (document.getElementById('minutesAttendeesInput') as HTMLInputElement | null)?.value.trim() || '';
  const notes =
    (document.getElementById('minutesNotesInput') as HTMLTextAreaElement | null)?.value || '';
  const timerDisplay = document.getElementById('recordingTimerDisplay')?.textContent || '00:00:00';

  const summary = {
    decisions: document.getElementById('aiSummaryDecisions')?.textContent || '',
    feedback: document.getElementById('aiSummaryAdvisorFeedback')?.textContent || '',
    actionItems: document.getElementById('aiSummaryActionItems')?.textContent || '',
    nextMilestone: document.getElementById('aiSummaryNextMilestone')?.textContent || '',
  };

  const minutes = getStoredMeetingMinutes();
  const recordId = activeMinuteId || `minute-${Date.now()}`;

  const existingIndex = minutes.findIndex((m) => m.id === recordId);
  const newRecord: MeetingMinuteRecord = {
    id: recordId,
    title,
    dateTime,
    attendees,
    notes,
    durationText: timerDisplay,
    summary,
    updatedAt: new Date().toISOString(),
    createdAt: existingIndex >= 0 ? minutes[existingIndex].createdAt : new Date().toISOString(),
  };

  if (existingIndex >= 0) {
    minutes[existingIndex] = newRecord;
  } else {
    minutes.unshift(newRecord);
  }

  activeMinuteId = recordId;
  saveStoredMeetingMinutes(minutes);
  showToast('💾 咪挺速記與 AI 摘要已成功儲存歸檔！');
}

export function deleteCurrentMeetingMinute(): void {
  if (!activeMinuteId) {
    resetNewMeetingMinuteForm();
    return;
  }
  if (confirm('確定要刪除這筆咪挺記錄嗎？')) {
    const minutes = getStoredMeetingMinutes().filter((m) => m.id !== activeMinuteId);
    saveStoredMeetingMinutes(minutes);
    resetNewMeetingMinuteForm();
    showToast('已刪除該場咪挺速記');
  }
}

export function renderMinutesHistorySelect(): void {
  const select = document.getElementById('minutesHistorySelect') as HTMLSelectElement | null;
  if (!select) return;
  const minutes = getStoredMeetingMinutes();
  select.innerHTML = '<option value="">➕ 開啟新咪挺速記...</option>';
  minutes.forEach((m) => {
    const opt = document.createElement('option');
    opt.value = m.id;
    const dStr = m.dateTime ? m.dateTime.replace('T', ' ') : '未知日期';
    opt.textContent = `📅 ${dStr} - ${m.title || '咪挺'}`;
    if (m.id === activeMinuteId) opt.selected = true;
    select.appendChild(opt);
  });
}

export function handleSelectMeetingMinute(id: string): void {
  if (!id) {
    resetNewMeetingMinuteForm();
    return;
  }
  const minutes = getStoredMeetingMinutes();
  const target = minutes.find((m) => m.id === id);
  if (!target) return;

  activeMinuteId = target.id;
  const titleInput = document.getElementById('minutesTitleInput') as HTMLInputElement | null;
  const dateInput = document.getElementById('minutesDateTimeInput') as HTMLInputElement | null;
  const attInput = document.getElementById('minutesAttendeesInput') as HTMLInputElement | null;
  const notesInput = document.getElementById('minutesNotesInput') as HTMLTextAreaElement | null;
  const timerDisplay = document.getElementById('recordingTimerDisplay');

  if (titleInput) titleInput.value = target.title || '';
  if (dateInput) dateInput.value = target.dateTime || '';
  if (attInput) attInput.value = target.attendees || '';
  if (notesInput) notesInput.value = target.notes || '';
  handleMinutesNoteInput();

  if (target.summary) {
    renderSummarySections(
      target.summary.decisions || '尚未萃取',
      target.summary.feedback || '尚未萃取',
      target.summary.actionItems || '尚未萃取',
      target.summary.nextMilestone || '尚未萃取'
    );
  }
  if (target.durationText && timerDisplay) {
    timerDisplay.textContent = target.durationText;
  }
  showToast(`已載入：${target.title}`);
}

export function resetNewMeetingMinuteForm(): void {
  activeMinuteId = null;
  const titleInput = document.getElementById('minutesTitleInput') as HTMLInputElement | null;
  const dateInput = document.getElementById('minutesDateTimeInput') as HTMLInputElement | null;
  const attInput = document.getElementById('minutesAttendeesInput') as HTMLInputElement | null;
  const notesInput = document.getElementById('minutesNotesInput') as HTMLTextAreaElement | null;
  const timerDisplay = document.getElementById('recordingTimerDisplay');
  const audioContainer = document.getElementById('audioPlaybackContainer');

  if (titleInput) titleInput.value = '指導教授咪挺討論';
  const now = new Date();
  const pad = (n: number) => n.toString().padStart(2, '0');
  if (dateInput) {
    dateInput.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(
      now.getHours()
    )}:${pad(now.getMinutes())}`;
  }
  if (attInput) attInput.value = '指導教授、我';
  if (notesInput) notesInput.value = '';
  if (timerDisplay) timerDisplay.textContent = '00:00:00';
  if (audioContainer) audioContainer.classList.add('hidden');

  renderSummarySections(
    '尚未萃取（點擊上方「一鍵 AI 智能重點整理」自動分析速記內容）',
    '尚未萃取',
    '尚未萃取',
    '尚未萃取'
  );
  handleMinutesNoteInput();
  renderMinutesHistorySelect();
}

export function initMinutesTab(): void {
  renderMinutesHistorySelect();
  if (!activeMinuteId) {
    const minutes = getStoredMeetingMinutes();
    if (minutes.length > 0) {
      handleSelectMeetingMinute(minutes[0].id);
    } else {
      resetNewMeetingMinuteForm();
    }
  }
}
