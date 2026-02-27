(function () {
  function init() {
    const root = document.querySelector('[data-mm-wow]');
    if (!root) return false;

    const modal = root.querySelector('[data-mm-wow-modal]');
    if (!modal) return false;

    const overlay = modal.querySelector('[data-mm-wow-overlay]');
    const closeBtn = modal.querySelector('.mm-wowModal__close');

    const modalTitle = modal.querySelector('#mm-wowModalTitle');
    const modalSubtitle = modal.querySelector('.mm-wowModal__subtitle');

    const modalOrigin = modal.querySelector('[data-wow-origin]');
    const modalActivity = modal.querySelector('[data-wow-activity]');
    const modalSize = modal.querySelector('[data-wow-size]');
    const modalLifespan = modal.querySelector('[data-wow-lifespan]');
    const modalTemperament = modal.querySelector('[data-wow-temperament]');
    const modalGrooming = modal.querySelector('[data-wow-grooming]');
    const modalBestfor = modal.querySelector('[data-wow-bestfor]');
    const modalNotes = modal.querySelector('[data-wow-notes]');

    let lastFocused = null;

    function openModal(card) {
      lastFocused = document.activeElement;

      const name = card.dataset.bName || '';
      const origin = card.dataset.bOrigin || '';
      const activity = card.dataset.bActivity || '';
      const size = card.dataset.bSize || '';
      const lifespan = card.dataset.bLifespan || '';
      const temperament = card.dataset.bTemperament || '';
      const grooming = card.dataset.bGrooming || '';
      const bestfor = card.dataset.bBestfor || '';
      const notes = card.dataset.bNotes || '';

      const fallbackImage = card.dataset.bImage || '';
      const rawImages = (card.dataset.bImages || '').trim();
      const imageList = rawImages
        ? rawImages.split('|').map(s => s.trim()).filter(Boolean)
        : [];

      const subtitleEl = card.querySelector('.mm-wowCard__overlayMeta');

      modalTitle.textContent = name;
      modalSubtitle.textContent = subtitleEl ? subtitleEl.textContent : '';

      modalOrigin.textContent = origin ? 'Origine : ' + origin : '';
      modalActivity.textContent = activity ? 'Activité : ' + activity : '';

      modalSize.textContent = size;
      modalLifespan.textContent = lifespan;
      modalTemperament.textContent = temperament;
      modalGrooming.textContent = grooming;
      modalBestfor.textContent = bestfor;
      modalNotes.textContent = notes;

      const modalImgs = modal.querySelectorAll('.mm-wowModal__img');
      modalImgs.forEach((img, i) => {
        const src = imageList[i] || imageList[0] || fallbackImage || '';
        img.src = src;
        img.alt = name ? 'Chat ' + name : 'Chat';
      });

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');

      document.documentElement.classList.add('mm-modal-open');
      document.body.classList.add('mm-modal-open');

      const scroller = modal.querySelector('.mm-wowModal__body');
      if (scroller) scroller.scrollTop = 0;

      setTimeout(function () {
        if (closeBtn) closeBtn.focus();
      }, 0);
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');

      document.documentElement.classList.remove('mm-modal-open');
      document.body.classList.remove('mm-modal-open');

      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    if (!root.dataset.mmWowBound) {
      root.dataset.mmWowBound = '1';

      root.addEventListener('click', function (e) {
        const tap = e.target.closest('.mm-wowCard__tap');
        if (!tap) return;

        const card = tap.closest('[data-wow]');
        if (!card) return;

        e.preventDefault();
        openModal(card);
      });

      if (closeBtn) closeBtn.addEventListener('click', closeModal);
      if (overlay) overlay.addEventListener('click', closeModal);

      const panel = modal ? modal.querySelector('.mm-wowModal__panel') : null;
      if (panel) {
        panel.addEventListener('click', function (e) {
          e.stopPropagation();
        });
      }

      window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
          closeModal();
        }
      });
    }

    return true;
  }

  function start() {
    if (init()) return;

    let tries = 0;
    const t = setInterval(function () {
      tries++;
      if (init() || tries > 30) clearInterval(t);
    }, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
