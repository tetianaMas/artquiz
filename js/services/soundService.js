import { StorageService } from './storageService.js';

export class SoundService {
  constructor() {
    this.storageService = new StorageService();
    this.sounds = {
      correct: new Audio('./assets/audio/correct.mp3'),
      wrong: new Audio('./assets/audio/wrong.mp3'),
      win: new Audio('./assets/audio/win.mp3'),
      lose: new Audio('./assets/audio/lose.mp3'),
    };
  }

  play(soundName) {
    const settings = this.storageService.getSettings();
    if (settings.volume <= 0) {
      return;
    }

    const audio = this.sounds[soundName];
    if (!audio) {
      return;
    }

    audio.currentTime = 0;
    audio.volume = settings.volume / 100;
    audio.play().catch(() => {});
  }

  playCorrect() {
    this.play('correct');
  }

  playWrong() {
    this.play('wrong');
  }

  playWin() {
    this.play('win');
  }

  playLose() {
    this.play('lose');
  }
}
