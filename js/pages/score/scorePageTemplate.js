import { footerTemplate } from '../../components/footer/footerTemplate.js';
import { scoreCardTemplate } from './scoreCardTemplate.js';
import { scorePaginationTemplate } from './scorePaginationTemplate.js';

export function scorePageTemplate({ mode, categoryName, items, currentPage, totalPages }) {
  const modeLabel = mode === 'pictures' ? 'Pictures Quiz' : 'Artist Quiz';
  const cardsHtml = items.map((item) => scoreCardTemplate(item)).join('');

  return `
    <main class="main score" data-score-root>
      <header class="categories-header">
        <a class="categories-logo-link" href="#home">
          <img class="categories-logo" src="./assets/svg/logo.svg" alt="Art Quiz" width="166" height="62">
        </a>
        <nav class="categories-nav">
          <a class="categories-nav-link" href="#home">Home</a>
          <a class="categories-nav-link" href="#categories-${mode}">Categories</a>
          <a class="categories-nav-link categories-nav-link--active" href="#score-${mode}">Score</a>
        </nav>
        <a class="categories-settings-btn" href="#settings">
          <img class="categories-settings-icon" src="./assets/svg/settings.svg" alt="" width="20" height="20">
        </a>
      </header>

      <section class="score-content">
        <a class="score-back-link" href="#categories-${mode}">
          <img class="score-back-icon" src="./assets/svg/arrow-back.svg" alt="" width="20" height="20">
          <span class="score-back-label">${categoryName} · <span class="score-mode-label">${modeLabel}</span></span>
        </a>

        <div class="score-grid" data-score-grid>
          ${cardsHtml}
        </div>

        ${scorePaginationTemplate(currentPage, totalPages)}
      </section>

      <nav class="categories-tabbar">
        <a class="categories-tabbar-link" href="#home">
          <span class="categories-tabbar-icon categories-tabbar-icon--home"></span>
          <span>Home</span>
        </a>
        <a class="categories-tabbar-link" href="#categories-${mode}">
          <span class="categories-tabbar-icon categories-tabbar-icon--categories"></span>
          <span>Categories</span>
        </a>
        <a class="categories-tabbar-link categories-tabbar-link--active" href="#score-${mode}">
          <span class="categories-tabbar-icon categories-tabbar-icon--score"></span>
          <span>Score</span>
        </a>
      </nav>

      ${footerTemplate()}
    </main>
  `;
}
