export class ImageLoaderService {
  init() {
    const markLoaded = (event) => {
      if (event.target.matches && event.target.matches('[data-artwork-img]')) {
        event.target.dataset.loaded = 'true';
      }
    };

    document.addEventListener('load', markLoaded, true);
    document.addEventListener('error', markLoaded, true);
  }
}
