function buildPageItems(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const items = [1];

  if (currentPage > 3) {
    items.push('...');
  }

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (currentPage <= 3) {
    for (let page = 2; page <= 4; page += 1) {
      items.push(page);
    }
  } else if (currentPage >= totalPages - 2) {
    for (let page = totalPages - 3; page <= totalPages - 1; page += 1) {
      items.push(page);
    }
  } else {
    for (let page = start; page <= end; page += 1) {
      items.push(page);
    }
  }

  if (currentPage < totalPages - 2) {
    items.push('...');
  }

  items.push(totalPages);
  return items;
}

export function scorePaginationTemplate(currentPage, totalPages) {
  const items = buildPageItems(currentPage, totalPages);
  const pagesHtml = items
    .map((item) => {
      if (item === '...') {
        return '<span class="score-page-ellipsis">...</span>';
      }
      const activeClass = item === currentPage ? ' score-page-btn--active' : '';
      return `<button class="score-page-btn${activeClass}" type="button" data-page="${item}">${item}</button>`;
    })
    .join('');

  return `
    <div class="score-pagination" data-score-pagination>
      <button class="score-page-btn score-page-btn--nav" type="button" data-pagination-prev ${currentPage <= 1 ? 'disabled' : ''}>‹</button>
      <div class="score-pagination-numbers">${pagesHtml}</div>
      <button class="score-page-btn score-page-btn--nav" type="button" data-pagination-next ${currentPage >= totalPages ? 'disabled' : ''}>›</button>
    </div>
  `;
}
