/**
 * Coach Simeon's Gemini Male Voice Engine
 * Uses server-side Gemini TTS (gemini-3.8-flash-lite-tts, male voice "Charon")
 * with bounded client-side Blob caching and automatic fallback to the browser's best male voice.
 */

const TTS_CACHE_LIMIT = 40;
const ttsBlobUrlCache = new Map<string, string>();
let activeAudioEl: HTMLAudioElement | null = null;
let activeAbortController: AbortController | null = null;
let playbackToken = 0;
let cachedFallbackMaleVoice: SpeechSynthesisVoice | null = null;

function rememberBlobUrl(cacheKey: string, url: string) {
  if (ttsBlobUrlCache.size >= TTS_CACHE_LIMIT) {
    const oldestKey = ttsBlobUrlCache.keys().next().value;
    if (oldestKey) {
      const oldestUrl = ttsBlobUrlCache.get(oldestKey);
      if (oldestUrl) {
        try { URL.revokeObjectURL(oldestUrl); } catch {}
      }
      ttsBlobUrlCache.delete(oldestKey);
    }
  }
  ttsBlobUrlCache.set(cacheKey, url);
}

function base64ToBlobUrl(base64: string, mimeType = 'audio/wav'): string {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

export function getNigerianMaleVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;

  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  if (cachedFallbackMaleVoice) return cachedFallbackMaleVoice;

  // 1. Direct Nigerian / African English male voices
  const exactRegional =
    voices.find((v) => {
      const lang = (v.lang || '').toLowerCase();
      const name = (v.name || '').toLowerCase();
      const isNg = lang.includes('en-ng') || lang.includes('en_ng') || name.includes('nigeria');
      const isMale = !name.includes('female') && !name.includes('zira') && !name.includes('samantha');
      return isNg && isMale;
    }) ||
    voices.find((v) => {
      const lang = (v.lang || '').toLowerCase();
      const name = (v.name || '').toLowerCase();
      const isAfrican = lang.includes('en-za') || lang.includes('en-gh') || lang.includes('en-ke') || name.includes('africa');
      return isAfrican && !name.includes('female');
    });

  if (exactRegional) {
    cachedFallbackMaleVoice = exactRegional;
    return exactRegional;
  }

  // 2. Deep resonant English male voice
  const maleKeywords = ['charon', 'fenrir', 'male', 'david', 'guy', 'george', 'daniel', 'oliver', 'aaron', 'arthur', 'ryan', 'james', 'brian', 'mark'];
  const deepMaleVoice = voices.find(
    (v) =>
      v.lang.toLowerCase().startsWith('en') &&
      maleKeywords.some((k) => v.name.toLowerCase().includes(k)) &&
      !v.name.toLowerCase().includes('female')
  );
  if (deepMaleVoice) {
    cachedFallbackMaleVoice = deepMaleVoice;
    return deepMaleVoice;
  }

  // 3. Any English voice
  const anyEnglish = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
  if (anyEnglish) {
    cachedFallbackMaleVoice = anyEnglish;
    return anyEnglish;
  }

  return voices[0] || null;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedFallbackMaleVoice = null;
    getNigerianMaleVoice();
  };
}

function speakFallbackBrowserVoice(
  speechText: string,
  options?: {
    onStart?: () => void;
    onEnd?: () => void;
    volumeMultiplier?: number;
  },
  token?: number
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return false;
  }
  if (token !== undefined && token !== playbackToken) return false;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(speechText);
    const voice = getNigerianMaleVoice();
    if (voice) utterance.voice = voice;
    utterance.pitch = 0.88;
    utterance.rate = 0.96;
    utterance.volume = Math.max(0, Math.min(1, options?.volumeMultiplier ?? 1));

    if (options?.onStart) utterance.onstart = options.onStart;
    if (options?.onEnd) {
      utterance.onend = options.onEnd;
      utterance.onerror = options.onEnd;
    }

    window.speechSynthesis.speak(utterance);
    return true;
  } catch (err) {
    console.warn('Browser voice fallback error:', err);
    options?.onEnd?.();
    return false;
  }
}

