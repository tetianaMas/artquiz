import { CategoriesService } from '../../services/categoriesService.js';
import { PaintingsService } from '../../services/paintingsService.js';
import { StorageService } from '../../services/storageService.js';
import { scorePageTemplate } from './scorePageTemplate.js';

export class ScorePage {
  constructor(mode = 'artist') {
    this.mode = mode;
    this.categoriesService = new CategoriesService();
    this.paintingsService = new PaintingsService();
    this.storageService = new StorageService();
    this.categories = this.categoriesService.getCategories();
    this.currentPage = 1;
    this.totalPages = this.categories.length;
  }

  buildRoundItems(category) {
    const paintings = this.paintingsService.getPaintingsByCategory(category.id);
    const savedResults = this.storageService.getPaintingResults(this.mode);

    return paintings.map((painting) => {
      const saved = savedResults[painting.id];
      const isCorrect = saved && typeof saved.isCorrect === 'boolean' ? saved.isCorrect : null;

      return {
        id: painting.id,
        name: painting.name,
        author: painting.author,
        year: painting.year,
        image: painting.image,
        isCorrect,
      };
    });
  }

  render() {
    const category = this.categories[this.currentPage - 1] || this.categories[0];
    const items = this.buildRoundItems(category);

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
        if (!card) {
          return;
        }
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
