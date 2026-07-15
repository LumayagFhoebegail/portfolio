document.addEventListener('DOMContentLoaded', () => {
  const viewer = document.getElementById('imageViewer');
  const image = document.getElementById('viewerImage');
  const caption = document.getElementById('viewerCaption');
  const closeButton = document.getElementById('viewerClose');

  document.querySelectorAll('.cert-preview').forEach(preview => {
    preview.removeAttribute('target');
    preview.addEventListener('click', event => {
      event.preventDefault();
      const thumbnail = preview.querySelector('img');
      image.src = preview.getAttribute('href');
      image.alt = thumbnail?.alt || 'Portfolio image preview';
      caption.textContent = thumbnail?.alt || '';
      viewer.showModal();
      document.body.classList.add('viewer-open');
    });
  });

  const closeViewer = () => {
    viewer.close();
    document.body.classList.remove('viewer-open');
    image.src = '';
  };

  closeButton.addEventListener('click', closeViewer);
  viewer.addEventListener('click', event => {
    if (event.target === viewer) closeViewer();
  });
  viewer.addEventListener('close', () => document.body.classList.remove('viewer-open'));
});
