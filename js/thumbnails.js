const renderThumbnails = (photos) => {
  const container = document.querySelector('.pictures');
  const template = document.querySelector('#picture').content.querySelector('.picture');
  const fragment = document.createDocumentFragment();

  for (const {url, description, likes, comments} of photos) {
    const thumbnail = template.cloneNode(true);
    const image = thumbnail.querySelector('.picture__img');

    image.src = url;
    image.alt = description;
    thumbnail.querySelector('.picture__likes').textContent = String(likes);
    thumbnail.querySelector('.picture__comments').textContent = String(comments.length);
    fragment.append(thumbnail);
  }

  container.append(fragment);
};

export { renderThumbnails };

