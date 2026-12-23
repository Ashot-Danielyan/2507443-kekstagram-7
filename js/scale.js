const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;

// Находим элементы управления масштабом.
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const scaleInput = document.querySelector('.scale__control--value');
const previewImage = document.querySelector('.img-upload__preview img');

// Устанавливаем масштаб изображения.
const scaleImage = (value) => {
  scaleInput.value = `${value}%`;
  previewImage.style.transform = `scale(${value / 100})`;
};

// Уменьшаем масштаб изображения.
const onSmallerButtonClick = () => {
  const currentScale = parseInt(scaleInput.value, 10);
  const newScale = Math.max(currentScale - SCALE_STEP, MIN_SCALE);

  scaleImage(newScale);
};

// Увеличиваем масштаб изображения.
const onBiggerButtonClick = () => {
  const currentScale = parseInt(scaleInput.value, 10);
  const newScale = Math.min(currentScale + SCALE_STEP, MAX_SCALE);

  scaleImage(newScale);
};

// Возвращаем исходный масштаб.
const resetScale = () => {
  scaleImage(DEFAULT_SCALE);
};

// Подключаем обработчики масштабирования.
const enableScale = () => {
  smallerButton.addEventListener('click', onSmallerButtonClick);
  biggerButton.addEventListener('click', onBiggerButtonClick);
};

// Отключаем обработчики масштабирования.
const disableScale = () => {
  smallerButton.removeEventListener('click', onSmallerButtonClick);
  biggerButton.removeEventListener('click', onBiggerButtonClick);
};

resetScale();

export { resetScale, enableScale, disableScale };
