/* ==========================================
   SOLE//SHIFT - QUICK VIEW MODAL COMPONENT
   ========================================== */

window.SoleShiftModal = {
  activeProduct: null,
  selectedSize: null,
  quantity: 1,

  init: () => {
    // Ensure modal container exists in DOM
    if (!document.getElementById('quick-view-modal')) {
      const modalHTML = `
        <div id="quick-view-modal" class="modal-overlay" aria-hidden="true">
          <div class="modal-container" role="dialog" aria-modal="true" aria-labelledby="modal-product-title">
            <button class="modal-close-btn" id="modal-close-btn" aria-label="Close modal">
              <span>×</span> CLOSE
            </button>

            <div class="modal-body" id="modal-body-content">
              <!-- Content rendered dynamically -->
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', modalHTML);

      // Event listener for closing
      const modal = document.getElementById('quick-view-modal');
      const closeBtn = document.getElementById('modal-close-btn');

      closeBtn.addEventListener('click', () => window.SoleShiftModal.closeModal());
      
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          window.SoleShiftModal.closeModal();
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
          window.SoleShiftModal.closeModal();
        }
      });
    }
  },

  openModal: (productId) => {
    const product = window.SoleShiftProducts.getById(productId);
    if (!product) return;

    window.SoleShiftModal.init();
    window.SoleShiftModal.activeProduct = product;
    window.SoleShiftModal.selectedSize = null;
    window.SoleShiftModal.quantity = 1;

    const modal = document.getElementById('quick-view-modal');
    const bodyContent = document.getElementById('modal-body-content');

    bodyContent.innerHTML = `
      <div class="modal-product-layout">
        <div class="modal-visual-box">
          <span class="modal-product-badge">${product.badge}</span>
          <div class="modal-image-glow"></div>
          <img src="${product.image}" alt="${product.name}" class="modal-product-image" />
        </div>

        <div class="modal-details-box">
          <div class="modal-header-meta">
            <span class="modal-product-num">${product.number}</span>
            <span class="modal-category-tag">${product.category}</span>
          </div>

          <h2 class="modal-title" id="modal-product-title">${product.name}</h2>
          <div class="modal-price">${product.priceFormatted}</div>
          
          <p class="modal-description">${product.description}</p>

          <!-- SIZE SELECTION SECTION -->
          <div class="modal-size-section">
            <div class="size-header-row">
              <span class="size-label">SELECT SIZE (UK/US)</span>
              <span class="size-guide-link">TRUE TO SIZE</span>
            </div>
            
            <div class="size-options-grid" id="modal-size-options">
              ${product.sizes.map(size => `
                <button type="button" class="size-pill-btn" data-size="${size}">${size}</button>
              `).join('')}
            </div>
            
            <div class="size-error-msg" id="modal-size-error" aria-live="polite">
              Select a size to continue.
            </div>
          </div>

          <!-- QUANTITY & ADD TO CART ROW -->
          <div class="modal-actions-row">
            <div class="quantity-selector">
              <button type="button" class="qty-btn" id="qty-minus" aria-label="Decrease quantity">−</button>
              <span class="qty-display" id="modal-qty-val">1</span>
              <button type="button" class="qty-btn" id="qty-plus" aria-label="Increase quantity">+</button>
            </div>

            <button type="button" class="modal-add-cart-btn button-hover" id="modal-add-cart-btn">
              ADD TO CART
            </button>
          </div>
        </div>
      </div>
    `;

    // Attach internal modal handlers
    window.SoleShiftModal.attachModalHandlers();

    // Show modal with animation
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  attachModalHandlers: () => {
    const sizeBtns = document.querySelectorAll('.size-pill-btn');
    const sizeError = document.getElementById('modal-size-error');
    const qtyMinus = document.getElementById('qty-minus');
    const qtyPlus = document.getElementById('qty-plus');
    const qtyVal = document.getElementById('modal-qty-val');
    const addCartBtn = document.getElementById('modal-add-cart-btn');

    // Size select handler
    sizeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sizeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        window.SoleShiftModal.selectedSize = btn.dataset.size;
        if (sizeError) {
          sizeError.classList.remove('visible');
        }
      });
    });

    // Quantity handlers
    qtyMinus.addEventListener('click', () => {
      if (window.SoleShiftModal.quantity > 1) {
        window.SoleShiftModal.quantity--;
        qtyVal.textContent = window.SoleShiftModal.quantity;
      }
    });

    qtyPlus.addEventListener('click', () => {
      window.SoleShiftModal.quantity++;
      qtyVal.textContent = window.SoleShiftModal.quantity;
    });

    // Add to cart handler
    addCartBtn.addEventListener('click', () => {
      if (!window.SoleShiftModal.selectedSize) {
        if (sizeError) {
          sizeError.classList.add('visible');
          // Subtle shake animation on error
          sizeError.classList.add('shake-anim');
          setTimeout(() => sizeError.classList.remove('shake-anim'), 400);
        }
        return;
      }

      // Add to cart state
      window.SoleShiftCart.addItem(
        window.SoleShiftModal.activeProduct,
        window.SoleShiftModal.selectedSize,
        window.SoleShiftModal.quantity
      );

      // Button success feedback state
      addCartBtn.classList.add('added-success');
      addCartBtn.innerHTML = `ADDED TO CART <span class="check-icon">✓</span>`;

      setTimeout(() => {
        window.SoleShiftModal.closeModal();
      }, 850);
    });
  },

  closeModal: () => {
    const modal = document.getElementById('quick-view-modal');
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.SoleShiftModal.init();
});
