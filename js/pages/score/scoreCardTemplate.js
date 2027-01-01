export function scoreCardTemplate(item) {
  const isPlayed = typeof item.isCorrect === 'boolean';
  const isCorrect = item.isCorrect === true;
  const cardStateClass = isPlayed
    ? isCorrect
      ? ' score-card--played score-card--correct'
      : ' score-card--played score-card--wrong'
    : '';
  const indicatorHtml = isPlayed
    ? `<img class="score-card-indicator" src="./assets/svg/${isCorrect ? 'check-circle' : 'cross-circle'}.svg" alt="" width="24" height="24">`
    : '';
  const overlayHtml = isPlayed
    ? `
      <div class="score-card-overlay">
        <p class="score-card-name">${item.name}</p>
        <p class="score-card-meta">${item.author}, ${item.year}</p>
      </div>`
    : '';

  return `
    <article class="score-card${cardStateClass}"${isPlayed ? ` data-score-card="${item.id}"` : ''}>
      <img class="score-card-img" src="${item.image}" alt="${item.name}" decoding="async" data-artwork-img>
      ${indicatorHtml}
      ${overlayHtml}
    </article>
  `;
}
