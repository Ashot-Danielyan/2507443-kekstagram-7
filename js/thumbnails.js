import { openBigPicture } from './big-picture.js';

const picturesContainerElement = document.querySelector('.pictures');

const pictureTemplateElement = document.querySelector('#picture').content.querySelector('.picture');

let thumbnailElements = [];

const createThumbnail = (photo) => {
  const pictureElement = pictureTemplateElement.cloneNode(true);

  const imageElement = pictureElement.querySelector('.picture__img');

  imageElement.src = photo.url;
  imageElement.alt = photo.description;

  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return pictureElement;
};

const clearThumbnails = () => {
  thumbnailElements.forEach((thumbnailElement) => {
    thumbnailElement.remove();
  });

  thumbnailElements = [];
};

const renderThumbnails = (photos) => {
  clearThumbnails();

  const fragment = document.createDocumentFragment();

  thumbnailElements = photos.map((photo) => {
    const thumbnailElement = createThumbnail(photo);

    fragment.appendChild(thumbnailElement);

    return thumbnailElement;
  });

  picturesContainerElement.appendChild(fragment);
};

export { renderThumbnails };
