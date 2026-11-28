let wakeLockSentinel: any = null;
let audioContext: AudioContext | null = null;
let analyserNode: AnalyserNode | null = null;
let visualizerAnimationId: number | null = null;

// 初始化無聲音軌保活機制 (Silent Audio Keep-Alive)
export function ensureSilentKeepAliveAudio(): void {
  const audio = document.getElementById('silentKeepAliveAudio') as HTMLAudioElement | null;
  if (!audio) return;
  if (!audio.src) {
    audio.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAP8A';
  }
  audio.play().catch(() => {});
}

export function stopSilentKeepAliveAudio(): void {
  const audio = document.getElementById('silentKeepAliveAudio') as HTMLAudioElement | null;
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
}

// 螢幕防休眠鎖 (Screen Wake Lock API)
export async function acquireRecordingWakeLock(onReleaseCallback?: () => void): Promise<void> {
  try {
    if ('wakeLock' in navigator) {
      wakeLockSentinel = await (navigator as any).wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => {
        if (onReleaseCallback) onReleaseCallback();
      });
    }
  } catch (e) {
    console.log('WakeLock not supported or denied', e);
  }
}

export function releaseRecordingWakeLock(): void {
  if (wakeLockSentinel) {
    try {
      wakeLockSentinel.release();
    } catch {}
    wakeLockSentinel = null;
  }
}

// 系統多媒體控制中心 (Media Session API)
export function setupMediaSessionRecording(
  title: string,
  callbacks?: {
    onPause?: () => void;
    onResume?: () => void;
    onStop?: () => void;
  }
): void {
  if ('mediaSession' in navigator) {
    try {
      (navigator as any).mediaSession.metadata = new (window as any).MediaMetadata({
        title: title ? `${title} (咪挺錄音中)` : '咪挺錄音中',
        artist: 'Reseaver 研究救星',
        album: '背景持續錄音保護中',
      });
      (navigator as any).mediaSession.playbackState = 'playing';
      if (callbacks?.onPause) {
        (navigator as any).mediaSession.setActionHandler('pause', callbacks.onPause);
      }
      if (callbacks?.onResume) {
        (navigator as any).mediaSession.setActionHandler('play', callbacks.onResume);
      }
      if (callbacks?.onStop) {
        (navigator as any).mediaSession.setActionHandler('stop', callbacks.onStop);
      }
    } catch (e) {}
  }
}

export function setMediaSessionState(state: 'playing' | 'paused' | 'none'): void {
  if ('mediaSession' in navigator) {
    try {
      (navigator as any).mediaSession.playbackState = state;
    } catch (e) {}
  }
}

// 音量動態波形動畫
export function startAudioWaveVisualizer(stream: MediaStream): void {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    audioContext = new AudioCtx();
    const source = audioContext.createMediaStreamSource(stream);
    analyserNode = audioContext.createAnalyser();
    analyserNode.fftSize = 32;
    source.connect(analyserNode);

    const bars = document.querySelectorAll('.wave-bar') as NodeListOf<HTMLElement>;
    const dataArray = new Uint8Array(analyserNode.frequencyBinCount);

    function updateVisualizer() {
      if (!analyserNode) return;
      analyserNode.getByteFrequencyData(dataArray);
      bars.forEach((bar, idx) => {
        const val = dataArray[idx % dataArray.length] || 0;
        const h = Math.max(4, Math.min(24, Math.floor((val / 255) * 24)));
        bar.style.height = `${h}px`;
        bar.className =
          val > 25
            ? 'w-1 bg-rose-500 rounded-full transition-all duration-75 wave-bar'
            : 'w-1 bg-slate-700 rounded-full transition-all duration-75 wave-bar';
      });
      visualizerAnimationId = requestAnimationFrame(updateVisualizer);
    }
    updateVisualizer();
  } catch (e) {
    console.warn('Audio Visualizer not started', e);
  }
}

export function stopAudioWaveVisualizer(): void {
  if (visualizerAnimationId) {
    cancelAnimationFrame(visualizerAnimationId);
    visualizerAnimationId = null;
  }
  if (audioContext && audioContext.state !== 'closed') {
    try {
      audioContext.close();
    } catch {}
    audioContext = null;
  }
  document.querySelectorAll('.wave-bar').forEach((b) => {
    (b as HTMLElement).style.height = '6px';
    b.className = 'w-1 bg-slate-700 rounded-full transition-all duration-75 wave-bar';
  });
}
