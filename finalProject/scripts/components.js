const gridEl = document.querySelector('#components-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
let allComponents = [];

function renderItems(items) {
  if (!gridEl) return;
  gridEl.innerHTML = items.map((item) => `
    <article class="card">
      <h2>${item.name}</h2>
      <p><strong>Category:</strong> ${item.category}</p>
      <p><strong>Spec:</strong> ${item.voltageSpec}</p>
      <p><strong>Rating:</strong> ${item.rating}</p>
      <p>${item.notes}</p>
    </article>
  `).join('');
}

async function initComponents() {
  try {
    const response = await fetch('data/solar-gear.json');
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    allComponents = await response.json();
    renderItems(allComponents);
  } catch (error) {
    console.error('Error loading solar-gear.json:', error);
    if (gridEl) {
      gridEl.innerHTML = '<p class="card">Could not load component catalog right now.</p>';
    }
  }
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    const selected = button.dataset.category;
    const filtered = selected === 'all'
      ? allComponents
      : allComponents.filter((item) => item.category === selected);
    renderItems(filtered);
  });
});

initComponents();