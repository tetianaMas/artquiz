import { CATEGORIES, loadCategoryProgress } from '../../services/categoriesData.js';
import { categoriesPageTemplate } from './categoriesPageTemplate.js';

export class CategoriesPage {
  constructor(mode = 'artist') {
    this.mode = mode;
    this.progress = loadCategoryProgress(mode);
  }

  render() {
    return categoriesPageTemplate({
      mode: this.mode,
      categories: CATEGORIES,
      progress: this.progress,
    });
  }

  bindEvents(root) {
    const grid = root.querySelector('[data-categories-grid]');
    if (!grid) return;

    grid.addEventListener('click', (event) => {
      const cardBtn = event.target.closest('[data-category-id]');
      if (!cardBtn) return;

      const categoryId = cardBtn.dataset.categoryId;
      window.location.hash = `quiz-${this.mode}-${categoryId}`;
    });
  }
}
