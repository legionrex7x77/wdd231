import { discoverItems } from '../data/discover.mjs';

const STORAGE_KEY = 'chalcoDiscoverLastVisit';
const MS_PER_DAY = 1000 * 60 * 60 * 24;

function renderVisitMessage() {
  const visitEl = document.querySelector('#visit-message');
  if (!visitEl) return;

  const now = Date.now();
  const previousRaw = localStorage.getItem(STORAGE_KEY);

  if (!previousRaw) {
    visitEl.textContent = 'Welcome! Let us know if you have any questions.';
  } else {
    const previousTime = Number(previousRaw);
    const elapsedMs = Math.max(0, now - previousTime);

    if (elapsedMs < MS_PER_DAY) {
      visitEl.textContent = 'Back so soon! Awesome!';
    } else {
      const days = Math.floor(elapsedMs / MS_PER_DAY);
      const dayLabel = days === 1 ? 'day' : 'days';
      visitEl.textContent = `You last visited ${days} ${dayLabel} ago.`;
    }
  }

  localStorage.setItem(STORAGE_KEY, String(now));
}

function renderDiscoverCards(items) {
  const gallery = document.querySelector('#discover-gallery');
  const modal = document.querySelector('#discover-modal');
  const modalTitle = document.querySelector('#modal-place-title');
  const modalAddress = document.querySelector('#modal-place-address');
  const modalDescription = document.querySelector('#modal-place-description');
  const modalDetails = document.querySelector('#modal-place-details');
  const closeBtn = document.querySelector('#close-discover-modal');

  if (!gallery) return;

  items.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = `discover-card card-area-${index + 1}`;

    const title = document.createElement('h2');
    title.textContent = item.name;

    const figure = document.createElement('figure');
    const img = document.createElement('img');
    img.src = item.photo;
    img.alt = item.alt;
    img.width = 300;
    img.height = 200;
    img.loading = 'lazy';
    figure.appendChild(img);

    const address = document.createElement('address');
    address.textContent = item.address;

    const description = document.createElement('p');
    description.textContent = item.description;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'learn-more-btn';
    button.textContent = 'Learn More';
    button.addEventListener('click', () => {
      if (modal && modalTitle && modalAddress && modalDescription && modalDetails) {
        modalTitle.textContent = item.name;
        modalAddress.textContent = item.address;
        modalDescription.textContent = item.description;
        modalDetails.textContent = item.details;
        modal.showModal();
      }
    });

    card.append(title, figure, address, description, button);
    gallery.appendChild(card);
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.close());
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        modal.close();
      }
    });
  }
}

renderVisitMessage();
renderDiscoverCards(discoverItems);