function createCard(item) {
  const article = document.createElement('article');
  article.className = 'media-card';

  const poster = document.createElement('div');
  poster.className = 'poster';
  const picture = document.createElement('picture');

  const sourceWebp = document.createElement('source');
  sourceWebp.type = 'image/webp';
  sourceWebp.srcset = `${item.posterWebp} 480w, ${item.posterWebp} 800w`;
  sourceWebp.sizes = '(max-width: 720px) 100vw, 330px';
  picture.appendChild(sourceWebp);

  const sourceJpg = document.createElement('source');
  sourceJpg.type = 'image/jpeg';
  sourceJpg.srcset = `${item.posterJpg} 480w, ${item.posterJpg} 800w`;
  sourceJpg.sizes = '(max-width: 720px) 100vw, 330px';
  picture.appendChild(sourceJpg);

  const img = document.createElement('img');
  img.src = item.posterJpg;
  img.alt = `${item.title} poster`;
  img.loading = 'lazy';
  img.width = 320;
  img.height = 180;
  picture.appendChild(img);

  poster.appendChild(picture);

  const info = document.createElement('div');
  info.className = 'media-info';

  const title = document.createElement('h3');
  title.textContent = item.title;

  const meta = document.createElement('p');
  meta.textContent = `${item.genre} • ${item.year} • Avaliação ${item.rating}`;

  info.appendChild(title);
  info.appendChild(meta);

  article.appendChild(poster);
  article.appendChild(info);

  article.tabIndex = 0;
  article.setAttribute('role', 'button');
  article.setAttribute('aria-label', `Abrir detalhes de ${item.title}`);

  function addToContinue() {
    const lastSeen = JSON.parse(localStorage.getItem('lastSeen') || '[]');
    const unique = lastSeen.filter(entry => entry.title !== item.title);
    unique.unshift(item);
    localStorage.setItem('lastSeen', JSON.stringify(unique.slice(0, 6)));
  }

  article.addEventListener('click', () => {
    addToContinue();
    window.location.href = 'pages/detalhe.html';
  });

  article.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      addToContinue();
      window.location.href = 'pages/detalhe.html';
    }
  });

  return article;
}

function setSkeleton(containerId, count = 6) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const skeleton = document.createElement('article');
    skeleton.className = 'media-card skeleton';
    skeleton.innerHTML = '<div class="skeleton-poster"></div><div class="media-info"><div class="skeleton-text"></div><div class="skeleton-text short"></div></div>';
    container.appendChild(skeleton);
  }
}

function renderRow(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  const itemsToShow = items.slice(0, 8);
  itemsToShow.forEach(item => container.appendChild(createCard(item)));
}

async function loadMedia() {
  const dataUrl = new URL('../data/media.json', document.currentScript.src).href;
  try {
    const response = await fetch(dataUrl, { cache: 'no-cache' });
    if (!response.ok) throw new Error('Falha ao carregar dados');
    const mediaItems = await response.json();

    renderRow('trending-row', mediaItems);
    renderRow('originals-row', mediaItems);
    renderRow('recommendations-row', mediaItems);
    const catalogGrid = document.getElementById('catalog-grid');
    if (catalogGrid) renderRow('catalog-grid', mediaItems);

    const continueRow = document.getElementById('continue-row');
    if (continueRow && localStorage.getItem('lastSeen')) {
      const lastSeenList = JSON.parse(localStorage.getItem('lastSeen'));
      renderRow('continue-row', lastSeenList);
    }
  } catch (error) {
    console.error(error);
    document.querySelectorAll('.container').forEach(el => el.setAttribute('aria-busy', 'false'));
    const msg = document.createElement('p');
    msg.className = 'error-message';
    msg.textContent = 'Não foi possível carregar o catálogo no momento. Tente novamente em instantes.';
    document.body.appendChild(msg);
  }
}

function initFilters() {
  const filterButtons = document.querySelectorAll('.filter');
  if (!filterButtons.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', async () => {
      document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
      button.classList.add('active');

      const genre = button.textContent.trim();
      const dataUrl = new URL('../data/media.json', document.currentScript.src).href;
      const response = await fetch(dataUrl, { cache: 'no-cache' });
      const catalog = await response.json();
      const filtered = genre === 'Todos' ? catalog : catalog.filter(item => item.genre === genre);
      renderRow('catalog-grid', filtered);
    });
  });
}

function initBreadcrumb() {
  const breadcrumb = document.getElementById('breadcrumb');
  if (!breadcrumb) return;
  breadcrumb.innerHTML = '<a href="#/home">Início</a> › <span>Catálogo</span>';
}

function showPage(pageId) {
  const pages = ['app-home', 'app-catalog', 'app-planos', 'app-login', 'app-detalhe'];
  pages.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('hidden', id !== pageId);
  });
}

function renderHome() {
  showPage('app-home');
}

function renderCatalog() {
  showPage('app-catalog');
  initBreadcrumb();
}

function renderPlanos() {
  showPage('app-planos');
}

function renderLogin() {
  showPage('app-login');
}

function renderDetalhe() {
  showPage('app-detalhe');
}

function router() {
  const hash = window.location.hash.replace('#', '') || '/home';
  switch (hash) {
    case '/catalogo':
      renderCatalog();
      break;
    case '/planos':
      renderPlanos();
      break;
    case '/login':
      renderLogin();
      break;
    case '/detalhe':
      renderDetalhe();
      break;
    default:
      renderHome();
      break;
  }
}

window.addEventListener('hashchange', router);

document.addEventListener('DOMContentLoaded', () => {
  setSkeleton('trending-row');
  setSkeleton('originals-row');
  setSkeleton('recommendations-row');
  setSkeleton('catalog-grid', 8);
  loadMedia();
  initFilters();
  initBreadcrumb();
  router();

  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    const currentTheme = localStorage.getItem('theme') || 'dark';
    document.body.classList.toggle('dark', currentTheme === 'dark');
    themeToggle.textContent = currentTheme === 'dark' ? 'Claro' : 'Escuro';

    themeToggle.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      themeToggle.textContent = isDark ? 'Claro' : 'Escuro';
    });
  }
});
