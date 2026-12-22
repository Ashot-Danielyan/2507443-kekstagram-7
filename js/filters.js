import { getRandomInteger, debounce } from './util.js';
import { renderThumbnails } from './thumbnails.js';

const RANDOM_PHOTOS_COUNT = 10;

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersElement = document.querySelector('.img-filters');
const filtersFormElement = filtersElement.querySelector('.img-filters__form');

let activeFilterElement = filtersFormElement.querySelector(
  '.img-filters__button--active'
);

// Получаем случайные неповторяющиеся фотографии.
const getRandomPhotos = (photos) => {
  const availablePhotos = photos.slice();
  const randomPhotos = [];

  const photosCount = Math.min(
    RANDOM_PHOTOS_COUNT,
    availablePhotos.length
  );

  for (let i = 0; i < photosCount; i++) {
    const randomIndex = getRandomInteger(0, availablePhotos.length - 1);
    const [photo] = availablePhotos.splice(randomIndex, 1);

    randomPhotos.push(photo);
  }

  return randomPhotos;
};

// Сравниваем фотографии по количеству комментариев.
const comparePhotos = (firstPhoto, secondPhoto) =>
  secondPhoto.comments.length - firstPhoto.comments.length;

// Получаем фотографии для выбранного фильтра.
const getFilteredPhotos = (photos, filter) => {
  switch (filter) {
    case Filter.RANDOM:
      return getRandomPhotos(photos);

    case Filter.DISCUSSED:
      return photos.slice().sort(comparePhotos);

    default:
      return photos;
  }
};

// Изменяем активную кнопку фильтра.
const setActiveFilter = (filterElement) => {
  activeFilterElement.classList.remove('img-filters__button--active');
  filterElement.classList.add('img-filters__button--active');

  activeFilterElement = filterElement;
};

// Инициализируем фильтры фотографий.
const initFilters = (photos) => {
  const renderFilteredPhotos = debounce((filter) => {
    renderThumbnails(getFilteredPhotos(photos, filter));
  });

  const onFiltersFormClick = (evt) => {
    const filterElement = evt.target.closest('.img-filters__button');

    if (!filterElement || filterElement === activeFilterElement) {
      return;
    }

    setActiveFilter(filterElement);

    renderFilteredPhotos(filterElement.id);
  };

  filtersFormElement.addEventListener('click', onFiltersFormClick);

  filtersElement.classList.remove('img-filters--inactive');
};

export { initFilters };
