import { footerTemplate } from '../../components/footer/footerTemplate.js';

export function homePageTemplate() {
  return `
      <main class="main home">
        <header class="home-header">
          <a class="settings-btn" href="#settings" aria-label="Settings">
            <img class="settings-icon" src="./assets/svg/settings.svg" alt="" width="36" height="36">
          </a>
        </header>
        <div class="container home-hero">
          <div class="logo">
            <div class="logo-icon"></div>
          </div>
          <p class="subtitle">
            Guess famous paintings and the artists who created them.
          </p>
          <div class="buttons-wrapper" data-buttons-container>
            <a class="category-btn artists-btn" href="#categories-artist" data-quiz-mode="artist">Artist Quiz</a>
            <a class="category-btn pictures-btn" href="#categories-pictures" data-quiz-mode="pictures">Pictures Quiz</a>
          </div>
        </div>
        ${footerTemplate()}
      </main>`;
}
