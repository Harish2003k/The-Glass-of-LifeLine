// Web Audio Hydrophone Engine (Safe Lazy Initialization)
let audioCtx = null;
let gainNode = null;
let oscNode = null;
let isAudioActive = false;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function toggleHydrophoneAudio(enabled) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;

    if (enabled) {
      if (!gainNode) {
        gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
        gainNode.connect(ctx.destination);
      }
      if (!oscNode) {
        oscNode = ctx.createOscillator();
        oscNode.type = 'sine';
        oscNode.frequency.setValueAtTime(120, ctx.currentTime);
        oscNode.connect(gainNode);
        oscNode.start();
      }
      isAudioActive = true;
      return true;
    } else {
      if (gainNode) {
        gainNode.gain.setValueAtTime(0, ctx.currentTime);
      }
      isAudioActive = false;
      return false;
    }
  } catch (err) {
    console.warn("Audio toggle prevented by browser policy:", err);
    return false;
  }
}

export function updateHydrophoneFrequency(depthMeters = 0) {
  try {
    if (!isAudioActive || !oscNode || !audioCtx) return;
    const clampedDepth = Math.max(0, Math.min(8000, Number(depthMeters) || 0));
    // Pitch shifts down into abyssal rumble as depth increases (140Hz -> 38Hz)
    const targetFreq = 140 - (clampedDepth / 8000) * 102;
    oscNode.frequency.setTargetAtTime(targetFreq, audioCtx.currentTime, 0.1);
  } catch (e) {
    // Silent defensive catch
  }
}

export function isAudioEnabled() {
  return isAudioActive;
}
