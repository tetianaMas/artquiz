import { CategoriesService } from '../../services/categoriesService.js';
import { StorageService } from '../../services/storageService.js';
import { categoriesPageTemplate } from './categoriesPageTemplate.js';

export class CategoriesPage {
  constructor(mode = 'artist') {
    this.mode = mode;
    this.categoriesService = new CategoriesService();
    this.storageService = new StorageService();
    this.storageService.saveLastMode(mode);
    this.progress = this.storageService.getCategoryProgress(mode);
  }

  render() {
    return categoriesPageTemplate({
      mode: this.mode,
      categories: this.categoriesService.getCategories(),
      progress: this.progress,
    });
  }

  bindEvents(root) {
    const grid = root.querySelector('[data-categories-grid]');
    if (!grid) {
      return;
    }

    grid.addEventListener('click', (event) => {
      const cardBtn = event.target.closest('[data-category-id]');
      if (!cardBtn) {
        return;
      }

      const categoryId = cardBtn.dataset.categoryId;
      window.location.hash = `quiz-${this.mode}-${categoryId}`;
    });
  }
}
