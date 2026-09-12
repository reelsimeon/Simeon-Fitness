/**
 * Coach Simeon's Nigerian Male Voice Engine
 * Uses Web Speech API with tailored en-NG voice selection and authentic Nigerian motivational cadence.
 */

let cachedNigerianVoice: SpeechSynthesisVoice | null = null;

export function getNigerianMaleVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;

  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  if (cachedNigerianVoice) return cachedNigerianVoice;

  // 1. Direct Nigerian English voice (Google en-NG, Microsoft en-NG, Android en-NG)
  const exactNigerian = voices.find(v => 
    v.lang.toLowerCase() === 'en-ng' || 
    v.lang.toLowerCase().includes('en-ng') || 
    v.name.toLowerCase().includes('nigeria')
  );
  if (exactNigerian) {
    cachedNigerianVoice = exactNigerian;
    return exactNigerian;
  }

  // 2. West/South African English voices
  const africanEnglish = voices.find(v => 
    v.lang.toLowerCase().includes('en-za') || 
    v.lang.toLowerCase().includes('en-gh') ||
    v.name.toLowerCase().includes('south africa')
  );
  if (africanEnglish) {
    cachedNigerianVoice = africanEnglish;
    return africanEnglish;
  }

  // 3. Deep resonant Commonwealth/British or American male voice
  const maleKeywords = ['male', 'david', 'guy', 'george', 'daniel', 'oliver', 'aaron', 'arthur', 'ryan', 'james'];
  const deepMaleVoice = voices.find(v => 
    v.lang.startsWith('en') && maleKeywords.some(k => v.name.toLowerCase().includes(k))
  );
  if (deepMaleVoice) {
    cachedNigerianVoice = deepMaleVoice;
    return deepMaleVoice;
  }

  // 4. Any English voice
  const anyEnglish = voices.find(v => v.lang.startsWith('en'));
  if (anyEnglish) {
    cachedNigerianVoice = anyEnglish;
    return anyEnglish;
  }

  return voices[0] || null;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedNigerianVoice = null;
    getNigerianMaleVoice();
  };
}

/**
 * Speaks text using Coach Simeon's Nigerian male voice
 */
export function speakWithNigerianVoice(
  text: string, 
  options?: { 
    onStart?: () => void; 
    onEnd?: () => void;
    addNaijaInflection?: boolean;
    volumeMultiplier?: number;
  }
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;

  try {
    window.speechSynthesis.cancel();

    // Optionally infuse natural Nigerian workout cues if not already present
    let speechText = text;
    if (options?.addNaijaInflection && !speechText.toLowerCase().includes('oya')) {
      const prefixes = ["Oya, ", "Listen well: ", "No dulling, ", "Simeon Squad: "];
      const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
      speechText = `${randomPrefix}${speechText}`;
    }

    const utterance = new SpeechSynthesisUtterance(speechText);
    
    // Select the best Nigerian / deep masculine voice
    const voice = getNigerianMaleVoice();
    if (voice) {
      utterance.voice = voice;
    }

    // Authentic Nigerian male baritone acoustics
    utterance.pitch = 0.86; // Deep, commanding Nigerian coach resonance
    utterance.rate = 0.96;  // Rhythmic, articulate cadence
    utterance.volume = Math.min(1.0, (options?.volumeMultiplier ?? 1.0));

    if (options?.onStart) utterance.onstart = options.onStart;
    if (options?.onEnd) {
      utterance.onend = options.onEnd;
      utterance.onerror = options.onEnd;
    }

    window.speechSynthesis.speak(utterance);
    return true;
  } catch (err) {
    console.warn('Speech error:', err);
    return false;
  }
}

export function stopNigerianSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
