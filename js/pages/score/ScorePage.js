import { CategoriesService } from '../../services/categoriesService.js';
import { PaintingsService } from '../../services/paintingsService.js';
import { StorageService } from '../../services/storageService.js';
import { scorePageTemplate } from './scorePageTemplate.js';

export class ScorePage {
  constructor(mode, initialCategoryId) {
    this.categoriesService = new CategoriesService();
    this.paintingsService = new PaintingsService();
    this.storageService = new StorageService();
    this.mode = mode || this.storageService.getLastMode();
    this.storageService.saveLastMode(this.mode);
    this.categories = this.categoriesService.getCategories();
    this.totalPages = this.categories.length;
    const foundIndex = initialCategoryId
      ? this.categories.findIndex((category) => category.id === initialCategoryId)
      : -1;
    this.currentPage = foundIndex >= 0 ? foundIndex + 1 : 1;
    this.handleOutsideClick = null;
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
    this.destroy();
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
        const wasOpen = card.classList.contains('score-card--open');
        grid
          .querySelectorAll('.score-card--open')
          .forEach((openCard) => openCard.classList.remove('score-card--open'));
        if (!wasOpen) {
          card.classList.add('score-card--open');
        }
      });

      this.handleOutsideClick = (event) => {
        if (!event.target.closest('[data-score-card]')) {
          grid
            .querySelectorAll('.score-card--open')
            .forEach((openCard) => openCard.classList.remove('score-card--open'));
        }
      };
      document.addEventListener('click', this.handleOutsideClick);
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

  destroy() {
    if (this.handleOutsideClick) {
      document.removeEventListener('click', this.handleOutsideClick);
      this.handleOutsideClick = null;
    }
  }
}
