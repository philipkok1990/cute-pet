/**
 * 宝宝友好可爱音效与语音引擎 (纯 Web Audio API + 可选语音朗读)
 * 无需外部音频文件，完全支持离线与 GitHub Pages
 */

class CuteSoundEngine {
  constructor() {
    this.ctx = null;
    this.soundEnabled = true;
    this.voiceEnabled = true;
    this.lastSpeakTime = 0;
  }

  ensureCtx() {
    if (!this.soundEnabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.14, type = 'sine', volume = 0.18, delay = 0, slideTo = null) {
    const ctx = this.ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playBoop() {
    this.playTone(520, 0.08, 'sine', 0.14, 0, 680);
  }

  playSelect() {
    this.playTone(523.25, 0.1, 'triangle', 0.16, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.16, 0.08);
    this.playTone(783.99, 0.18, 'triangle', 0.18, 0.16);
  }

  playPetChirp(basePitch = 620) {
    this.playTone(basePitch, 0.09, 'sine', 0.16, 0, basePitch * 1.25);
    this.playTone(basePitch * 1.18, 0.11, 'sine', 0.16, 0.1, basePitch * 1.42);
  }

  playEat() {
    // 嚼嚼嚼 + 满足音
    this.playTone(340, 0.07, 'triangle', 0.15, 0, 440);
    this.playTone(380, 0.07, 'triangle', 0.15, 0.11, 490);
    this.playTone(420, 0.08, 'triangle', 0.15, 0.22, 560);
    this.playTone(784, 0.16, 'sine', 0.14, 0.34, 920);
  }

  playBubblePop(step = 0) {
    const scale = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];
    const f = scale[step % scale.length];
    this.playTone(f * 0.7, 0.09, 'sine', 0.18, 0, f * 1.4);
  }

  playClean() {
    this.playTone(480, 0.09, 'sine', 0.12, 0, 740);
    this.playTone(620, 0.09, 'sine', 0.12, 0.09, 920);
    this.playTone(880, 0.16, 'triangle', 0.14, 0.18, 1180);
  }

  playSparkle() {
    const notes = [659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.14, 'triangle', 0.13, idx * 0.06);
    });
  }

  playEvolve() {
    const fanfare = [
      { f: 523.25, d: 0.12, t: 0 },
      { f: 659.25, d: 0.12, t: 0.11 },
      { f: 783.99, d: 0.12, t: 0.22 },
      { f: 1046.5, d: 0.22, t: 0.34 },
      { f: 880.0, d: 0.14, t: 0.56 },
      { f: 1046.5, d: 0.45, t: 0.70 }
    ];
    fanfare.forEach((n) => {
      this.playTone(n.f, n.d, 'triangle', 0.2, n.t);
      this.playTone(n.f * 0.5, n.d, 'sine', 0.1, n.t);
    });
  }

  playLullaby() {
    const notes = [659.25, 587.33, 523.25];
    notes.forEach((f, i) => {
      this.playTone(f, 0.28, 'sine', 0.12, i * 0.24);
    });
  }

  speak(text, force = false) {
    if (!this.voiceEnabled) return;
    if (!('speechSynthesis' in window)) return;
    const now = Date.now();
    if (!force && now - this.lastSpeakTime < 1400) return;
    this.lastSpeakTime = now;

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'zh-CN';
      utter.rate = 1.05;
      utter.pitch = 1.38;
      utter.volume = 0.85;
      window.speechSynthesis.speak(utter);
    } catch (e) {
      // 忽略语音不支持的浏览器环境
    }
  }
}

const soundEngine = new CuteSoundEngine();
