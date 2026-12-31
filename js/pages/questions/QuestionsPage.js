import { CategoriesService } from '../../services/categoriesService.js';
import { PaintingsService } from '../../services/paintingsService.js';
import { StorageService } from '../../services/storageService.js';
import { SoundService } from '../../services/soundService.js';
import { quitModalTemplate } from '../../components/modals/quitModalTemplate.js';
import { answerModalTemplate } from '../../components/modals/answerModalTemplate.js';
import { resultModalTemplate } from '../../components/modals/resultModalTemplate.js';
import { grandResultModalTemplate } from '../../components/modals/grandResultModalTemplate.js';
import { gameOverModalTemplate } from '../../components/modals/gameOverModalTemplate.js';
import { questionsPageTemplate } from './questionsPageTemplate.js';

function formatTime(seconds) {
  const safeSeconds = seconds > 0 ? seconds : 0;
  const mins = Math.floor(safeSeconds / 60);
  const rem = safeSeconds % 60;
  const secs = rem < 10 ? `0${rem}` : `${rem}`;
  return `${mins}:${secs}`;
}

export class QuestionsPage {
  constructor(mode = 'artist', categoryId = 'portrait') {
    this.mode = mode;
    this.categoryId = categoryId;
    this.categoriesService = new CategoriesService();
    this.paintingsService = new PaintingsService();
    this.storageService = new StorageService();
    this.soundService = new SoundService();
    this.storageService.saveLastMode(mode);

    this.settings = this.storageService.getSettings();
    this.questions = this.paintingsService.generateQuestions(categoryId);
    this.totalQuestions = this.questions.length;
    this.currentIndex = 0;
    this.answers = [];
    this.paintingResults = [];
    this.answered = false;
    this.timeLeft = this.settings.timeToAnswer;
    this.timerId = null;
    this.feedbackTimeoutId = null;
  }

  render() {
    const currentQuestion = this.questions[this.currentIndex];
    return questionsPageTemplate({
      mode: this.mode,
      question: currentQuestion,
      currentIndex: this.currentIndex,
      total: this.totalQuestions,
      answers: this.answers,
      isTimed: this.settings.isTimed,
      timeLeft: this.timeLeft,
      totalTime: this.settings.timeToAnswer,
    });
  }

  rerender(root) {
    this.stopTimer();
    root.innerHTML = '';
    root.insertAdjacentHTML('beforeend', this.render());
    this.bindEvents(root);
  }

  bindEvents(root) {
    const closeBtn = root.querySelector('[data-quiz-close]');
    const optionsContainer = root.querySelector('[data-quiz-options]');
    const modalRoot = root.querySelector('[data-modal-root]');

    if (closeBtn && modalRoot) {
      closeBtn.addEventListener('click', () => {
        this.openQuitModal(root, modalRoot);
      });
    }

    if (optionsContainer && modalRoot) {
      optionsContainer.addEventListener('click', (event) => {
        if (this.answered) {
          return;
        }
        const optionBtn = event.target.closest('[data-option-index]');
        if (!optionBtn) {
          return;
        }

        const selectedIndex = Number(optionBtn.dataset.optionIndex);
        this.handleAnswer(root, optionsContainer, modalRoot, selectedIndex);
      });
    }

    this.startTimer(root, modalRoot);
  }

  startTimer(root, modalRoot) {
    const timerBar = root.querySelector('[data-quiz-timer-bar]');
    const timerText = root.querySelector('[data-quiz-timer-text]');
    if (!this.settings.isTimed || !timerBar || !timerText) {
      return;
    }

    this.stopTimer();
    this.timerId = window.setInterval(() => {
      if (this.timeLeft <= 0) {
        this.stopTimer();
        if (!this.answered) {
          this.handleTimeout(root, modalRoot);
        }
        return;
      }

      this.timeLeft -= 1;
      const percent = Math.round((this.timeLeft / this.settings.timeToAnswer) * 100);
      timerBar.style.setProperty('--timer-percent', `${percent}%`);
      timerText.textContent = formatTime(this.timeLeft);
    }, 1000);
  }

  handleAnswer(root, optionsContainer, modalRoot, selectedIndex) {
    this.answered = true;
    this.stopTimer();

    const question = this.questions[this.currentIndex];
    const isCorrect = selectedIndex === question.correctIndex;
    const optionBtn = optionsContainer.querySelector(`[data-option-index="${selectedIndex}"]`);

    if (optionBtn) {
      optionBtn.classList.add(isCorrect ? 'question-option--correct' : 'question-option--wrong');
    }

    if (!isCorrect) {
      const correctBtn = optionsContainer.querySelector(
        `[data-option-index="${question.correctIndex}"]`
      );
      if (correctBtn) {
        correctBtn.classList.add('question-option--correct');
      }
    }

    this.recordAnswer(isCorrect);
    this.feedbackTimeoutId = window.setTimeout(() => {
      this.openAnswerModal(root, modalRoot, isCorrect);
    }, 300);
  }

