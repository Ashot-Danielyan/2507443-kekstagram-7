const previewImageElement = document.querySelector('.img-upload__preview img');
const effectPreviewElements = document.querySelectorAll('.effects__preview');

const defaultImageSrc = previewImageElement.getAttribute('src');

let imageUrl = null;

// Освобождаем временный адрес изображения.
const revokeImageUrl = () => {
  if (imageUrl !== null) {
    URL.revokeObjectURL(imageUrl);
    imageUrl = null;
  }
};

// Показываем выбранное изображение.
const showUploadPreview = (file) => {
  revokeImageUrl();

  imageUrl = URL.createObjectURL(file);

  previewImageElement.src = imageUrl;

  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.backgroundImage = `url("${imageUrl}")`;
  });
};

// Возвращаем стандартное изображение.
const resetUploadPreview = () => {
  previewImageElement.src = defaultImageSrc;

  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.backgroundImage = '';
  });

  revokeImageUrl();
};

export { showUploadPreview, resetUploadPreview };
