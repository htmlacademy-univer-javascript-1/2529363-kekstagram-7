const ALERT_SHOW_TIME = 5000;

const showDataError = () => {
  const alertContainer = document.createElement('div');
  alertContainer.classList.add('data-error');
  alertContainer.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';
  document.body.append(alertContainer);

  setTimeout(() => alertContainer.remove(), ALERT_SHOW_TIME);
};

const showMessage = (templateId) => {
  const message = document.querySelector(templateId).content.querySelector('section').cloneNode(true);
  const closeButton = message.querySelector('button');

  const closeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onDocumentKeydown);
  };

  function onDocumentKeydown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMessage();
    }
  }

  closeButton.addEventListener('click', closeMessage);
  message.addEventListener('click', (event) => {
    if (event.target === message) {
      closeMessage();
    }
  });
  document.addEventListener('keydown', onDocumentKeydown);
  document.body.append(message);
};

const showSuccessMessage = () => showMessage('#success');
const showErrorMessage = () => showMessage('#error');

export { showDataError, showErrorMessage, showSuccessMessage };
