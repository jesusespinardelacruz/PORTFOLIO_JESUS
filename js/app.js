(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');

  function closeMenu() {
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
    nav?.classList.remove('is-open');
  }

  menuToggle?.addEventListener('click', () => {
    const opened = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!opened));
    menuToggle.setAttribute('aria-label', opened ? 'Open navigation' : 'Close navigation');
    nav?.classList.toggle('is-open', !opened);
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', (event) => {
    if (nav?.classList.contains('is-open') && !header?.contains(event.target)) closeMenu();
  });

  const progress = document.querySelector('.scroll-progress');
  let scrollQueued = false;
  function updateScrollUI() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0})`;
    header?.classList.toggle('scrolled', window.scrollY > 24);
    scrollQueued = false;
  }
  window.addEventListener('scroll', () => {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(updateScrollUI);
  }, { passive: true });
  window.addEventListener('resize', updateScrollUI);
  updateScrollUI();

  const copyButton = document.querySelector('[data-copy-email]');
  const feedback = document.querySelector('.copy-feedback');
  copyButton?.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText('jesusespinardelacruz@gmail.com');
      if (feedback) feedback.textContent = 'Email copied to clipboard.';
    } catch (error) {
      if (feedback) feedback.textContent = 'Copy unavailable here. Please use the email link above.';
    }
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const sections = document.querySelectorAll('.intro-grid, .principles, .skill-item, .project-card, .website-card, .timeline-item, .edu-item');
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px 10px 0px' });
    sections.forEach((section) => {
      section.classList.add('reveal-ready');
      observer.observe(section);
    });
  }


  // Full-resolution gallery: native dialog supports Escape and keyboard focus.
  const galleryCards = [...document.querySelectorAll('[data-iod-shot]')];
  const galleryDialog = document.getElementById('iod-lightbox');
  const galleryImage = document.getElementById('iod-lightbox-image');
  const galleryTitle = document.getElementById('iod-lightbox-title');
  const galleryOriginal = document.getElementById('iod-lightbox-original');
  const galleryCount = document.getElementById('iod-lightbox-count');
  let galleryIndex = 0;
  let galleryTrigger = null;

  function showGalleryImage(index) {
    if (!galleryCards.length || !galleryDialog || !galleryImage) return;
    galleryIndex = (index + galleryCards.length) % galleryCards.length;
    const card = galleryCards[galleryIndex];
    galleryImage.src = card.dataset.iodShot;
    galleryImage.alt = card.querySelector('img')?.alt || 'IOD CORE screenshot';
    if (galleryTitle) galleryTitle.textContent = `IOD CORE / ${card.dataset.iodTitle || 'Screenshot'}`;
    if (galleryOriginal) galleryOriginal.href = card.dataset.iodShot;
    if (galleryCount) galleryCount.textContent = `${galleryIndex + 1} / ${galleryCards.length}`;
  }

  galleryCards.forEach((card, index) => {
    card.addEventListener('click', () => {
      if (!galleryDialog || typeof galleryDialog.showModal !== 'function') {
        window.open(card.dataset.iodShot, '_blank', 'noopener,noreferrer');
        return;
      }
      galleryTrigger = card;
      showGalleryImage(index);
      galleryDialog.showModal();
      galleryDialog.querySelector('[data-iod-close]')?.focus();
    });
  });

  galleryDialog?.querySelector('[data-iod-close]')?.addEventListener('click', () => galleryDialog.close());
  galleryDialog?.querySelector('[data-iod-prev]')?.addEventListener('click', () => showGalleryImage(galleryIndex - 1));
  galleryDialog?.querySelector('[data-iod-next]')?.addEventListener('click', () => showGalleryImage(galleryIndex + 1));
  galleryDialog?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showGalleryImage(galleryIndex - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showGalleryImage(galleryIndex + 1); }
  });
  galleryDialog?.addEventListener('click', (event) => {
    if (event.target === galleryDialog) galleryDialog.close();
  });
  galleryDialog?.addEventListener('close', () => {
    galleryImage?.removeAttribute('src');
    galleryTrigger?.focus();
  });

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
