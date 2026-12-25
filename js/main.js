import { getData } from './api.js';
import { openBigPicture } from './big-picture.js';
import { showDataError } from './messages.js';
import { renderThumbnails } from './thumbnails.js';
import './upload-form.js';

getData()
  .then((photos) => renderThumbnails(photos, openBigPicture))
  .catch(showDataError);
