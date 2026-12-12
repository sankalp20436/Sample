/**
 * Background music controller playing the uploaded instrumental flute track
 * "Jashn-E-Bahaara (Instrumental Flute)" smoothly in a loop.
 */
const AUDIO_SRC = '/assets/flute-instrumental.mp3';

class RoyalAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private attemptId = 0;

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      const el = new Audio(AUDIO_SRC);
      el.loop = true;
      el.volume = 0.5;
      el.preload = 'auto';
      this.audio = el;
    }
    return this.audio;
  }

  public async start(): Promise<boolean> {
    const el = this.ensureAudio();
    if (this.isPlaying && !el.paused) {
      return true;
    }
    const id = ++this.attemptId;
    try {
      await el.play();
      if (id !== this.attemptId) {
        el.pause();
        return false;
      }
      this.isPlaying = true;
    } catch {
      // Autoplay blocked or media failed to load
      if (id === this.attemptId) {
        this.isPlaying = false;
      }
    }
    return this.isPlaying;
  }

  public stop(): void {
    this.attemptId++;
    this.isPlaying = false;
    this.audio?.pause();
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const royalAudio = new RoyalAudioEngine();
