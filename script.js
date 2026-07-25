/* =========================================================
   PLASTIGOMA — script.js
   ---------------------------------------------------------
   ACÁ ES DONDE VAS A CARGAR TUS PRODUCTOS.
   No hace falta tocar el HTML ni el CSS para agregar productos:
   solo agregá objetos al array PRODUCTS de más abajo.

   CÓMO AGREGAR UN PRODUCTO
   -------------------------------------------------------
   Copiá este bloque y pegalo dentro de PRODUCTS (respetando
   las comas entre productos), completando los datos:

   {
     category: "repuestos",        // "repuestos" | "bicicletas-armadas" | "indumentaria"
     subcategory: "Frenos",        // debe ser EXACTAMENTE uno de los nombres
                                    // definidos en CATEGORIES más abajo.
                                    // Para "bicicletas-armadas" no hace falta subcategory.
     name: "Freno a disco hidráulico",
     description: "",              // opcional, dejalo "" si no querés descripción
     image: "images/producto.jpg", // opcional, dejalo "" si todavía no tenés foto
   },

   El precio siempre se muestra como "Consultar" y el botón
   manda un WhatsApp con el nombre del producto ya escrito.

   CÓMO AGREGAR FOTOS
   -------------------------------------------------------
   1. Poné el archivo de la foto dentro de la carpeta /images
   2. En el producto, escribí la ruta en "image", por ejemplo:
      image: "images/freno-disco.jpg"
   Si dejás "image": "" se muestra un ícono genérico en su lugar.
   ========================================================= */

const WHATSAPP_NUMBER = "5492604401250";

// Estructura de categorías y subcategorías. Si el día de mañana
// agregás una subcategoría nueva, sumala acá.
const CATEGORIES = {
  "repuestos": [
    "Horquillas", "Frenos", "Caja pedalera", "Cubiertas", "Masas",
    "Pedales", "Transmisiones", "Platos", "Cadenas", "Herramientas",
    "Cables de freno/cambios", "Termos", "Calas", "Puños", "Avances",
    "Asientos", "Rayos", "Cámaras", "Palancas", "Cuadros",
    "Parrillas", "Calcomanías", "Computadoras de ciclismo"
  ],
  "indumentaria": [
    "Calzas", "Zapatillas de ciclismo", "Cascos", "Guantes",
    "Cortavientos", "Remeras térmicas", "Mochilas de hidratación"
  ]
};

// Productos de ejemplo. Reemplazalos o sumá los tuyos siguiendo
// el mismo formato. Podés borrar estos de ejemplo cuando quieras.
const PRODUCTS = [
  {
    category: "repuestos",
    subcategory: "Cubiertas",
    name: "Cubierta 26x1.95 todo terreno",
    description: "Ideal para uso urbano y sendero liviano.",
    image: ""
  },
  {
    category: "repuestos",
    subcategory: "Frenos",
    name: "Freno a disco hidráulico",
    description: "",
    image: ""
  },
  {
    category: "bicicletas-armadas",
    subcategory: "",
    name: "Rodado 29 doble suspensión",
    description: "Armada y lista para retirar.",
    image: ""
  },
  {
    category: "bicicletas-armadas",
    subcategory: "",
    name: "Rodado 26 urbana",
    description: "",
    image: ""
  },
  {
    category: "indumentaria",
    subcategory: "Cascos",
    name: "Casco MTB ventilado",
    description: "",
    image: ""
  }
];

/* ========================================================= 
   A partir de acá es la lógica que arma la página.
   No hace falta tocar nada de esto para cargar productos.
   ========================================================= */

const genericIcon = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
    <circle cx="6" cy="17" r="3.2"></circle>
    <circle cx="18" cy="17" r="3.2"></circle>
    <path d="M6 17l5-10h4l-3 6h5l-6 7-1-4H8"></path>
  </svg>
`;

function slug(category, subcategory){
  return (category + "-" + (subcategory || ""))
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // saca acentos
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function waLink(productName){
  const text = encodeURIComponent(`Hola! Quería consultar por: ${productName}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function productCard(p){
  const img = p.image
    ? `<img src="${p.image}" alt="${p.name}" onerror="this.parentElement.innerHTML = \`${genericIcon.replace(/`/g, "'")}\`">`
    : genericIcon;
  const desc = p.description ? `<p class="product-desc">${p.description}</p>` : "";
  return `
    <article class="product-card">
      <div class="product-image">${img}</div>
      <div class="product-body">
        <h3 class="product-name">${p.name}</h3>
        ${desc}
        <p class="product-price">Precio: a consultar</p>
        <a class="product-consult" href="${waLink(p.name)}" target="_blank" rel="noopener">Consultar por WhatsApp</a>
      </div>
    </article>
  `;
}

function productsFor(category, subcategory){
  return PRODUCTS.filter(p =>
    p.category === category && (subcategory === undefined || p.subcategory === subcategory)
  );
}

function renderGrid(containerId, category){
  const el = document.getElementById(containerId);
  if(!el) return;
  const items = productsFor(category);
  el.innerHTML = items.length
    ? items.map(productCard).join("")
    : `<div class="empty-state">Todavía no hay productos cargados en esta categoría.</div>`;
}

