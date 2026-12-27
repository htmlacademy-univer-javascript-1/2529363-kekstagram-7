import { getData } from './api.js';
import { openBigPicture } from './big-picture.js';
import { initFilters } from './filters.js';
import { showDataError } from './messages.js';
import { renderThumbnails } from './thumbnails.js';
import './upload-form.js';

getData()
  .then((photos) => {
    const render = (filteredPhotos) => renderThumbnails(filteredPhotos, openBigPicture);
    render(photos);
    initFilters(photos, render);
  })
  .catch(showDataError);
