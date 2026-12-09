class SoundEffects {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(val: boolean) {
    this.enabled = val;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    slideTo?: number,
    delay = 0
  ) {
    const ctx = this.getContext();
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

  public playHit(isCrit = false) {
    if (isCrit) {
      this.playTone(520, 0.12, 'triangle', 0.1, 880, 0);
      this.playTone(780, 0.18, 'sine', 0.09, 1180, 0.06);
    } else {
      this.playTone(320, 0.11, 'triangle', 0.08, 180, 0);
    }
  }

  public playWrong() {
    this.playTone(210, 0.16, 'sawtooth', 0.05, 140, 0);
    this.playTone(150, 0.2, 'sawtooth', 0.04, 110, 0.08);
  }

  public playVictory() {
    this.playTone(440, 0.12, 'triangle', 0.08, undefined, 0);
    this.playTone(554.37, 0.12, 'triangle', 0.08, undefined, 0.09);
    this.playTone(659.25, 0.22, 'triangle', 0.09, undefined, 0.18);
  }

  public playLevelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, 'sine', 0.09, undefined, idx * 0.08);
    });
  }

  public playCoin() {
    this.playTone(987.77, 0.08, 'sine', 0.06, undefined, 0);
    this.playTone(1318.51, 0.14, 'sine', 0.06, undefined, 0.06);
  }

  public playHeal() {
    this.playTone(392, 0.15, 'sine', 0.07, 523.25, 0);
    this.playTone(523.25, 0.2, 'sine', 0.07, 659.25, 0.08);
  }
}

export const soundFx = new SoundEffects();
