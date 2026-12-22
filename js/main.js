import { getData } from './api.js';
import { renderThumbnails } from './thumbnails.js';
import { showDataError } from './messages.js';
import { initFilters } from './filters.js';
import './upload-form.js';

// Получаем и отрисовываем фотографии с сервера.
getData()
  .then((photos) => {
    renderThumbnails(photos);
    initFilters(photos);
  })
  .catch(() => {
    showDataError();
  });
