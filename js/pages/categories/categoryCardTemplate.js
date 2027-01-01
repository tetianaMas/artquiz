export function categoryCardTemplate(category, score, mode = 'artist') {
  const isPlayed = typeof score === 'number';
  
  return `
    <article class="category-card${isPlayed ? ' category-card--played' : ''}">
      <div class="category-card-header">
        <h2 class="category-card-title">${category.name}</h2>
        ${isPlayed
      ? `<a class="category-card-score" href="#score-${mode}-${category.id}">${score}/${category.total}</a>`
      : ''}
      </div>
      <button
        class="category-card-media"
        type="button"
        data-category-id="${category.id}"
      >
        <img
          class="category-card-img"
          src="${category.image}"
          alt="${category.name}"
          decoding="async"
          data-artwork-img
        >
        ${isPlayed
      ? `
      <span class="category-card-overlay">
        <img class="category-card-reload" src="./assets/svg/reload.svg" alt="" width="20" height="20">
        <span>Play again</span>
      </span>`
      : ''}
      </button>
    </article>
  `;
}
