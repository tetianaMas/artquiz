import { footerTemplate } from '../../components/footer/footerTemplate.js';

export function settingsPageTemplate(settings) {
  const { volume, isTimed, timeToAnswer } = settings;

  return `
      <main class="main settings">
        <header class="settings-header">
          <div class="settings-nav-left">
            <a class="settings-back-btn" href="#home" aria-label="Back to home">
              <img class="settings-nav-icon" src="./assets/svg/arrow-back.svg" alt="" width="24" height="24">
            </a>
            <h1 class="settings-page-title">Settings</h1>
          </div>
          <a class="settings-close-btn" href="#home" aria-label="Close settings">
            <img class="settings-nav-icon" src="./assets/svg/close.svg" alt="" width="24" height="24">
          </a>
        </header>

        <section class="settings-content">
          <div class="settings-group">
            <h2 class="settings-group-title">Volume</h2>
            <div class="volume-control">
              <input
                class="volume-slider"
                type="range"
                min="0"
                max="100"
                value="${volume}"
                style="--volume-percent: ${volume}%"
                aria-label="Volume"
                data-volume-slider
              >
              <div class="volume-icons">
                <button class="volume-icon-btn" type="button" aria-label="Mute volume" data-volume-mute>
                  <img class="volume-icon" src="./assets/svg/volume-mute.svg" alt="" width="24" height="24">
                </button>
                <button class="volume-icon-btn" type="button" aria-label="Max volume" data-volume-max>
                  <img class="volume-icon" src="./assets/svg/volume-down.svg" alt="" width="24" height="24">
                </button>
              </div>
            </div>
          </div>

          <div class="settings-group">
            <h2 class="settings-group-title">Time game</h2>
            <div class="time-game-control">
              <span class="time-game-status" data-time-game-status>${isTimed ? 'On' : 'Off'}</span>
              <button
                class="toggle-switch"
                type="button"
                role="switch"
                aria-checked="${isTimed}"
                aria-label="Toggle timed game"
                data-time-game-toggle
              >
                <span class="toggle-thumb"></span>
              </button>
            </div>
          </div>

          <div class="settings-group${isTimed ? '' : ' settings-group--disabled'}" data-time-answer-group>
            <h2 class="settings-group-title">Time to answer</h2>
            <div class="time-answer-control">
              <button
                class="stepper-btn stepper-btn--minus"
                type="button"
                aria-label="Decrease time"
                data-time-minus
                ${timeToAnswer <= 5 ? 'disabled' : ''}
              >−</button>
              <span class="time-answer-value" data-time-value>${timeToAnswer}</span>
              <button
                class="stepper-btn stepper-btn--plus"
                type="button"
                aria-label="Increase time"
                data-time-plus
                ${timeToAnswer >= 30 ? 'disabled' : ''}
              >+</button>
            </div>
          </div>

          <div class="settings-actions">
            <button class="settings-action-btn settings-action-btn--default" type="button" data-settings-default>Default</button>
            <button class="settings-action-btn settings-action-btn--save" type="button" data-settings-save>Save</button>
          </div>
        </section>

        ${footerTemplate()}
      </main>`;
}
