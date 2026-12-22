import { HomePage } from '../pages/home/HomePage.js';
import { SettingsPage } from '../pages/settings/SettingsPage.js';

const routes = {
  home: HomePage,
  settings: SettingsPage,
};

const appRoot = document.getElementById('app');

export function navigate(routeName) {
  const currentRoute = routes[routeName];
  let PageComponent = HomePage;
  let currentRouteName = 'home';

  if (currentRoute) {
    PageComponent = currentRoute;
    currentRouteName = routeName;
  }
  appRoot.innerHTML = '';
  appRoot.insertAdjacentHTML('beforeend', new PageComponent().render());
  window.location.hash = currentRouteName;
}
