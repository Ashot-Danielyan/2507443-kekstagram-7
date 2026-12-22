
const EFFECTS = {
  chrome: {
    filter: 'grayscale',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
  },
  sepia: {
    filter: 'sepia',
    min: 0,
    max: 1,
    step: 0.1,
    unit: '',
  },
  marvin: {
    filter: 'invert',
    min: 0,
    max: 100,
    step: 1,
    unit: '%',
  },
  phobos: {
    filter: 'blur',
    min: 0,
    max: 3,
    step: 0.1,
    unit: 'px',
  },
  heat: {
    filter: 'brightness',
    min: 1,
    max: 3,
    step: 0.1,
    unit: '',
  },
};

// Находим элементы управления эффектами.
const previewImage = document.querySelector('.img-upload__preview img');
const effectsList = document.querySelector('.effects__list');
const effectLevel = document.querySelector('.img-upload__effect-level');
const effectLevelValue = document.querySelector('.effect-level__value');
const effectSlider = document.querySelector('.effect-level__slider');
const originalEffect = document.querySelector('#effect-none');

let currentEffect = 'none';

// Создаём слайдер интенсивности эффекта.
noUiSlider.create(effectSlider, {
  range: {
    min: 0,
    max: 1,
  },
  start: 1,
  step: 0.1,
  connect: 'lower',
});

// Обновляем интенсивность эффекта.
const updateEffect = () => {
  if (currentEffect === 'none') {
    previewImage.style.filter = '';
    effectLevelValue.value = '';
    return;
  }

  const effect = EFFECTS[currentEffect];
  const value = Number(effectSlider.noUiSlider.get());

  previewImage.style.filter = `${effect.filter}(${value}${effect.unit})`;
  effectLevelValue.value = value;
};

// Устанавливаем выбранный эффект.
const setEffect = (effectName) => {
  currentEffect = effectName;

  if (currentEffect === 'none') {
    effectLevel.classList.add('hidden');
    updateEffect();
    return;
  }

  const effect = EFFECTS[currentEffect];

  effectLevel.classList.remove('hidden');

  effectSlider.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max,
    },
    step: effect.step,
    start: effect.max,
  });
};

// Обрабатываем переключение эффектов.
const onEffectsListChange = (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
};

// Возвращаем изображение к исходному состоянию.
const resetEffects = () => {
  originalEffect.checked = true;
  setEffect('none');
};

// Подключаем обработчики эффектов.
const enableEffects = () => {
  effectSlider.noUiSlider.on('update.effect', updateEffect);
  effectsList.addEventListener('change', onEffectsListChange);
};

// Отключаем обработчики эффектов.
const disableEffects = () => {
  effectSlider.noUiSlider.off('update.effect');
  effectsList.removeEventListener('change', onEffectsListChange);
};

resetEffects();

export { resetEffects, enableEffects, disableEffects };
