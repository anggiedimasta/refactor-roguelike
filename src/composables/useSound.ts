import { ref } from 'vue';

const MUTE_KEY = 'refactor-roguelike:mute';

export function useSound() {
  const muted = ref(loadMute());
  let ctx: AudioContext | null = null;

  function loadMute(): boolean {
    try {
      return localStorage.getItem(MUTE_KEY) === '1';
    } catch {
      return false;
    }
  }

  function setMuted(value: boolean) {
    muted.value = value;
    try {
      localStorage.setItem(MUTE_KEY, value ? '1' : '0');
    } catch {
      // ignore
    }
  }

  function ensureCtx() {
    if (!ctx) {
      const Ctor =
        window.AudioContext ||
        (window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (Ctor) ctx = new Ctor();
    }
    return ctx;
  }

  function tone(freq: number, duration: number, type: OscillatorType = 'sine', gain = 0.1) {
    if (muted.value) return;
    const c = ensureCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.value = gain;
    osc.connect(g);
    g.connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + duration);
  }

  function correct() {
    tone(660, 0.12);
    setTimeout(() => tone(880, 0.12), 120);
  }

  function wrong() {
    tone(220, 0.2, 'sawtooth', 0.12);
  }

  function gameOver() {
    tone(440, 0.15);
    setTimeout(() => tone(330, 0.15), 150);
    setTimeout(() => tone(220, 0.25), 300);
  }

  return { muted, setMuted, correct, wrong, gameOver };
}
