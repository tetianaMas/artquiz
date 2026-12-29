import { CATEGORIES } from '../../services/categoriesData.js';
import { questionsPageTemplate } from './questionsPageTemplate.js';

const SETTINGS_STORAGE_KEY = 'artquiz-settings';

function loadQuizSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { isTimed: true, timeToAnswer: 20 };
    const parsed = JSON.parse(raw);
    return {
      isTimed: typeof parsed.isTimed === 'boolean' ? parsed.isTimed : true,
      timeToAnswer: typeof parsed.timeToAnswer === 'number' ? parsed.timeToAnswer : 20,
    };
  } catch {
    return { isTimed: true, timeToAnswer: 20 };
  }
}

function formatTime(seconds) {
  const safeSeconds = Math.max(0, seconds);
  const mins = Math.floor(safeSeconds / 60);
  const secs = String(safeSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

function buildSampleQuestion(mode, categoryId) {
  const category = CATEGORIES.find((item) => item.id === categoryId) || CATEGORIES[0];

  if (mode === 'pictures') {
    return {
      author: 'Johannes Vermeer',
      correctIndex: 0,
      options: [
        { image: category.image, name: category.name },
        { image: './assets/img/categories/landscape.png', name: 'Landscape' },
        { image: './assets/img/categories/impressionism.png', name: 'Impressionism' },
        { image: './assets/img/categories/still-life.png', name: 'Still life' },
      ],
    };
  }

  return {
    image: category.image,
    correctIndex: 0,
    options: [
      { author: 'Peter Paul Rubens' },
      { author: 'Rembrandt van Rijn' },
      { author: 'Leonardo da Vinci' },
      { author: 'Hieronymus Bosch' },
    ],
  };
}

export class QuestionsPage {
  constructor(mode = 'artist', categoryId = 'portrait') {
    this.mode = mode;
    this.categoryId = categoryId;
    this.settings = loadQuizSettings();
    this.totalQuestions = 10;
    this.currentIndex = 0;
    this.answers = [];
    this.answered = false;
    this.timeLeft = this.settings.timeToAnswer;
    this.timerId = null;
    this.question = buildSampleQuestion(mode, categoryId);
  }

  render() {
    return questionsPageTemplate({
      mode: this.mode,
      question: this.question,
      currentIndex: this.currentIndex,
      total: this.totalQuestions,
      answers: this.answers,
      isTimed: this.settings.isTimed,
      timeLeft: this.timeLeft,
      totalTime: this.settings.timeToAnswer,
    });
  }

  bindEvents(root) {
    const closeBtn = root.querySelector('[data-quiz-close]');
    const optionsContainer = root.querySelector('[data-quiz-options]');
    const timerBar = root.querySelector('[data-quiz-timer-bar]');
    const timerText = root.querySelector('[data-quiz-timer-text]');

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.destroy();
        window.location.hash = `categories-${this.mode}`;
      });
    }

    if (optionsContainer) {
      optionsContainer.addEventListener('click', (event) => {
        if (this.answered) return;
        const optionBtn = event.target.closest('[data-option-index]');
        if (!optionBtn) return;

        this.answered = true;
        this.stopTimer();

        const selectedIndex = Number(optionBtn.dataset.optionIndex);
        const isCorrect = selectedIndex === this.question.correctIndex;
        const optionClass = isCorrect ? 'question-option--correct' : 'question-option--wrong';
        optionBtn.classList.add(optionClass);

        if (!isCorrect) {
          const correctBtn = optionsContainer.querySelector(
            `[data-option-index="${this.question.correctIndex}"]`
          );
          correctBtn?.classList.add('question-option--correct');
        }
      });
    }

    if (this.settings.isTimed && timerBar && timerText) {
      this.timerId = window.setInterval(() => {
        if (this.timeLeft <= 0) {
          this.stopTimer();
          this.answered = true;
          return;
        }
        this.timeLeft -= 1;
        const percent = Math.round((this.timeLeft / this.settings.timeToAnswer) * 100);
        timerBar.style.setProperty('--timer-percent', `${percent}%`);
        timerText.textContent = formatTime(this.timeLeft);
      }, 1000);
    }
  }

  stopTimer() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  destroy() {
    this.stopTimer();
  }
}
