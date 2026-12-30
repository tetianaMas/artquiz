import { StorageService } from '../../services/storageService.js';
import { settingsPageTemplate } from './settingsPageTemplate.js';

export class SettingsPage {
  constructor() {
    this.storageService = new StorageService();
    this.state = this.storageService.getSettings();
  }

  render() {
    return settingsPageTemplate(this.state);
  }

  bindEvents(root) {
    const slider = root.querySelector('[data-volume-slider]');
    const muteBtn = root.querySelector('[data-volume-mute]');
    const maxBtn = root.querySelector('[data-volume-max]');
    const toggleBtn = root.querySelector('[data-time-game-toggle]');
    const statusText = root.querySelector('[data-time-game-status]');
    const timeAnswerGroup = root.querySelector('[data-time-answer-group]');
    const minusBtn = root.querySelector('[data-time-minus]');
    const plusBtn = root.querySelector('[data-time-plus]');
    const timeValueEl = root.querySelector('[data-time-value]');
    const defaultBtn = root.querySelector('[data-settings-default]');
    const saveBtn = root.querySelector('[data-settings-save]');

    const syncUI = () => {
      slider.value = String(this.state.volume);
      slider.style.setProperty('--volume-percent', `${this.state.volume}%`);
      toggleBtn.dataset.checked = String(this.state.isTimed);
      statusText.textContent = this.state.isTimed ? 'On' : 'Off';
      timeAnswerGroup.classList.toggle('settings-group--disabled', !this.state.isTimed);
      timeValueEl.textContent = String(this.state.timeToAnswer);
      minusBtn.disabled = this.state.timeToAnswer <= 5;
      plusBtn.disabled = this.state.timeToAnswer >= 30;
    };

    slider.addEventListener('input', (event) => {
      this.state.volume = Number(event.target.value);
      syncUI();
    });

    muteBtn.addEventListener('click', () => {
      this.state.volume = 0;
      syncUI();
    });

    maxBtn.addEventListener('click', () => {
      this.state.volume = 100;
      syncUI();
    });

    toggleBtn.addEventListener('click', () => {
      this.state.isTimed = !this.state.isTimed;
      syncUI();
    });

    minusBtn.addEventListener('click', () => {
      if (this.state.timeToAnswer > 5) {
        this.state.timeToAnswer -= 5;
        syncUI();
      }
    });

    plusBtn.addEventListener('click', () => {
      if (this.state.timeToAnswer < 30) {
        this.state.timeToAnswer += 5;
        syncUI();
      }
    });

    defaultBtn.addEventListener('click', () => {
      this.state = this.storageService.getDefaultSettings();
      syncUI();
    });

    saveBtn.addEventListener('click', () => {
      this.storageService.saveSettings(this.state);
      saveBtn.textContent = 'Saved';
      setTimeout(() => {
        saveBtn.textContent = 'Save';
      }, 1200);
    });
  }
}
