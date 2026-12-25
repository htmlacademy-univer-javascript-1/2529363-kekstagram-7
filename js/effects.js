const EFFECTS = {
  chrome: {
    min: 0,
    max: 1,
    step: 0.1,
    filter: 'grayscale',
    unit: ''
  },
  sepia: {
    min: 0,
    max: 1,
    step: 0.1,
    filter: 'sepia',
    unit: ''
  },
  marvin: {
    min: 0,
    max: 100,
    step: 1,
    filter: 'invert',
    unit: '%'
  },
  phobos: {
    min: 0,
    max: 3,
    step: 0.1,
    filter: 'blur',
    unit: 'px'
  },
  heat: {
    min: 1,
    max: 3,
    step: 0.1,
    filter: 'brightness',
    unit: ''
  }
};

const effectsList = document.querySelector('.effects__list');
const originalEffect = document.querySelector('#effect-none');
const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectLevelValue = document.querySelector('.effect-level__value');
const previewImage = document.querySelector('.img-upload__preview img');

let currentEffect = 'none';

noUiSlider.create(effectLevelSlider, {
  range: {
    min: 0,
    max: 1
  },
  start: 1,
  step: 0.1,
  connect: 'lower'
});

effectLevelSlider.noUiSlider.on('update', () => {
  if (currentEffect === 'none') {
    return;
  }

  const value = Number(effectLevelSlider.noUiSlider.get());
  const effect = EFFECTS[currentEffect];
  effectLevelValue.value = value;
  previewImage.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

const applyEffect = (effectName) => {
  currentEffect = effectName;

  if (effectName === 'none') {
    effectLevelContainer.classList.add('hidden');
    effectLevelValue.value = '';
    previewImage.style.filter = '';
    return;
  }

  const effect = EFFECTS[effectName];
  effectLevelContainer.classList.remove('hidden');
  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: effect.min,
      max: effect.max
    },
    start: effect.max,
    step: effect.step
  });
};

effectsList.addEventListener('change', (event) => {
  if (event.target.matches('.effects__radio')) {
    applyEffect(event.target.value);
  }
});

const resetEffects = () => {
  originalEffect.checked = true;
  applyEffect('none');
};

resetEffects();

export { resetEffects };
