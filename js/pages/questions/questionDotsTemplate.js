export function questionDotsTemplate(total, currentIndex, answers = []) {
  return Array.from({ length: total }, (_, index) => {
    let stateClass = '';
    if (answers[index] === true) {
      stateClass = ' question-dot--correct';
    } else if (answers[index] === false) {
      stateClass = ' question-dot--wrong';
    } else if (index === currentIndex) {
      stateClass = ' question-dot--active';
    }
    return `<span class="question-dot${stateClass}"></span>`;
  }).join('');
}
