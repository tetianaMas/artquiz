import { Utils } from '../../utils/utils.js';

export function scorePaginationTemplate(currentPage, totalPages) {
  const items = Utils.buildPageItems(currentPage, totalPages);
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
