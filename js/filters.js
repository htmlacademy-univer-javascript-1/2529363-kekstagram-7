import { getRandomInteger } from './random.js';

const RANDOM_PHOTO_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';

const getRandomPhotos = (photos) => {
  const shuffled = photos.slice();
  const count = Math.min(shuffled.length, RANDOM_PHOTO_COUNT);

  for (let index = 0; index < count; index++) {
    const randomIndex = getRandomInteger(index, shuffled.length - 1);
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled.slice(0, count);
};

const getFilteredPhotos = (photos, filterId) => {
  switch (filterId) {
    case 'filter-random':
      return getRandomPhotos(photos);
    case 'filter-discussed':
      return photos.slice().sort((first, second) => second.comments.length - first.comments.length);
    default:
      return photos;
  }
};

const initFilters = (photos, render) => {
  const filters = document.querySelector('.img-filters');
  let activeButton = filters.querySelector(`.${ACTIVE_CLASS}`);
  let timeoutId;

  filters.classList.remove('img-filters--inactive');
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('.img-filters__button');

    if (!button || button === activeButton) {
      return;
    }

    activeButton.classList.remove(ACTIVE_CLASS);
    button.classList.add(ACTIVE_CLASS);
    activeButton = button;

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => render(getFilteredPhotos(photos, button.id)), RENDER_DELAY);
  });
};

export { initFilters };
