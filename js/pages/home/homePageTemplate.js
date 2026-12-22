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
            Identify iconic world masterpieces and their creators across twelve curated eras.
          </p>
          <div class="buttons-wrapper buttons-container-js">
            <a class="category-btn artists-btn artists-btn-js" href="#categories-artist">Artist Quiz</a>
            <a class="category-btn pictures-btn pictures-btn-js" href="#categories-pictures">Pictures Quiz</a>
          </div>
        </div>
        <footer class="home-footer">
          <span class="home-footer-brand">Art Quiz Gallery</span>
        </footer>
      </main>`;
}
