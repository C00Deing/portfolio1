/* =====================================================================
   PORTFOLIO SCRIPT
   You do not need to edit this file to change text, images, projects,
   or gallery items. It handles four small jobs:
     1. The mobile menu
     2. Highlighting the current section in the navigation
     3. The enlarged image viewer for the gallery
     4. The footer year
   ===================================================================== */

(() => {
  'use strict';

  /* ---------- 1. Mobile menu ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');

  function setMenu(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Close the menu after choosing a link
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenu(false);
    });

    // Close with the Escape key and return focus to the button
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* ---------- 2. Highlight the current section in the nav ---------- */
  const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const isCurrent = link.getAttribute('href') === '#' + entry.target.id;
            if (isCurrent) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
  }

  /* ---------- 3. Gallery image viewer ---------- */
  const dialog = document.getElementById('lightbox');
  const gallery = document.getElementById('gallery-grid');

  if (dialog && gallery && typeof dialog.showModal === 'function') {
    const bigImage = dialog.querySelector('.lightbox-img');
    const caption = dialog.querySelector('.lightbox-caption');
    let current = 0;

    // Read the items fresh each time so newly added images work automatically
    const getItems = () => [...gallery.querySelectorAll('.gallery-item')];

    function showImage(index) {
      const items = getItems();
      if (!items.length) return;
      current = (index + items.length) % items.length; // wrap around at the ends

      const item = items[current];
      const link = item.querySelector('.gallery-open');
      const thumb = item.querySelector('img');
      const text = item.querySelector('figcaption');

      bigImage.src = link.getAttribute('href');
      bigImage.alt = thumb ? thumb.alt : '';
      caption.textContent = text ? text.textContent.trim() : '';
    }

    // Open the viewer when a gallery image is chosen
    gallery.addEventListener('click', (event) => {
      const link = event.target.closest('.gallery-open');
      if (!link) return;
      event.preventDefault();
      showImage(getItems().indexOf(link.closest('.gallery-item')));
      dialog.showModal();
    });

    dialog.querySelector('.lb-close').addEventListener('click', () => dialog.close());
    dialog.querySelector('.lb-prev').addEventListener('click', () => showImage(current - 1));
    dialog.querySelector('.lb-next').addEventListener('click', () => showImage(current + 1));

    // Clicking the dark area outside the image closes the viewer
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    // Arrow keys move between images (Escape is handled by the browser)
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') showImage(current - 1);
      if (event.key === 'ArrowRight') showImage(current + 1);
    });

    // Clear the image when closed so the next one doesn't flash the old picture
    dialog.addEventListener('close', () => {
      bigImage.removeAttribute('src');
    });
  }

  /* ---------- 4. Footer year ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
