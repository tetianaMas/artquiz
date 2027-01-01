export function answerModalTemplate({ isCorrect, image, name, author, year }) {
  const badgeIcon = isCorrect
    ? './assets/svg/check-circle.svg'
    : './assets/svg/cross-circle.svg';

  return `
    <div class="modal-backdrop" data-modal="answer">
      <div class="modal-card modal-card--answer">
        <div class="modal-artwork">
          <img class="modal-artwork-img" src="${image}" alt="${name}" decoding="async" data-artwork-img>
          <img class="modal-answer-badge" src="${badgeIcon}" alt="" width="60" height="60">
        </div>
        <h2 class="modal-artwork-title">${name}</h2>
        <p class="modal-artwork-meta">${author}, ${year}</p>
        <button class="modal-btn modal-btn--primary modal-btn--full" type="button" data-modal-action="next">Next</button>
      </div>
    </div>
  `;
}
