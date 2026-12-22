import { initValidation } from './validation.js';
import { resetScale, enableScale, disableScale } from './scale.js';
import { resetEffects, enableEffects, disableEffects } from './effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage, isMessageOpen } from './messages.js';
import { isEscapeKey } from './util.js';
import { showUploadPreview, resetUploadPreview } from './upload-preview.js';

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Публикую...',
};

// Находим форму и её элементы.
const uploadFormElement = document.querySelector('.img-upload__form');
const uploadInputElement = uploadFormElement.querySelector('.img-upload__input');
const uploadOverlayElement = uploadFormElement.querySelector('.img-upload__overlay');
const uploadCancelElement = uploadFormElement.querySelector('.img-upload__cancel');
const hashtagsInputElement = uploadFormElement.querySelector('.text__hashtags');
const descriptionInputElement = uploadFormElement.querySelector('.text__description');
const submitButtonElement = uploadFormElement.querySelector('.img-upload__submit');

// Инициализируем валидацию формы.
const pristine = initValidation(uploadFormElement);
let isSubmitting = false;

// Блокируем кнопку на время отправки.
const blockSubmitButton = () => {
  isSubmitting = true;
  submitButtonElement.disabled = true;
  submitButtonElement.textContent = SubmitButtonText.SENDING;
  uploadCancelElement.disabled = true;
};

// Разблокируем кнопку после завершения запроса.
const unblockSubmitButton = () => {
  isSubmitting = false;
  submitButtonElement.disabled = false;
  submitButtonElement.textContent = SubmitButtonText.IDLE;
  uploadCancelElement.disabled = false;
};

// Возвращаем форму в исходное состояние.
const resetUploadForm = () => {
  uploadFormElement.reset();
  pristine.reset();

  resetScale();
  resetEffects();
  resetUploadPreview();
};

// Закрываем форму редактирования изображения.
const closeUploadForm = () => {
  uploadOverlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  uploadCancelElement.removeEventListener('click', onUploadCancelClick);
  uploadFormElement.removeEventListener('submit', onUploadFormSubmit);

  disableScale();
  disableEffects();

  resetUploadForm();
};

// Обрабатываем нажатие клавиши Escape.
function onDocumentKeydown(evt) {
  if (!isEscapeKey(evt) || isSubmitting || isMessageOpen()) {
    return;
  }

  if (
    document.activeElement === hashtagsInputElement ||
    document.activeElement === descriptionInputElement
  ) {
    return;
  }
  evt.preventDefault();
  closeUploadForm();
}

// Открываем форму редактирования изображения.
const openUploadForm = () => {
  uploadOverlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
  uploadCancelElement.addEventListener('click', onUploadCancelClick);
  uploadFormElement.addEventListener('submit', onUploadFormSubmit);

  enableScale();
  enableEffects();
};

// Открываем форму после выбора изображения.
const onUploadInputChange = () => {
  if (uploadInputElement.files.length > 0) {
    showUploadPreview(uploadInputElement.files[0]);
    openUploadForm();
  }
};

// Закрываем форму при нажатии на крестик.
function onUploadCancelClick(evt) {
  evt.preventDefault();
  if (!isSubmitting && !isMessageOpen()) {
    closeUploadForm();
  }
}

// Отправляем данные формы на сервер.
async function onUploadFormSubmit(evt) {
  evt.preventDefault();

  if (isSubmitting || !pristine.validate() || isMessageOpen()) {
    return;
  }

  const formData = new FormData(uploadFormElement);

  blockSubmitButton();

  try {
    await sendData(formData);
  } catch (error) {
    showErrorMessage();
    return;
  } finally {
    unblockSubmitButton();
  }

  closeUploadForm();
  showSuccessMessage();
}

uploadInputElement.addEventListener('change', onUploadInputChange);
