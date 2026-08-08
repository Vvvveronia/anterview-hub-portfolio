(() => {
  const lightbox = document.querySelector('[data-lightbox]');
  const lightboxImage = lightbox?.querySelector('img');
  const lightboxTitle = lightbox?.querySelector('[data-lightbox-title]');
  const closeButton = lightbox?.querySelector('[data-lightbox-close]');
  let opener = null;

  const close = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    lightboxImage?.removeAttribute('src');
    opener?.focus();
  };

  document.querySelectorAll('[data-full-image]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!lightbox || !lightboxImage || !lightboxTitle) return;
      opener = button;
      lightboxImage.src = button.dataset.fullImage;
      lightboxImage.alt = button.dataset.imageAlt || '';
      lightboxTitle.textContent = button.dataset.imageAlt || '产品页面截图';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      closeButton?.focus();
    });
  });

  closeButton?.addEventListener('click', close);
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });

  const links = [...document.querySelectorAll('.toc a[href^="#"]')];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  const updateCurrent = () => {
    const threshold = window.scrollY + 140;
    let current = sections[0];
    sections.forEach((section) => {
      if (section.offsetTop <= threshold) current = section;
    });
    links.forEach((link) => {
      link.setAttribute('aria-current', link.getAttribute('href') === `#${current?.id}` ? 'true' : 'false');
    });
  };
  window.addEventListener('scroll', updateCurrent, { passive: true });
  updateCurrent();
})();
