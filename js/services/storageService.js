export class StorageService {
  constructor() {
    this.settingsKey = 'artquiz-settings';
    this.progressKey = 'artquiz-progress';
    this.resultsKey = 'artquiz-results';
    this.lastModeKey = 'artquiz-last-mode';
  }

  getLastMode() {
    const saved = localStorage.getItem(this.lastModeKey);
    return saved === 'pictures' ? 'pictures' : 'artist';
  }

  saveLastMode(mode) {
    localStorage.setItem(this.lastModeKey, mode);
  }

  getDefaultSettings() {
    return {
      volume: 40,
      isTimed: true,
      timeToAnswer: 20,
    };
  }

  readJson(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        return {};
      }
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }

  getSettings() {
    const defaults = this.getDefaultSettings();
    const saved = this.readJson(this.settingsKey);

    return {
      volume: typeof saved.volume === 'number' ? saved.volume : defaults.volume,
      isTimed: typeof saved.isTimed === 'boolean' ? saved.isTimed : defaults.isTimed,
      timeToAnswer: typeof saved.timeToAnswer === 'number' ? saved.timeToAnswer : defaults.timeToAnswer,
    };
  }

  saveSettings(settings) {
    localStorage.setItem(this.settingsKey, JSON.stringify(settings));
  }

  getCategoryProgress(mode) {
    const allProgress = this.readJson(this.progressKey);
    if (!allProgress[mode]) {
      return {};
    }
    return allProgress[mode];
  }

  saveRoundResult(mode, categoryId, score) {
    const allProgress = this.readJson(this.progressKey);
    if (!allProgress[mode]) {
      allProgress[mode] = {};
    }
    allProgress[mode][categoryId] = score;
    localStorage.setItem(this.progressKey, JSON.stringify(allProgress));
  }

  getPaintingResults(mode) {
    const allResults = this.readJson(this.resultsKey);
    if (!allResults[mode]) {
      return {};
    }
    return allResults[mode];
  }

  savePaintingResult(mode, painting, isCorrect) {
    const allResults = this.readJson(this.resultsKey);
    if (!allResults[mode]) {
      allResults[mode] = {};
    }

    allResults[mode][painting.id] = {
      name: painting.name,
      author: painting.author,
      year: painting.year,
      image: painting.image,
      isCorrect,
    };

    localStorage.setItem(this.resultsKey, JSON.stringify(allResults));
  }

  savePaintingResults(mode, items) {
    const allResults = this.readJson(this.resultsKey);
    if (!allResults[mode]) {
      allResults[mode] = {};
    }

    items.forEach((item) => {
      allResults[mode][item.id] = {
        name: item.name,
        author: item.author,
        year: item.year,
        image: item.image,
        isCorrect: item.isCorrect,
      };
    });

    localStorage.setItem(this.resultsKey, JSON.stringify(allResults));
  }

  isGrandResult(mode, categories) {
    const modeProgress = this.getCategoryProgress(mode);
    return categories.every((category) => modeProgress[category.id] === category.total);
  }
}
