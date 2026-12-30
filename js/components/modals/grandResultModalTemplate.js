export function grandResultModalTemplate({ score, total }) {
  return `
    <div class="modal-backdrop" data-modal="grand-result">
      <div class="modal-card modal-card--result">
        <img class="modal-hero-icon" src="./assets/svg/crown.svg" alt="" width="80" height="80">
        <h2 class="modal-title">Grand Result!</h2>
        <p class="modal-subtitle">Absolute victory! You guessed every painting.</p>
        <p class="modal-score">${score}/${total}</p>
        <div class="modal-actions">
          <button class="modal-btn modal-btn--secondary" type="button" data-modal-action="home">Home</button>
          <button class="modal-btn modal-btn--primary" type="button" data-modal-action="play-again">Play Again</button>
        </div>
      </div>
    </div>
  `;
}
