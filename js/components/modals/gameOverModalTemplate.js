export function gameOverModalTemplate() {
  return `
    <div class="modal-backdrop" data-modal="game-over">
      <div class="modal-card modal-card--result">
        <img class="modal-hero-icon" src="./assets/svg/cross-circle.svg" alt="" width="72" height="72">
        <h2 class="modal-title">Game over</h2>
        <p class="modal-subtitle">Play again?</p>
        <div class="modal-actions">
          <button class="modal-btn modal-btn--secondary" type="button" data-modal-action="no">No</button>
          <button class="modal-btn modal-btn--primary" type="button" data-modal-action="yes">Yes</button>
        </div>
      </div>
    </div>
  `;
}
