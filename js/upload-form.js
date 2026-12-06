import { initValidation } from './validation.js';
import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';

// Находим форму и её элементы.
const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const uploadCancel = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

// Инициализируем валидацию формы.
const pristine = initValidation(uploadForm);

// Закрываем форму редактирования изображения.
const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');

  uploadForm.reset();
  uploadInput.value = '';
  pristine.reset();

  resetScale();
  resetEffects();

  document.removeEventListener('keydown', onDocumentKeydown);
};

// Обрабатываем нажатие клавиши Escape.
function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeUploadForm();
  }
}

// Не закрываем форму при нажатии Escape в текстовых полях.
const onTextFieldKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
};

// Открываем форму редактирования изображения.
const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};

// Открываем форму после выбора изображения.
const onUploadInputChange = () => {
  if (uploadInput.files.length > 0) {
    openUploadForm();
  }
};

// Закрываем форму при нажатии на крестик.
const onUploadCancelClick = (evt) => {
  evt.preventDefault();
  closeUploadForm();
};

// Проверяем данные перед отправкой формы.
const onUploadFormSubmit = (evt) => {
  const isValid = pristine.validate();

  if (!isValid) {
    evt.preventDefault();
  }
};

uploadInput.addEventListener('change', onUploadInputChange);
uploadCancel.addEventListener('click', onUploadCancelClick);

hashtagsInput.addEventListener('keydown', onTextFieldKeydown);
descriptionInput.addEventListener('keydown', onTextFieldKeydown);

uploadForm.addEventListener('submit', onUploadFormSubmit);
