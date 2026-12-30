export function resultModalTemplate({ score, total }) {
  return `
    <div class="modal-backdrop" data-modal="result">
      <div class="modal-card modal-card--result">
        <img class="modal-hero-icon" src="./assets/svg/trophy.svg" alt="" width="80" height="80">
        <h2 class="modal-title">Congratulations!</h2>
        <p class="modal-score">${score}/${total}</p>
        <div class="modal-actions">
          <button class="modal-btn modal-btn--secondary" type="button" data-modal-action="home">Home</button>
          <button class="modal-btn modal-btn--primary" type="button" data-modal-action="next-quiz">Next Quiz</button>
        </div>
      </div>
    </div>
  `;
}
