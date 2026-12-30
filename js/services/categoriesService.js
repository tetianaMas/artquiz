export class CategoriesService {
  constructor() {
    this.categories = [
      { id: 'portrait', name: 'Portrait', image: './assets/img/categories/portrait.png', total: 10 },
      { id: 'landscape', name: 'Landscape', image: './assets/img/categories/landscape.png', total: 10 },
      { id: 'still-life', name: 'Still life', image: './assets/img/categories/still-life.png', total: 10 },
      { id: 'impressionism', name: 'Impressionism', image: './assets/img/categories/impressionism.png', total: 10 },
      { id: 'expressionism', name: 'Expressionism', image: './assets/img/categories/expressionism.png', total: 10 },
      { id: 'avant-garde', name: 'Avant-garde', image: './assets/img/categories/avant-garde.png', total: 10 },
      { id: 'renaissance', name: 'Renaissance', image: './assets/img/categories/renaissance.png', total: 10 },
      { id: 'romanticism', name: 'Romanticism', image: './assets/img/images/romanticism/01.webp', total: 10 },
      { id: 'baroque', name: 'Baroque', image: './assets/img/images/baroque/01.webp', total: 10 },
      { id: 'art-nouveau', name: 'Art Nouveau', image: './assets/img/images/art-nouveau/01.webp', total: 10 },
      { id: 'interior', name: 'Interior', image: './assets/img/categories/interior.png', total: 10 },
      { id: 'animals', name: 'Animals', image: './assets/img/categories/animals.png', total: 10 },
    ];
  }

  getCategories() {
    return this.categories;
  }

  getCategoryById(categoryId) {
    return this.categories.find((category) => category.id === categoryId) || this.categories[0];
  }

  getNextCategory(currentCategoryId) {
    const currentIndex = this.categories.findIndex((category) => category.id === currentCategoryId);
    const safeIndex = currentIndex === -1 ? 0 : currentIndex;
    const nextIndex = (safeIndex + 1) % this.categories.length;
    return this.categories[nextIndex];
  }
}
