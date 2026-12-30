export const CATEGORIES = [
  { id: 'portrait', name: 'Portrait', image: './assets/img/categories/portrait.png', total: 10 },
  { id: 'landscape', name: 'Landscape', image: './assets/img/categories/landscape.png', total: 10 },
  { id: 'still-life', name: 'Still life', image: './assets/img/categories/still-life.png', total: 10 },
  { id: 'impressionism', name: 'Impressionism', image: './assets/img/categories/impressionism.png', total: 10 },
  { id: 'expressionism', name: 'Expressionism', image: './assets/img/categories/expressionism.png', total: 10 },
  { id: 'avant-garde', name: 'Avant-garde', image: './assets/img/categories/avant-garde.png', total: 10 },
  { id: 'renaissance', name: 'Renaissance', image: './assets/img/categories/renaissance.png', total: 10 },
  { id: 'romanticism', name: 'Romanticism', image: './assets/img/categories/surrealism.png', total: 10 },
  { id: 'baroque', name: 'Baroque', image: './assets/img/categories/kitsch.png', total: 10 },
  { id: 'art-nouveau', name: 'Art Nouveau', image: './assets/img/categories/minimalism.png', total: 10 },
  { id: 'interior', name: 'Interior', image: './assets/img/categories/interior.png', total: 10 },
  { id: 'animals', name: 'Animals', image: './assets/img/categories/animals.png', total: 10 },
];

const PROGRESS_STORAGE_KEY = 'artquiz-progress';

export function loadCategoryProgress(mode) {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed?.[mode] && typeof parsed[mode] === 'object' ? parsed[mode] : {};
  } catch {
    return {};
  }
}
