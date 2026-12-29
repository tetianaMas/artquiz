import { HomePage } from '../pages/home/HomePage.js';
import { SettingsPage } from '../pages/settings/SettingsPage.js';
import { CategoriesPage } from '../pages/categories/CategoriesPage.js';

const routes = {
  home: () => new HomePage(),
  settings: () => new SettingsPage(),
  'categories-artist': () => new CategoriesPage('artist'),
  'categories-pictures': () => new CategoriesPage('pictures'),
};

const appRoot = document.getElementById('app');
let currentPage = null;

export function navigate(routeName) {
  const createPage = routes[routeName];
  let pageFactory = routes.home;
  let currentRouteName = 'home';

  if (createPage) {
    pageFactory = createPage;
    currentRouteName = routeName;
  }

  currentPage?.destroy?.();
  currentPage = pageFactory();
  appRoot.innerHTML = '';
  appRoot.insertAdjacentHTML('beforeend', currentPage.render());
  currentPage.bindEvents?.(appRoot);
  window.location.hash = currentRouteName;
}
