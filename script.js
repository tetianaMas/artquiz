import { navigate } from "./js/routing/router.js";

document.addEventListener('DOMContentLoaded', () => {
  window.addEventListener('hashchange', () => {
    const route = window.location.hash.replace('#', '') || 'home';
    navigate(route);
  });

  const initialRoute = window.location.hash.replace('#', '') || 'home';
  navigate(initialRoute);
});
