import { CATEGORIES } from '../../services/categoriesData.js';
import { scorePageTemplate } from './scorePageTemplate.js';

const RESULTS_STORAGE_KEY = 'artquiz-results';
const ITEMS_PER_PAGE = 10;

function loadPaintingResults(mode) {
  try {
    const raw = localStorage.getItem(RESULTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed?.[mode] && typeof parsed[mode] === 'object' ? parsed[mode] : {};
  } catch {
    return {};
  }
}

function buildRoundItems(category, results) {
  return Array.from({ length: ITEMS_PER_PAGE }, (_, index) => {
    const id = `${category.id}-${index + 1}`;
    const saved = results[id];
    return {
      id,
      name: saved?.name || `${category.name} #${index + 1}`,
      author: saved?.author || 'Unknown Artist',
      year: saved?.year || '—',
      image: saved?.image || category.image,
      isCorrect: typeof saved?.isCorrect === 'boolean' ? saved.isCorrect : null,
    };
  });
}

export class ScorePage {
  constructor(mode = 'artist') {
    this.mode = mode;
    this.currentPage = 1;
    this.totalPages = CATEGORIES.length;
  }

  render() {
    const category = CATEGORIES[this.currentPage - 1] || CATEGORIES[0];
    const results = loadPaintingResults(this.mode);
    const items = buildRoundItems(category, results);

    return scorePageTemplate({
      mode: this.mode,
      categoryName: category.name,
      items,
      currentPage: this.currentPage,
      totalPages: this.totalPages,
    });
  }

  rerender(root) {
    root.innerHTML = '';
    root.insertAdjacentHTML('beforeend', this.render());
    this.bindEvents(root);
  }

  bindEvents(root) {
    const grid = root.querySelector('[data-score-grid]');
    const pagination = root.querySelector('[data-score-pagination]');

    if (grid) {
      grid.addEventListener('click', (event) => {
        const card = event.target.closest('[data-score-card]');
        if (!card) return;
        card.classList.toggle('score-card--open');
      });
    }

    if (pagination) {
      pagination.addEventListener('click', (event) => {
        const pageBtn = event.target.closest('[data-page]');
        if (pageBtn) {
          const nextPage = Number(pageBtn.dataset.page);
          if (nextPage !== this.currentPage) {
            this.currentPage = nextPage;
            this.rerender(root);
          }
          return;
        }

        if (event.target.closest('[data-pagination-prev]') && this.currentPage > 1) {
          this.currentPage -= 1;
          this.rerender(root);
          return;
        }

        if (event.target.closest('[data-pagination-next]') && this.currentPage < this.totalPages) {
          this.currentPage += 1;
          this.rerender(root);
        }
      });
    }
  }
}
