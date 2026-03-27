(function () {
  const data = window.STREAMKELLER_DATA;
  if (!data || !Array.isArray(data.catalog)) return;

  const state = {
    items: data.catalog,
    activeFilter: "Todos"
  };

  function injectRuntimeStyles() {
    if (document.getElementById("streamkeller-runtime-styles")) return;
    const style = document.createElement("style");
    style.id = "streamkeller-runtime-styles";
    style.textContent = `
      .sk-card, .sk-catalog-card {
        overflow: hidden;
        border-radius: 20px;
        background: #12131a;
        border: 1px solid rgba(255,255,255,.08);
        box-shadow: 0 10px 30px rgba(0,0,0,.28);
      }
      .sk-card a, .sk-catalog-card a { text-decoration: none; color: inherit; display: block; }
      .sk-card img, .sk-catalog-card img {
        display: block; width: 100%; height: auto; aspect-ratio: 2 / 3; object-fit: cover;
      }
      .sk-card-body, .sk-catalog-body {
        padding: 14px 14px 16px;
      }
      .sk-title {
        margin: 0 0 6px;
        font-size: 1rem;
        line-height: 1.25;
        font-weight: 700;
      }
      .sk-meta {
        margin: 0;
        font-size: .9rem;
        opacity: .8;
      }
      .card-row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 18px;
      }
      .catalog-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 22px;
      }
      .page-hero.compact {
        margin-bottom: 18px;
      }
      .breadcrumb {
        margin: 0 0 18px;
        opacity: .8;
      }
      .filter.active {
        outline: 2px solid rgba(229, 9, 20, .5);
      }
      .hero {
        background-size: cover;
        background-position: center;
      }
    `;
    document.head.appendChild(style);
  }

  function buildCard(item, catalogMode = false) {
    const article = document.createElement("article");
    article.className = catalogMode ? "sk-catalog-card" : "sk-card";

    const hrefPrefix = document.body.dataset.page === "catalogo" ? "" : "pages/";
    article.innerHTML = `
      <a href="${hrefPrefix}detalhe.html?id=${item.id}" aria-label="Abrir ${item.title}">
        <img src="${item.posterUrl}" alt="Pôster de ${item.title}" loading="lazy">
        <div class="${catalogMode ? "sk-catalog-body" : "sk-card-body"}">
          <h3 class="sk-title">${item.title}</h3>
          <p class="sk-meta">${item.genre} • ${item.year} • ${item.duration}</p>
        </div>
      </a>
    `;
    return article;
  }

  function renderRow(selector, items) {
    const root = document.querySelector(selector);
    if (!root) return;
    root.innerHTML = "";
    items.forEach((item) => root.appendChild(buildCard(item, false)));
  }

  function renderCatalog(items) {
    const root = document.getElementById("catalog-grid");
    if (!root) return;
    root.innerHTML = "";
    items.forEach((item) => root.appendChild(buildCard(item, true)));
  }

  function renderBreadcrumb() {
    const root = document.getElementById("breadcrumb");
    if (!root) return;
    const homeHref = document.body.dataset.page === "catalogo" ? "../index.html" : "index.html";
    root.innerHTML = `<a href="${homeHref}">Início</a> <span>›</span> <span>Catálogo</span>`;
  }

  function applyHero() {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    const featured = state.items.find((item) => item.id === data.featuredId) || state.items[0];
    hero.style.backgroundImage = `linear-gradient(90deg, rgba(0,0,0,.78), rgba(0,0,0,.45), rgba(0,0,0,.78)), url("${featured.backdropUrl}")`;
  }

  function setupFilters() {
    const buttons = Array.from(document.querySelectorAll(".filter"));
    if (!buttons.length) return;

    function update() {
      buttons.forEach((btn) => {
        const active = btn.textContent.trim() === state.activeFilter;
        btn.classList.toggle("active", active);
      });
      const filtered = state.activeFilter === "Todos"
        ? state.items
        : state.items.filter((item) => item.genre === state.activeFilter);
      renderCatalog(filtered);
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.textContent.trim();
        update();
      });
    });

    update();
  }

  function setupThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      document.body.classList.toggle("theme-light");
    });
  }

  function initHome() {
    renderRow("#trending-row", state.items.slice(0, 4));
    renderRow("#originals-row", state.items.filter((item) => item.original));
    renderRow("#continue-row", state.items.slice(2, 6));
    applyHero();
  }

  function initCatalogPage() {
    renderBreadcrumb();
    setupFilters();
  }

  injectRuntimeStyles();
  setupThemeToggle();

  if (document.body.dataset.page === "home") initHome();
  if (document.body.dataset.page === "catalogo") initCatalogPage();

  // fallback: if a catalog grid exists on any page, render all items
  if (document.getElementById("catalog-grid") && !document.querySelectorAll("#catalog-grid .sk-catalog-card").length) {
    renderCatalog(state.items);
  }
})();
