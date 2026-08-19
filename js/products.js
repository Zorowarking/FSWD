/* ==========================================
   SOLE//SHIFT - PRODUCTS DATA & DISPLAY MODULE
   ========================================== */

const PRODUCTS_DATA = [
  {
    id: "air-max-dn8",
    number: "01",
    name: "AIR MAX DN8",
    category: "Running",
    price: 12999,
    priceFormatted: "₹12,999",
    image: "assets/sneakers/airmax_dn8.png",
    badge: "NEW RELEASE",
    description: "Next-gen dynamic air chamber system engineered for ultra-responsive energy return and maximum urban mobility.",
    sizes: [7, 8, 9, 10, 11]
  },
  {
    id: "urban-force-x",
    number: "02",
    name: "URBAN FORCE X",
    category: "Street",
    price: 9999,
    priceFormatted: "₹9,999",
    image: "assets/sneakers/urban_force_x.png",
    badge: "POPULAR",
    description: "Architectural high-top sneaker built with rugged techwear straps, reinforced composite frame and neon accents.",
    sizes: [7, 8, 9, 10, 11]
  },
  {
    id: "nova-01",
    number: "03",
    name: "NOVA 01",
    category: "Lifestyle",
    price: 11499,
    priceFormatted: "₹11,499",
    image: "assets/sneakers/nova_01.png",
    badge: "LIMITED",
    description: "Sharp geometric silhouette combining ultra-clean dark matte leather, ergonomic cushioning and electric lime trims.",
    sizes: [7, 8, 9, 10, 11]
  },
  {
    id: "vector-run",
    number: "04",
    name: "VECTOR RUN",
    category: "Running",
    price: 10999,
    priceFormatted: "₹10,999",
    image: "assets/sneakers/vector_run.png",
    badge: "HYPER TECH",
    description: "Precision-engineered long-distance runner featuring carbon fiber propulsion plate and cyan neon energy foam.",
    sizes: [7, 8, 9, 10, 11]
  },
  {
    id: "shift-90",
    number: "05",
    name: "SHIFT 90",
    category: "Street",
    price: 13499,
    priceFormatted: "₹13,499",
    image: "assets/sneakers/shift_90.png",
    badge: "EXCLUSIVE",
    description: "Heavyweight street silhouette with military-grade webbing, tactical quick-lacing and high-abrasion rubber outsole.",
    sizes: [7, 8, 9, 10, 11]
  },
  {
    id: "aero-x",
    number: "06",
    name: "AERO X",
    category: "Performance",
    price: 11999,
    priceFormatted: "₹11,999",
    image: "assets/sneakers/aero_x.png",
    badge: "THERMAL GRID",
    description: "Aerodynamic track sneaker featuring crimson thermal-grid knit, lightweight composite chassis and active airflow vents.",
    sizes: [7, 8, 9, 10, 11]
  },
  {
    id: "core-01",
    number: "07",
    name: "CORE 01",
    category: "Lifestyle",
    price: 8999,
    priceFormatted: "₹8,999",
    image: "assets/sneakers/core_01.png",
    badge: "ESSENTIAL",
    description: "Clean monochromatic daily essential designed with premium leather overlays, metallic bronze rivets and impact sole.",
    sizes: [7, 8, 9, 10, 11]
  },
  {
    id: "motion-pro",
    number: "08",
    name: "MOTION PRO",
    category: "Performance",
    price: 14999,
    priceFormatted: "₹14,999",
    image: "assets/sneakers/motion_pro.png",
    badge: "FLAGSHIP",
    description: "Flagship performance footwear engineered with multi-density foam, magnetic lockdown closure and maximum energy conversion.",
    sizes: [7, 8, 9, 10, 11]
  }
];

window.SoleShiftProducts = {
  getAll: () => PRODUCTS_DATA,
  getById: (id) => PRODUCTS_DATA.find(p => p.id === id),
  getByCategory: (category) => {
    if (!category || category.toUpperCase() === 'ALL') return PRODUCTS_DATA;
    return PRODUCTS_DATA.filter(p => p.category.toUpperCase() === category.toUpperCase());
  },
  
  createProductCardHTML: (product, index) => {
    return `
      <article class="product-card reveal-on-scroll is-revealed stagger-${(index % 4) + 1}" data-id="${product.id}">
        <div class="product-card-num">${product.number}</div>
        <div class="product-image-box">
          <span class="product-badge">${product.badge}</span>
          <img src="${product.image}" alt="${product.name} - ${product.category} Sneaker" class="product-image" loading="lazy" />
          <button class="quick-view-btn button-hover" onclick="window.SoleShiftModal.openModal('${product.id}')" aria-label="Quick View ${product.name}">
            QUICK VIEW
          </button>
        </div>
        <div class="product-info">
          <div class="product-header-line">
            <h3 class="product-name">${product.name}</h3>
            <span class="product-category">${product.category}</span>
          </div>
          <div class="product-meta">
            <span class="product-price">${product.priceFormatted}</span>
            <button class="card-action-link" onclick="window.SoleShiftModal.openModal('${product.id}')" aria-label="Select Size & Add ${product.name}">
              VIEW DETAILS →
            </button>
          </div>
        </div>
      </article>
    `;
  },

  renderCollectionPreview: (containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const previewProducts = PRODUCTS_DATA.slice(0, 3);
    container.innerHTML = previewProducts.map((product, index) => window.SoleShiftProducts.createProductCardHTML(product, index)).join('');
  }
};

