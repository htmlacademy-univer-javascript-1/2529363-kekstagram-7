import { sendData } from './api.js';
import { resetEffects } from './effects.js';
import { showErrorMessage, showSuccessMessage } from './messages.js';
import { resetScale } from './scale.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;

const uploadForm = document.querySelector('.img-upload__form');
const fileChooser = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const closeButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const previewImage = uploadOverlay.querySelector('.img-upload__preview img');
const effectPreviews = uploadOverlay.querySelectorAll('.effects__preview');
const defaultPreviewSrc = previewImage.getAttribute('src');

let previewUrl;

const resetPreview = () => {
  if (!previewUrl) {
    return;
  }

  previewImage.src = defaultPreviewSrc;
  effectPreviews.forEach((preview) => preview.style.removeProperty('background-image'));
  URL.revokeObjectURL(previewUrl);
  previewUrl = undefined;
};

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--error',
  successClass: 'img-upload__field-wrapper--success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__field-wrapper__error'
});

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const hasValidHashtags = (value) => getHashtags(value).every((hashtag) => HASHTAG_PATTERN.test(hashtag));
const hasValidHashtagCount = (value) => getHashtags(value).length <= MAX_HASHTAG_COUNT;
const hasUniqueHashtags = (value) => {
  const hashtags = getHashtags(value).map((hashtag) => hashtag.toLowerCase());
  return hashtags.length === new Set(hashtags).size;
};

pristine.addValidator(hashtagsInput, hasValidHashtags, 'Хэш-тег должен начинаться с #, содержать только буквы и цифры и быть не длиннее 20 символов');
pristine.addValidator(hashtagsInput, hasValidHashtagCount, `Нельзя указать больше ${MAX_HASHTAG_COUNT} хэш-тегов`);
pristine.addValidator(hashtagsInput, hasUniqueHashtags, 'Хэш-теги не должны повторяться');
pristine.addValidator(descriptionInput, (value) => value.length <= MAX_COMMENT_LENGTH, `Длина комментария не может превышать ${MAX_COMMENT_LENGTH} символов`);

const isTextFieldFocused = () => document.activeElement === hashtagsInput || document.activeElement === descriptionInput;

function onDocumentKeydown(event) {
  const isMessageShown = document.querySelector('.error, .success');

  if (event.key === 'Escape' && !isTextFieldFocused() && !isMessageShown) {
    event.preventDefault();
    closeUploadForm();
  }
}

function openUploadForm() {
  const [file] = fileChooser.files;

  if (!file) {
    return;
  }

  resetPreview();
  previewUrl = URL.createObjectURL(file);
  previewImage.src = previewUrl;
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${previewUrl}")`;
  });

  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
}

function closeUploadForm() {
  uploadForm.reset();
  resetPreview();
  resetScale();
  resetEffects();
  pristine.reset();
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

fileChooser.addEventListener('change', openUploadForm);
closeButton.addEventListener('click', closeUploadForm);
uploadForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButton.disabled = true;

  try {
    await sendData(new FormData(event.target));
    closeUploadForm();
    showSuccessMessage();
  } catch (error) {
    showErrorMessage(error);
  } finally {
    submitButton.disabled = false;
  }
});
