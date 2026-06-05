/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Simple synthesizer using Web Audio API to avoid external asset dependency
class SoundManager {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  private initContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a simple note
  public playNote(freq: number, type: OscillatorType, duration: number, delay: number = 0, volume: number = 0.1) {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

      gain.gain.setValueAtTime(0, this.ctx.currentTime + delay);
      gain.gain.linearRampToValueAtTime(volume, this.ctx.currentTime + delay + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + delay + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + delay);
      osc.stop(this.ctx.currentTime + delay + duration);
    } catch (e) {
      console.warn("Audio Context blocked or unsupported:", e);
    }
  }

  // Correct Answer sound: Sweet ascending chime
  public playCorrect() {
    this.playNote(523.25, "sine", 0.15, 0, 0.15); // C5
    this.playNote(659.25, "sine", 0.3, 0.08, 0.15); // E5
  }

  // Incorrect Answer sound: Low flat buzz
  public playIncorrect() {
    this.playNote(150, "sawtooth", 0.25, 0, 0.12);
    this.playNote(120, "sawtooth", 0.35, 0.08, 0.12);
  }

  // Streak/Combo sound: Sweeet rising scale
  public playStreakBonus() {
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C-E-G-C-E-G-C
    notes.forEach((freq, idx) => {
      this.playNote(freq, "triangle", 0.25, idx * 0.07, 0.12);
    });
  }

  // Level Up sound: Heroic fanfare
  public playLevelUp() {
    // Elegant trumpet-like fanfare
    const steps = [
      { f: 261.63, d: 0.15, t: 0 }, // C4
      { f: 329.63, d: 0.15, t: 0.15 }, // E4
      { f: 392.00, d: 0.15, t: 0.3 }, // G4
      { f: 523.25, d: 0.3, t: 0.45 }, // C5
      { f: 392.00, d: 0.15, t: 0.75 }, // G4
      { f: 523.25, d: 0.6, t: 0.9 } // C5
    ];
    
    steps.forEach(step => {
      this.playNote(step.f, "triangle", step.d, step.t, 0.2);
    });
  }

  // Boss Damage: Explosive hit sound
  public playBossHit() {
    this.playNote(90, "sawtooth", 0.25, 0, 0.2);
    this.playNote(60, "sawtooth", 0.35, 0.05, 0.25);
  }
}

export const soundEffects = new SoundManager();
