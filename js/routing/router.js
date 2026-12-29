import { HomePage } from '../pages/home/HomePage.js';
import { SettingsPage } from '../pages/settings/SettingsPage.js';

const routes = {
  home: HomePage,
  settings: SettingsPage,
};

const appRoot = document.getElementById('app');
let currentPage = null;

export function navigate(routeName) {
  const currentRoute = routes[routeName];
  let PageComponent = HomePage;
  let currentRouteName = 'home';

  if (currentRoute) {
    PageComponent = currentRoute;
    currentRouteName = routeName;
  }

  currentPage?.destroy?.();
  currentPage = new PageComponent();
  appRoot.innerHTML = '';
  appRoot.insertAdjacentHTML('beforeend', currentPage.render());
  currentPage.bindEvents?.(appRoot);
  window.location.hash = currentRouteName;
}
