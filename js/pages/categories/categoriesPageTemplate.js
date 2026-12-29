import { footerTemplate } from '../../components/footer/footerTemplate.js';
import { categoryCardTemplate } from './categoryCardTemplate.js';

export function categoriesPageTemplate({ mode, categories, progress }) {
  const cardsHtml = categories
    .map((category) => categoryCardTemplate(category, progress[category.id]))
    .join('');

  return `
    <main class="main categories" data-categories-mode="${mode}">
      <header class="categories-header">
        <a class="categories-logo-link" href="#home">
          <img class="categories-logo" src="./assets/svg/logo.svg" alt="Art Quiz" width="166" height="62">
        </a>
        <nav class="categories-nav">
          <a class="categories-nav-link" href="#home">Home</a>
          <a class="categories-nav-link categories-nav-link--active" href="#categories-${mode}">Categories</a>
          <a class="categories-nav-link" href="#score">Score</a>
        </nav>
        <a class="categories-settings-btn" href="#settings">
          <img class="categories-settings-icon" src="./assets/svg/settings.svg" alt="" width="20" height="20">
        </a>
      </header>

      <section class="categories-content">
        <h1 class="categories-page-title">Categories</h1>
        <div class="categories-grid" data-categories-grid>
          ${cardsHtml}
        </div>
      </section>

      <nav class="categories-tabbar">
        <a class="categories-tabbar-link" href="#home">
          <span class="categories-tabbar-icon categories-tabbar-icon--home"></span>
          <span>Home</span>
        </a>
        <a class="categories-tabbar-link categories-tabbar-link--active" href="#categories-${mode}">
          <span class="categories-tabbar-icon categories-tabbar-icon--categories"></span>
          <span>Categories</span>
        </a>
        <a class="categories-tabbar-link" href="#score">
          <span class="categories-tabbar-icon categories-tabbar-icon--score"></span>
          <span>Score</span>
        </a>
      </nav>

      ${footerTemplate()}
    </main>
  `;
}
