let extensions = [
  { id: 1, name: "DevLens", description: "Quickly inspect page layouts and visualize element boundaries.", active: true, iconName: "./assets/images/logo-devlens.svg" },
  { id: 2, name: "StyleSpy", description: "Instantly analyze and copy CSS from any webpage element.", active: true, iconName: "./assets/images/logo-style-spy.svg" },
  { id: 3, name: "SpeedBoost", description: "Optimizes browser resource usage to accelerate page loading.", active: false, iconName: "./assets/images/logo-speed-boost.svg" },
  { id: 4, name: "JSONWizard", description: "Formats, validates, and prettifies JSON responses in-browser.", active: true, iconName: "./assets/images/logo-json-wizard.svg" },
  { id: 5, name: "TabMaster Pro", description: "Organizes browser tabs into groups and sessions.", active: false, iconName: "./assets/images/logo-tab-master-pro.svg" },
  { id: 6, name: "ViewportBuddy", description: "Simulates various screen resolutions directly within the browser.", active: true, iconName: "./assets/images/logo-viewport-buddy.svg" },
  { id: 7, name: "Markup Notes", description: "Enables annotation and notes directly onto webpages for collaborative debugging.", active: false, iconName: "./assets/images/logo-markup-notes.svg" },
  { id: 8, name: "GridGuides", description: "Overlay customizable grids and alignment guides on any webpage.", active: false, iconName: "./assets/images/logo-grid-guides.svg" },
  { id: 9, name: "Palette Picker", description: "Instantly extracts color palettes from any webpage.", active: true, iconName: "./assets/images/logo-palette-picker.svg" },
  { id: 10, name: "LinkChecker", description: "Scans and highlights broken links on any page.", active: true, iconName: "./assets/images/logo-link-checker.svg" },
  { id: 11, name: "DOM Snapshot", description: "Capture and export DOM structures quickly.", active: false, iconName: "./assets/images/logo-dom-snapshot.svg" },
  { id: 12, name: "ConsolePlus", description: "Enhanced developer console with advanced filtering and logging.", active: true, iconName: "./assets/images/logo-console-plus.svg" }
];

let activeFilter = 'all';

const gridContainer = document.getElementById('extensions-grid');
const filterButtons = document.querySelectorAll('.tab-btn');
const themeToggleBtn = document.getElementById('theme-toggle');

function renderGrid() {
  gridContainer.innerHTML = '';

  const filtered = extensions.filter(item => {
    if (activeFilter === 'active') return item.active;
    if (activeFilter === 'inactive') return !item.active;
    return true;
  });

  if (filtered.length === 0) {
    gridContainer.innerHTML = `<div class="empty-state">No extensions match the selected criteria.</div>`;
    return;
  }

  filtered.forEach(ext => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-top">
        <div class="card-icon-container">
          <img src="${ext.iconName}" alt="${ext.name} icon" class="extension-icon" onerror="this.src='./assets/images/logo.svg'">
        </div>
        <h2 class="card-title">${ext.name}</h2>
      </div>
      <p class="card-description">${ext.description}</p>
      <div class="card-actions">
        <button class="btn-remove" data-id="${ext.id}">Remove</button>
        <label class="switch">
          <input type="checkbox" data-id="${ext.id}" ${ext.active ? 'checked' : ''}>
          <span class="slider"></span>
        </label>
      </div>
    `;

    card.querySelector('.btn-remove').addEventListener('click', () => removeExtension(ext.id));
    card.querySelector('input[type="checkbox"]').addEventListener('change', (e) => toggleStatus(ext.id, e.target.checked));

    gridContainer.appendChild(card);
  });
}

function toggleStatus(id, isChecked) {
  const target = extensions.find(ext => ext.id === id);
  if (target) {
    target.active = isChecked;
    if (activeFilter !== 'all') {
      renderGrid();
    }
  }
}

function removeExtension(id) {
  extensions = extensions.filter(ext => ext.id !== id);
  renderGrid();
}

filterButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    activeFilter = e.target.getAttribute('data-filter');
    renderGrid();
  });
});

function initTheme() {
  const userPreferredTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', userPreferredTheme);
}

themeToggleBtn.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const alternateTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  document.documentElement.setAttribute('data-theme', alternateTheme);
  localStorage.setItem('theme', alternateTheme);
});

initTheme();
renderGrid();