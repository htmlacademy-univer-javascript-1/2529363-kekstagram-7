const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;

const scaleControl = document.querySelector('.scale__control--value');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const previewImage = document.querySelector('.img-upload__preview img');

const setScale = (value) => {
  scaleControl.value = `${value}%`;
  previewImage.style.transform = `scale(${value / 100})`;
};

const getScale = () => parseInt(scaleControl.value, 10);

smallerButton.addEventListener('click', () => {
  setScale(Math.max(getScale() - SCALE_STEP, MIN_SCALE));
});

biggerButton.addEventListener('click', () => {
  setScale(Math.min(getScale() + SCALE_STEP, MAX_SCALE));
});

const resetScale = () => setScale(MAX_SCALE);

resetScale();

export { resetScale };