function playAudioUrl(
  url: string,
  token: number,
  options?: {
    onStart?: () => void;
    onEnd?: () => void;
    volumeMultiplier?: number;
  }
): Promise<boolean> {
  return new Promise((resolve) => {
    if (token !== playbackToken) {
      resolve(false);
      return;
    }

    const audio = new Audio(url);
    audio.volume = Math.max(0, Math.min(1, options?.volumeMultiplier ?? 1));
    audio.preload = 'auto';
    activeAudioEl = audio;

    let settled = false;
    const cleanup = (ok: boolean, triggerEnd: boolean) => {
      if (settled) return;
      settled = true;
      if (activeAudioEl === audio) activeAudioEl = null;
      audio.onended = null;
      audio.onerror = null;
      audio.onplay = null;
      if (triggerEnd && token === playbackToken) {
        options?.onEnd?.();
      }
      resolve(ok);
    };

    audio.onplay = () => {
      if (token === playbackToken) options?.onStart?.();
    };
    audio.onended = () => cleanup(true, true);
    audio.onerror = () => cleanup(false, false);

    audio.play().catch(() => cleanup(false, false));
  });
}

/**
 * Stops any active Gemini TTS playback, pending fetch, and browser speech synthesis.
 */
export function stopNigerianSpeech() {
  playbackToken++;
  if (activeAbortController) {
    try { activeAbortController.abort(); } catch {}
    activeAbortController = null;
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {}
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch {}
  }
}

/**
 * Speaks text using Coach Simeon's Gemini male voice ("Charon"),
 * falling back seamlessly to the browser's male voice if offline or unavailable.
 */
export function speakWithNigerianVoice(
  text: string,
  options?: {
    onStart?: () => void;
    onEnd?: () => void;
    addNaijaInflection?: boolean;
    volumeMultiplier?: number;
    voice?: 'Charon' | 'Fenrir' | 'Puck';
    style?: string;
  }
): boolean {
  if (typeof window === 'undefined') return false;
  const cleaned = (text || '').trim();
  if (!cleaned) return false;

  // Cancel any prior audio so voices never overlap
  stopNigerianSpeech();
  const currentToken = playbackToken;

  let speechText = cleaned;
  if (options?.addNaijaInflection && !speechText.toLowerCase().includes('oya')) {
    speechText = `Oya, ${speechText}`;
  }
  // Keep request within TTS API size limit
  const requestText = speechText.length > 680 ? `${speechText.slice(0, 677)}...` : speechText;
  const voice = options?.voice || 'Charon';
  const style = options?.style || 'Confident, warm, motivating athletic male fitness coach speaking clearly and naturally';
  const cacheKey = `${voice}|${style}|${requestText}`;

  const cachedUrl = ttsBlobUrlCache.get(cacheKey);
  if (cachedUrl) {
    void playAudioUrl(cachedUrl, currentToken, options).then((played) => {
      if (!played && currentToken === playbackToken) {
        speakFallbackBrowserVoice(requestText, options, currentToken);
      }
    });
    return true;
  }

  const controller = new AbortController();
  activeAbortController = controller;
  const timeoutId = window.setTimeout(() => controller.abort(), 9000);

  void fetch('/api/ai/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: requestText,
      voice,
      style,
    }),
    signal: controller.signal,
  })
    .then(async (res) => {
      window.clearTimeout(timeoutId);
      if (activeAbortController === controller) activeAbortController = null;
      if (!res.ok) {
        throw new Error(`TTS HTTP ${res.status}`);
      }
      const data = await res.json();
      if (!data?.audioBase64) {
        throw new Error('TTS returned empty audio');
      }
      const blobUrl = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
      rememberBlobUrl(cacheKey, blobUrl);

      if (currentToken !== playbackToken) return;
      const played = await playAudioUrl(blobUrl, currentToken, options);
      if (!played && currentToken === playbackToken) {
        speakFallbackBrowserVoice(requestText, options, currentToken);
      }
    })
    .catch(() => {
      window.clearTimeout(timeoutId);
      if (activeAbortController === controller) activeAbortController = null;
      if (currentToken === playbackToken) {
        speakFallbackBrowserVoice(requestText, options, currentToken);
      }
    });

  return true;
}

