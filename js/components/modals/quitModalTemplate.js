export function quitModalTemplate() {
  return `
    <div class="modal-backdrop" data-modal="quit">
      <div class="modal-card modal-card--compact">
        <button class="modal-close-btn" type="button" data-modal-action="cancel">
          <img class="modal-close-icon" src="./assets/svg/close.svg" alt="" width="24" height="24">
        </button>
        <h2 class="modal-title">Do you really want to quit the game?</h2>
        <div class="modal-actions">
          <button class="modal-btn modal-btn--secondary" type="button" data-modal-action="cancel">Cancel</button>
          <button class="modal-btn modal-btn--primary" type="button" data-modal-action="confirm">Yes</button>
        </div>
      </div>
    </div>
  `;
}
