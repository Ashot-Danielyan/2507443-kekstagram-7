import { isEscapeKey } from './util.js';

const ALERT_SHOW_TIME = 5000;

const successTemplateElement = document.querySelector('#success')
  .content.querySelector('.success');

const errorTemplateElement = document.querySelector('#error')
  .content.querySelector('.error');

let currentMessageElement = null;
let messageButtonElement = null;
let previousActiveElement = null;

// Закрываем текущее сообщение.
const closeMessage = () => {
  messageButtonElement.removeEventListener('click', onMessageButtonClick);
  currentMessageElement.removeEventListener('click', onMessageClick);
  document.removeEventListener('keydown', onMessageKeydown, true);

  currentMessageElement.remove();

  currentMessageElement = null;
  messageButtonElement = null;

  if (previousActiveElement) {
    previousActiveElement.focus();
    previousActiveElement = null;
  }
};

// Закрываем сообщение при нажатии на кнопку.
function onMessageButtonClick() {
  closeMessage();
}

// Закрываем сообщение при клике за пределами блока.
function onMessageClick(evt) {
  if (evt.target === currentMessageElement) {
    closeMessage();
  }
}

// Закрываем сообщение при нажатии Escape.
function onMessageKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    evt.stopPropagation();

    closeMessage();
  }
}

// Проверяем наличие открытого сообщения.
const isMessageOpen = () => currentMessageElement !== null;

// Создаём и показываем сообщение.
const showMessage = (templateElement, buttonSelector) => {
  if (isMessageOpen()) {
    closeMessage();
  }

  previousActiveElement = document.activeElement;

  currentMessageElement = templateElement.cloneNode(true);
  messageButtonElement = currentMessageElement.querySelector(buttonSelector);

  document.body.appendChild(currentMessageElement);

  messageButtonElement.addEventListener('click', onMessageButtonClick);
  currentMessageElement.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onMessageKeydown, true);

  messageButtonElement.focus();
};

// Показываем сообщение об успешной отправке.
const showSuccessMessage = () => {
  showMessage(successTemplateElement, '.success__button');
};

// Показываем сообщение об ошибке отправки.
const showErrorMessage = () => {
  showMessage(errorTemplateElement, '.error__button');
};

// Показываем ошибку получения фотографий.
const showDataError = () => {
  const alertElement = document.createElement('div');

  alertElement.classList.add('data-error');
  alertElement.setAttribute('role', 'alert');
  alertElement.textContent =
    'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

  document.body.appendChild(alertElement);

  setTimeout(() => {
    alertElement.remove();
  }, ALERT_SHOW_TIME);
};

export {
  showSuccessMessage,
  showErrorMessage,
  showDataError,
  isMessageOpen
};
