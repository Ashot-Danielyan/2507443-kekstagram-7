const DEBOUNCE_DELAY = 500;

// Возвращает случайное целое число
const getRandomInteger = (min, max) => {
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));

  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
};

// Проверяем нажатие клавиши Escape
const isEscapeKey = (evt) => evt.key === 'Escape';

function debounce(callback, timeoutDelay = DEBOUNCE_DELAY) {
  let timeoutId;

  return (...rest) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(
      () => callback.apply(this, rest),
      timeoutDelay
    );
  };
}

export {
  getRandomInteger,
  isEscapeKey,
  debounce
};
