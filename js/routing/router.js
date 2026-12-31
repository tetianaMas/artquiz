import { HomePage } from '../pages/home/HomePage.js';
import { SettingsPage } from '../pages/settings/SettingsPage.js';
import { CategoriesPage } from '../pages/categories/CategoriesPage.js';
import { QuestionsPage } from '../pages/questions/QuestionsPage.js';
import { ScorePage } from '../pages/score/ScorePage.js';

const routes = {
  home: () => new HomePage(),
  settings: () => new SettingsPage(),
  'categories-artist': () => new CategoriesPage('artist'),
  'categories-pictures': () => new CategoriesPage('pictures'),
};

const appRoot = document.getElementById('app');
let currentPage = null;

function resolvePageFactory(routeName) {
  if (routes[routeName]) {
    return { factory: routes[routeName], resolvedName: routeName };
  }

  const scoreMatch = routeName.match(/^score(?:-(artist|pictures)(?:-([a-z0-9-]+))?)?$/);
  if (scoreMatch) {
    const [, mode, categoryId] = scoreMatch;
    return {
      factory: () => new ScorePage(mode, categoryId),
      resolvedName: routeName,
    };
  }

  const quizMatch = routeName.match(/^quiz-(artist|pictures)-([a-z0-9-]+)$/);
  if (quizMatch) {
    const [, mode, categoryId] = quizMatch;
    return {
      factory: () => new QuestionsPage(mode, categoryId),
      resolvedName: routeName,
    };
  }

  return { factory: routes.home, resolvedName: 'home' };
}

export function navigate(routeName) {
  const { factory, resolvedName } = resolvePageFactory(routeName);

  currentPage?.destroy?.();
  currentPage = factory();
  appRoot.innerHTML = '';
  appRoot.insertAdjacentHTML('beforeend', currentPage.render());
  currentPage.bindEvents?.(appRoot);
  window.location.hash = resolvedName;
}
