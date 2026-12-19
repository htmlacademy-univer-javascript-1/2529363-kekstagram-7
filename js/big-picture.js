const COMMENTS_PER_BATCH = 5;

const bigPicture = document.querySelector('.big-picture');
const image = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const commentsList = bigPicture.querySelector('.social__comments');
const caption = bigPicture.querySelector('.social__caption');
const commentCounter = bigPicture.querySelector('.social__comment-count');
const shownCommentsCount = commentCounter.querySelector('.comments-shown-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];
let shownComments = 0;

const createComment = ({ avatar, name, message }) => {
  const comment = document.createElement('li');
  comment.className = 'social__comment';

  const picture = document.createElement('img');
  picture.className = 'social__picture';
  picture.src = avatar;
  picture.alt = name;
  picture.width = 35;
  picture.height = 35;

  const text = document.createElement('p');
  text.className = 'social__text';
  text.textContent = message;

  comment.append(picture, text);
  return comment;
};

const showMoreComments = () => {
  const nextComments = currentComments.slice(shownComments, shownComments + COMMENTS_PER_BATCH);
  commentsList.append(...nextComments.map(createComment));
  shownComments += nextComments.length;
  shownCommentsCount.textContent = String(shownComments);
  commentsLoader.classList.toggle('hidden', shownComments >= currentComments.length);
};

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

function onDocumentKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeBigPicture();
  }
}

const openBigPicture = ({ url, description, likes, comments }) => {
  image.src = url;
  image.alt = description;
  likesCount.textContent = String(likes);
  commentsCount.textContent = String(comments.length);
  currentComments = comments;
  shownComments = 0;
  commentsList.replaceChildren();
  showMoreComments();
  caption.textContent = description;

  commentCounter.classList.remove('hidden');
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

closeButton.addEventListener('click', closeBigPicture);
commentsLoader.addEventListener('click', showMoreComments);

export { openBigPicture };
