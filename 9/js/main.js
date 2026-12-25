import { openBigPicture } from './big-picture.js';
import { createPhotos } from './photo-data.js';
import { renderThumbnails } from './thumbnails.js';
import './upload-form.js';

const photos = createPhotos();
window.mockPhotos = photos;
renderThumbnails(photos, openBigPicture);
