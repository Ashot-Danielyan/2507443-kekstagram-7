import { isEscapeKey } from './util.js';

// Находим окно полноразмерной фотографии.
const bigPicture = document.querySelector('.big-picture');

const COMMENTS_PER_PORTION = 5;

// Находим элементы внутри окна.
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const socialCaption = bigPicture.querySelector('.social__caption');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCommentCount = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

// Комментарии текущей фотографии.
let currentComments = [];

// Количество уже показанных комментариев.
let shownCommentsCount = 0;

// Создаём DOM-элемент одного комментария.
const createComment = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatar = document.createElement('img');
  avatar.classList.add('social__picture');
  avatar.src = comment.avatar;
  avatar.alt = comment.name;
  avatar.width = 35;
  avatar.height = 35;

  const commentText = document.createElement('p');
  commentText.classList.add('social__text');
  commentText.textContent = comment.message;

  commentElement.appendChild(avatar);
  commentElement.appendChild(commentText);

  return commentElement;
};

// Отрисовываем следующую порцию комментариев.
const renderComments = () => {
  const nextComments = currentComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_PER_PORTION
  );

  const fragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    fragment.appendChild(createComment(comment));
  });

  socialComments.appendChild(fragment);

  shownCommentsCount += nextComments.length;

  socialCommentCount.firstChild.textContent = `${shownCommentsCount} из `;
  commentsCount.textContent = currentComments.length;

  if (shownCommentsCount >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
};

// Добавляем следующую порцию по нажатию на кнопку.
const onCommentsLoaderClick = () => {
  renderComments();
};

// Закрываем окно полноразмерной фотографии.
const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  commentsLoader.removeEventListener('click', onCommentsLoaderClick);

  currentComments = [];
  shownCommentsCount = 0;
  socialComments.textContent = '';
};

// Обрабатываем нажатие клавиши Escape.
function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}

// Закрываем окно при нажатии на крестик.
closeButton.addEventListener('click', closeBigPicture);

// Открываем полноразмерную фотографию.
const openBigPicture = (photo) => {
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;

  likesCount.textContent = photo.likes;
  socialCaption.textContent = photo.description;

  currentComments = photo.comments;
  shownCommentsCount = 0;
  socialComments.textContent = '';

  socialCommentCount.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  renderComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
  commentsLoader.addEventListener('click', onCommentsLoaderClick);
};

export { openBigPicture };
