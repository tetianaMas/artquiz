import { navigate } from "./js/routing/router.js";
import { ImageLoaderService } from "./js/services/imageLoaderService.js";

document.addEventListener('DOMContentLoaded', () => {
  new ImageLoaderService().init();

  window.addEventListener('hashchange', () => {
    const route = window.location.hash.replace('#', '') || 'home';
    navigate(route);
  });

  const initialRoute = window.location.hash.replace('#', '') || 'home';
  navigate(initialRoute);
});
