export class Utils {
  static formatTime(seconds) {
    const sec = seconds > 0 ? seconds : 0;
    const mins = Math.floor(sec / 60);
    const num = sec % 60;
    const secs = num < 10 ? `0${num}` : `${num}`;
    return `${mins}:${secs}`;
  }

  static shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      const temp = copy[i];
      copy[i] = copy[randomIndex];
      copy[randomIndex] = temp;
    }
    return copy;
  }

  static buildPageItems(currentPage, totalPages) {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    const items = [1];

    if (currentPage > 3) {
      items.push('...');
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    if (currentPage <= 3) {
      for (let page = 2; page <= 4; page += 1) {
        items.push(page);
      }
    } else if (currentPage >= totalPages - 2) {
      for (let page = totalPages - 3; page <= totalPages - 1; page += 1) {
        items.push(page);
      }
    } else {
      for (let page = start; page <= end; page += 1) {
        items.push(page);
      }
    }

    if (currentPage < totalPages - 2) {
      items.push('...');
    }

    items.push(totalPages);
    return items;
  }
}
