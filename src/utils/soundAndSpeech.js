// Zero-KB Cartoon Sound Effects + Dual-Layer Speech & Mic Engine

let audioCtx = null;

function getCtx() {
  if (!audioCtx && typeof window !== 'undefined') {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playGameSound(type = 'pop', enabled = true) {
  if (!enabled) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const playTone = (freq, start, dur, wave = 'sine', vol = 0.12) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(vol, now + start);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur);
    };

    if (type === 'pop') {
      playTone(540, 0, 0.08, 'triangle', 0.1);
    } else if (type === 'win') {
      playTone(523, 0, 0.12, 'triangle', 0.14);
      playTone(659, 0.1, 0.12, 'triangle', 0.14);
      playTone(784, 0.2, 0.22, 'triangle', 0.16);
    } else if (type === 'star') {
      playTone(660, 0, 0.1, 'sine', 0.12);
      playTone(880, 0.08, 0.2, 'sine', 0.14);
    } else if (type === 'oops') {
      playTone(260, 0, 0.15, 'sawtooth', 0.07);
      playTone(200, 0.13, 0.18, 'sawtooth', 0.07);
    }
  } catch {
    // Ignore audio errors
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function getUrduFriendlyVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  return voices.filter((v) => {
    const l = (v.lang || '').toLowerCase();
    return l.startsWith('ur') || l.startsWith('hi') || l === 'en-in' || l === 'en-gb' || l === 'en-us';
  });
}

/**
 * Dual-Layer Speech:
 * 1) For 'ur': Checks preferred voice OR real Urdu (ur-PK/ur-IN).
 *    If real Urdu isn't installed on this browser, speaks Roman Urdu using Desi accent (en-IN / hi-IN) first!
 * 2) For 'en': Slow & clear English (0.85x).
 */
export function speakText(text, lang = 'en', fallbackText = '', preferredUrduVoice = '') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return { ok: false, reason: 'not-supported' };
  }

  window.speechSynthesis.cancel();
  const voices = window.speechSynthesis.getVoices() || [];

  if (lang === 'ur') {
    const urVoice =
      (preferredUrduVoice &&
        voices.find((v) => v.name === preferredUrduVoice && v.lang.toLowerCase().startsWith('ur'))) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('ur'));

    if (urVoice && text && text.trim()) {
      const utter = new SpeechSynthesisUtterance(text);
      utter.voice = urVoice;
      utter.lang = urVoice.lang;
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
      return { ok: true, mode: 'urdu-voice', voiceName: urVoice.name };
    }

    // Alternate: Speak Roman Urdu using selected voice or Desi accent (en-IN / hi-IN)
    const romanToSpeak = (fallbackText || text || '').trim();
    if (romanToSpeak) {
      const altVoice =
        (preferredUrduVoice && voices.find((v) => v.name === preferredUrduVoice)) ||
        voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ||
        voices.find((v) => v.lang.toLowerCase() === 'en-gb') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en'));

      const utter = new SpeechSynthesisUtterance(romanToSpeak);
      if (altVoice) utter.voice = altVoice;
      utter.lang = altVoice?.lang || 'en-IN';
      utter.rate = 0.85;
      window.speechSynthesis.speak(utter);
      return { ok: true, mode: 'roman-alternate', voiceName: altVoice?.name || 'Default' };
    }

    return { ok: false, noUrduVoice: true };
  }

  if (!text || !text.trim()) return { ok: false, reason: 'empty' };
  const enVoice =
    voices.find((v) => v.lang === 'en-GB') ||
    voices.find((v) => v.lang.startsWith('en'));
  const utter = new SpeechSynthesisUtterance(text);
  if (enVoice) utter.voice = enVoice;
  utter.lang = enVoice?.lang || 'en-US';
  utter.rate = 0.85;
  utter.pitch = 1.03;
  window.speechSynthesis.speak(utter);
  return { ok: true, mode: 'english-voice' };
}

export function startVoiceSearch({ lang = 'en-PK', onResult, onError, onEnd }) {
  const SR =
    typeof window !== 'undefined' &&
    (window.SpeechRecognition || window.webkitSpeechRecognition);

  if (!SR) {
    onError?.('Is browser mein Voice Mic support nahi hai—neeche type karke poochein!');
    return null;
  }

  try {
    const rec = new SR();
    rec.lang = lang;
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = (e) => {
      const transcript = e.results?.[0]?.[0]?.transcript || '';
      if (transcript) onResult?.(transcript);
    };
    rec.onerror = (e) => {
      onError?.(
        e.error === 'not-allowed'
          ? 'Mic ki ijazat (Allow) dein ya likh kar poochein!'
          : 'Awaz saaf nahi suni gayi—dobara bolein ya likh kar poochein!'
      );
    };
    rec.onend = () => onEnd?.();
    rec.start();
    return rec;
  } catch {
    onError?.('Voice Mic shuru nahi ho saka—likh kar poochein!');
    return null;
  }
}