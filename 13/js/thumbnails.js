const renderThumbnails = (photos, onThumbnailClick) => {
  const container = document.querySelector('.pictures');
  const template = document.querySelector('#picture').content.querySelector('.picture');
  const fragment = document.createDocumentFragment();

  for (const photo of photos) {
    const { url, description, likes, comments } = photo;
    const thumbnail = template.cloneNode(true);
    const image = thumbnail.querySelector('.picture__img');

    image.src = url;
    image.alt = description;
    thumbnail.querySelector('.picture__likes').textContent = String(likes);
    thumbnail.querySelector('.picture__comments').textContent = String(comments.length);
    thumbnail.addEventListener('click', (event) => {
      event.preventDefault();
      onThumbnailClick(photo);
    });
    fragment.append(thumbnail);
  }

  container.querySelectorAll('.picture').forEach((thumbnail) => thumbnail.remove());
  container.append(fragment);
};

export { renderThumbnails };
