export function questionOptionsTemplate(mode, options) {
  if (mode === 'pictures') {
    const items = options
      .map(
        (option, index) => `
        <button
          class="question-picture-option"
          type="button"
          data-option-index="${index}"
        >
          <img
            class="question-picture-img"
            src="${option.image}"
            alt="${option.name || `Option ${index + 1}`}"
            decoding="async"
            data-artwork-img
          >
        </button>`
      )
      .join('');

    return `<div class="questions-pictures-grid" data-quiz-options>${items}</div>`;
  }

  const items = options
    .map(
      (option, index) => `
      <button
        class="question-option-btn"
        type="button"
        data-option-index="${index}"
      >${option.author}</button>`
    )
    .join('');

  return `<div class="questions-options" data-quiz-options>${items}</div>`;
}
