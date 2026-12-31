import { footerTemplate } from '../../components/footer/footerTemplate.js';
import { questionDotsTemplate } from './questionDotsTemplate.js';
import { questionOptionsTemplate } from './questionOptionsTemplate.js';

function formatTime(seconds) {
  const safeSeconds = Math.max(0, seconds);
  const mins = Math.floor(safeSeconds / 60);
  const secs = String(safeSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export function questionsPageTemplate({
  mode,
  question,
  currentIndex,
  total,
  answers,
  isTimed,
  timeLeft,
  totalTime,
}) {
  const { painting, options } = question;
  const timerPercent = totalTime > 0 ? Math.round((timeLeft / totalTime) * 100) : 0;
  const promptText =
    mode === 'pictures'
      ? `Which is ${painting.author} picture?`
      : 'Who is the author of this picture?';

  const timerHtml = isTimed
    ? `
      <div class="questions-timer-track">
        <div
          class="questions-timer-fill"
          data-quiz-timer-bar
          style="--timer-percent: ${timerPercent}%"
        ></div>
      </div>
      <span class="questions-timer-text" data-quiz-timer-text>${formatTime(timeLeft)}</span>`
    : '';

  const dotsHtml = questionDotsTemplate(total, currentIndex, answers);
  const artworkHtml =
    mode === 'artist'
      ? `
        <div class="questions-artwork-card">
          <img
            class="questions-artwork-img"
            src="${painting.image}"
            alt="Painting"
            data-artwork-img
          >
          <div class="questions-dots" data-quiz-dots>
            ${dotsHtml}
          </div>
        </div>`
      : `
        <div class="questions-dots questions-dots--standalone" data-quiz-dots>
          ${dotsHtml}
        </div>`;

  return `
    <main class="main questions" data-questions-mode="${mode}">
      <header class="questions-header">
        <button class="questions-close-btn" type="button" data-quiz-close>
          <img class="questions-close-icon" src="./assets/svg/close.svg" alt="" width="24" height="24">
        </button>
        ${timerHtml}
      </header>

      <section class="questions-content">
        <h1 class="questions-title">${promptText}</h1>
        ${artworkHtml}
        ${questionOptionsTemplate(mode, options)}
      </section>

      ${footerTemplate()}
      <div data-modal-root></div>
    </main>
  `;
}
