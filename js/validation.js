const MAX_HASHTAGS_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]{1,19}$/u;

// Преобразуем строку хэштегов в массив.
const getHashtags = (value) => {
  const trimmedValue = value.trim();

  if (trimmedValue === '') {
    return [];
  }

  return trimmedValue.toLowerCase().split(/\s+/);
};

// Проверяем формат каждого хэштега.
const isHashtagsValid = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.every((hashtag) => HASHTAG_PATTERN.test(hashtag));
};

// Проверяем количество хэштегов.
const isHashtagsCountValid = (value) => {
  const hashtags = getHashtags(value);

  return hashtags.length <= MAX_HASHTAGS_COUNT;
};

// Проверяем отсутствие повторяющихся хэштегов.
const isHashtagsUnique = (value) => {
  const hashtags = getHashtags(value);
  const uniqueHashtags = new Set(hashtags);

  return uniqueHashtags.size === hashtags.length;
};

// Проверяем длину комментария.
const isCommentLengthValid = (value) =>
  value.length <= MAX_COMMENT_LENGTH;

// Настраиваем валидацию формы.
const initValidation = (form) => {
  const hashtagsInput = form.querySelector('.text__hashtags');
  const descriptionInput = form.querySelector('.text__description');

  const pristine = new Pristine(form, {
    classTo: 'img-upload__field-wrapper',
    errorClass: 'img-upload__field-wrapper--invalid',
    successClass: 'img-upload__field-wrapper--valid',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextTag: 'div',
    errorTextClass: 'img-upload__field-error',
  });

  pristine.addValidator(
    hashtagsInput,
    isHashtagsValid,
    'Хэштег должен начинаться с # и содержать от 1 до 19 букв или цифр',
    3,
    true
  );

  pristine.addValidator(
    hashtagsInput,
    isHashtagsCountValid,
    'Нельзя указать больше пяти хэштегов',
    2,
    true
  );

  pristine.addValidator(
    hashtagsInput,
    isHashtagsUnique,
    'Хэштеги не должны повторяться',
    1,
    true
  );

  pristine.addValidator(
    descriptionInput,
    isCommentLengthValid,
    'Комментарий не должен быть длиннее 140 символов'
  );

  return pristine;
};

export { initValidation };
