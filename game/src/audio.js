// Sounds: tiny WebAudio chimes, synthesized live — no audio files, no network.
// A soft click, a metallic unlock, a match strike, and a warm win arpeggio.
let audioContext = null;
let muted = false;

export function isMuted() {
  return muted;
}

export function toggleMuted() {
  muted = !muted;
  return muted;
}

function context() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext = new AudioContextClass();
  }
  if (audioContext.state === 'suspended') void audioContext.resume();
  return audioContext;
}

function tone(frequency, startAt, duration, type, volume) {
  const ctx = context();
  if (!ctx || muted) return;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, ctx.currentTime + startAt);
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startAt + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(ctx.currentTime + startAt);
  oscillator.stop(ctx.currentTime + startAt + duration + 0.05);
}

export function playClick() {
  tone(620, 0, 0.08, 'sine', 0.12);
}

export function playSelect() {
  tone(520, 0, 0.07, 'triangle', 0.12);
  tone(780, 0.06, 0.09, 'triangle', 0.1);
}

export function playUnlock() {
  tone(220, 0, 0.12, 'square', 0.08);
  tone(330, 0.1, 0.14, 'square', 0.08);
  tone(494, 0.22, 0.22, 'triangle', 0.12);
}

export function playPour() {
  tone(300, 0, 0.3, 'sine', 0.07);
  tone(240, 0.15, 0.3, 'sine', 0.06);
}

export function playStrike() {
  const ctx = context();
  if (!ctx || muted) return;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.15, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const gain = ctx.createGain();
  gain.gain.value = 0.15;
  source.connect(gain).connect(ctx.destination);
  source.start();
  tone(880, 0.1, 0.4, 'sine', 0.1);
}

export function playWin() {
  [523, 659, 784, 1047].forEach((frequency, index) => {
    tone(frequency, index * 0.16, 0.5, 'triangle', 0.14);
  });
}