function renderAccordion(containerId, category){
  const el = document.getElementById(containerId);
  if(!el) return;
  const subcats = CATEGORIES[category] || [];

  el.innerHTML = subcats.map((sub, i) => {
    const items = productsFor(category, sub);
    const gridHtml = items.length
      ? `<div class="product-grid">${items.map(productCard).join("")}</div>`
      : `<div class="empty-state">Todavía no hay productos cargados en "${sub}".</div>`;

    return `
      <div class="accordion-item" data-open="false" id="${slug(category, sub)}">
        <button class="accordion-trigger" aria-expanded="false" data-index="${i}">
          <span>${sub}</span>
          <span class="count">${items.length} producto${items.length === 1 ? "" : "s"}</span>
          <span class="icon" aria-hidden="true">+</span>
        </button>
        <div class="accordion-panel">
          <div class="accordion-panel-inner">${gridHtml}</div>
        </div>
      </div>
    `;
  }).join("");

  el.querySelectorAll(".accordion-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".accordion-item");
      const isOpen = item.getAttribute("data-open") === "true";
      item.setAttribute("data-open", String(!isOpen));
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  });
}

// Render inicial
renderAccordion("accordion-repuestos", "repuestos");
renderGrid("grid-bicicletas-armadas", "bicicletas-armadas");
renderAccordion("accordion-indumentaria", "indumentaria");

// ================= REFERENCIAS =================
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
const catalogArea = document.getElementById("catalogArea");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

function closeMobileNav(){
  if(mainNav) mainNav.classList.remove("open");
  if(navToggle) navToggle.setAttribute("aria-expanded", "false");
  document.querySelectorAll(".nav-dropdown").forEach(d => d.open = false);
}

// Revela el catálogo (categorías + productos), oculto por defecto
function revealCatalog(){
  if(catalogArea) catalogArea.classList.add("visible");
}

function goToCatalogSection(id){
  revealCatalog();
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if(el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function openAccordionItem(id){
  const item = document.getElementById(id);
  if(!item) return;
  item.setAttribute("data-open", "true");
  const trigger = item.querySelector(".accordion-trigger");
  if(trigger) trigger.setAttribute("aria-expanded", "true");
  item.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ================= MENÚ: submenús con todas las subcategorías =================
function populateNavSubmenu(ulId, category){
  const ul = document.getElementById(ulId);
  if(!ul) return;
  ul.innerHTML = (CATEGORIES[category] || []).map(sub => {
    const id = slug(category, sub);
    return `<li><a href="#${id}" data-category="${category}" data-sub="${sub}">${sub}</a></li>`;
  }).join("");
}
populateNavSubmenu("navSubRepuestos", "repuestos");
populateNavSubmenu("navSubIndumentaria", "indumentaria");

// Links del menú que apuntan a una subcategoría puntual: revelan el
// catálogo, abren esa subcategoría y saltan directo a ella.
document.querySelectorAll(".nav-submenu a").forEach(a => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    clearSearch();
    revealCatalog();
    const id = a.getAttribute("href").slice(1);
    requestAnimationFrame(() => openAccordionItem(id));
    closeMobileNav();
  });
});

// Links que apuntan a una sección completa del catálogo (Repuestos,
// Bicicletas armadas, Indumentaria), sin subcategoría puntual: el
// botón "Ver catálogo" del hero y las fichas de categoría.
document.querySelectorAll('a[href="#repuestos"], a[href="#bicicletas-armadas"], a[href="#indumentaria"]').forEach(a => {
  if(a.closest(".nav-submenu")) return; // esos ya se manejan arriba
  a.addEventListener("click", (e) => {
    e.preventDefault();
    clearSearch();
    const id = a.getAttribute("href").slice(1);
    goToCatalogSection(id);
    closeMobileNav();
  });
});

// Menú mobile (☰)
if(navToggle && mainNav){
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mainNav.querySelectorAll(":scope > a").forEach(a => {
    a.addEventListener("click", closeMobileNav);
  });
}

// ================= BÚSQUEDA EN VIVO =================
// La búsqueda no depende de que el catálogo esté visible: muestra
// los resultados directamente debajo de la barra de búsqueda.
function clearSearch(){
  if(!searchInput) return;
  searchInput.value = "";
  if(searchResults){
    searchResults.hidden = true;
    searchResults.innerHTML = "";
  }
}

if(searchInput && searchResults){
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();

    if(!q){
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      return;
    }

    const matches = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (p.description || "").toLowerCase().includes(q) ||
      (p.subcategory || "").toLowerCase().includes(q)
    );

    searchResults.hidden = false;

    if(matches.length === 0){
      searchResults.innerHTML = `<p class="search-count">No encontramos productos para "${searchInput.value}".</p>`;
    } else {
      searchResults.innerHTML = `
        <p class="search-count">${matches.length} resultado${matches.length === 1 ? "" : "s"} para "${searchInput.value}"</p>
        <div class="product-grid">${matches.map(productCard).join("")}</div>
      `;
    }
  });
}

// Año en el footer
const yearEl = document.getElementById("year");
if(yearEl) yearEl.textContent = new Date().getFullYear();