  handleTimeout(root, modalRoot) {
    this.answered = true;
    const question = this.questions[this.currentIndex];
    const optionsContainer = root.querySelector('[data-quiz-options]');

    if (optionsContainer) {
      const correctBtn = optionsContainer.querySelector(
        `[data-option-index="${question.correctIndex}"]`
      );
      if (correctBtn) {
        correctBtn.classList.add('question-option--correct');
      }
    }

    this.recordAnswer(false);
    this.openAnswerModal(root, modalRoot, false);
  }

  recordAnswer(isCorrect) {
    this.answers[this.currentIndex] = isCorrect;
    const painting = this.questions[this.currentIndex].painting;
    this.paintingResults.push({
      id: painting.id,
      name: painting.name,
      author: painting.author,
      year: painting.year,
      image: painting.image,
      isCorrect,
    });
    this.storageService.savePaintingResult(this.mode, painting, isCorrect);

    if (isCorrect) {
      this.soundService.playCorrect();
    } else {
      this.soundService.playWrong();
    }
  }

  openAnswerModal(root, modalRoot, isCorrect) {
    const painting = this.questions[this.currentIndex].painting;
    modalRoot.innerHTML = answerModalTemplate({
      isCorrect,
      image: painting.image,
      name: painting.name,
      author: painting.author,
      year: painting.year,
    });

    const nextBtn = modalRoot.querySelector('[data-modal-action="next"]');
    if (!nextBtn) {
      return;
    }

    nextBtn.addEventListener('click', () => {
      modalRoot.innerHTML = '';
      if (this.currentIndex + 1 < this.totalQuestions) {
        this.currentIndex += 1;
        this.answered = false;
        this.timeLeft = this.settings.timeToAnswer;
        this.rerender(root);
        return;
      }

      this.finishRound(root, modalRoot);
    });
  }

  countScore() {
    return this.answers.filter((answer) => answer === true).length;
  }

  finishRound(root, modalRoot) {
    const score = this.countScore();
    this.storageService.saveRoundResult(this.mode, this.categoryId, score);
    this.storageService.savePaintingResults(this.mode, this.paintingResults);

    if (score === 0) {
      this.soundService.playLose();
      modalRoot.innerHTML = gameOverModalTemplate();
      modalRoot.addEventListener('click', (event) => {
        const actionBtn = event.target.closest('[data-modal-action]');
        if (!actionBtn) {
          return;
        }
        const action = actionBtn.dataset.modalAction;
        if (action === 'no') {
          this.destroy();
          window.location.hash = `categories-${this.mode}`;
        } else if (action === 'yes') {
          this.restartRound(root);
        }
      });
      return;
    }

    this.soundService.playWin();
    const allCategories = this.categoriesService.getCategories();

    if (this.storageService.isGrandResult(this.mode, allCategories)) {
      modalRoot.innerHTML = grandResultModalTemplate({
        score,
        total: this.totalQuestions,
      });
      modalRoot.addEventListener('click', (event) => {
        const actionBtn = event.target.closest('[data-modal-action]');
        if (!actionBtn) {
          return;
        }
        const action = actionBtn.dataset.modalAction;
        this.destroy();
        window.location.hash = action === 'home' ? 'home' : `categories-${this.mode}`;
      });
      return;
    }

    modalRoot.innerHTML = resultModalTemplate({
      score,
      total: this.totalQuestions,
    });
    modalRoot.addEventListener('click', (event) => {
      const actionBtn = event.target.closest('[data-modal-action]');
      if (!actionBtn) {
        return;
      }
      const action = actionBtn.dataset.modalAction;
      this.destroy();
      if (action === 'home') {
        window.location.hash = 'home';
      } else if (action === 'next-quiz') {
        const nextCategory = this.categoriesService.getNextCategory(this.categoryId);
        window.location.hash = `quiz-${this.mode}-${nextCategory.id}`;
      }
    });
  }

  restartRound(root) {
    this.questions = this.paintingsService.generateQuestions(this.categoryId);
    this.currentIndex = 0;
    this.answers = [];
    this.paintingResults = [];
    this.answered = false;
    this.timeLeft = this.settings.timeToAnswer;
    this.rerender(root);
  }

  openQuitModal(root, modalRoot) {
    this.stopTimer();
    modalRoot.innerHTML = quitModalTemplate();

    const handleQuitClick = (event) => {
      const actionBtn = event.target.closest('[data-modal-action]');
      if (!actionBtn) {
        return;
      }
      const action = actionBtn.dataset.modalAction;

      if (action === 'cancel') {
        modalRoot.innerHTML = '';
        modalRoot.removeEventListener('click', handleQuitClick);
        if (!this.answered) {
          this.startTimer(root, modalRoot);
        }
      } else if (action === 'confirm') {
        this.destroy();
        window.location.hash = `categories-${this.mode}`;
      }
    };

    modalRoot.addEventListener('click', handleQuitClick);
  }

  stopTimer() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  destroy() {
    this.stopTimer();
    if (this.feedbackTimeoutId !== null) {
      window.clearTimeout(this.feedbackTimeoutId);
      this.feedbackTimeoutId = null;
    }
  }
}
