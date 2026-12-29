export function categoryCardTemplate(category, score) {
  const isPlayed = typeof score === 'number';
  
  return `
    <article class="category-card${isPlayed ? ' category-card--played' : ''}">
      <div class="category-card-header">
        <h2 class="category-card-title">${category.name}</h2>
        ${isPlayed
      ? `<span class="category-card-score">${score}/${category.total}</span>`
      : ''}
      </div>
      <button
        class="category-card-media"
        type="button"
        data-category-id="${category.id}"
        aria-label="${isPlayed ? `Play ${category.name} again` : `Start ${category.name} quiz`}"
      >
        <img
          class="category-card-img"
          src="${category.image}"
          alt="${category.name}"
          loading="lazy"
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
