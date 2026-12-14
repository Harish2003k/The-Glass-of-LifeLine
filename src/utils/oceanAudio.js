// Web Audio API Procedural Hydrophone & Sonification Engine
class OceanSonificationEngine {
  constructor() {
    this.ctx = null;
    this.ambientGain = null;
    this.oscillator = null;
    this.filter = null;
    this.isPlaying = false;
  }

  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContext();

    // Ocean depth resonance oscillator (sub-bass)
    this.oscillator = this.ctx.createOscillator();
    this.oscillator.type = 'sine';
    this.oscillator.frequency.setValueAtTime(120, this.ctx.currentTime);

    // Lowpass filter for underwater muffling
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(300, this.ctx.currentTime);

    // Master volume gain
    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.setValueAtTime(0.04, this.ctx.currentTime);

    this.oscillator.connect(this.filter);
    this.filter.connect(this.ambientGain);
    this.ambientGain.connect(this.ctx.destination);

    this.oscillator.start();
    this.isPlaying = true;
  }

  updateDepth(depthMeters) {
    if (!this.ctx || !this.isPlaying) return;
    // As depth goes 0m -> 8000m:
    // Frequency drops from 150Hz -> 38Hz (sub-bass hum)
    // Filter cuts down from 600Hz -> 80Hz (muffled pressure)
    const factor = Math.min(1, Math.max(0, depthMeters / 8000));
    const targetFreq = 150 - factor * 112;
    const targetFilter = 600 - factor * 520;

    this.oscillator.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.2);
    this.filter.frequency.setTargetAtTime(targetFilter, this.ctx.currentTime, 0.2);
  }

  playSonarPing() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(950, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(450, this.ctx.currentTime + 0.6);

    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.8);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.85);
  }

  playLaserChirp() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(2400, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(180, this.ctx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.16);
  }

  toggle(enable) {
    if (!this.ctx) {
      if (enable) this.init();
      return;
    }
    if (this.ctx.state === 'suspended' && enable) {
      this.ctx.resume();
      this.isPlaying = true;
    } else if (enable) {
      this.ambientGain.gain.setTargetAtTime(0.04, this.ctx.currentTime, 0.1);
      this.isPlaying = true;
    } else {
      this.ambientGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
      this.isPlaying = false;
    }
  }
}

export const oceanAudio = new OceanSonificationEngine();
