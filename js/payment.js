/* ==========================================
   SOLE//SHIFT - PAYMENT & VALIDATION ENGINE
   ========================================== */

window.SoleShiftPayment = {
  formatCurrency: (amount) => '₹' + amount.toLocaleString('en-IN'),

  init: () => {
    window.SoleShiftPayment.renderSummary();
    window.SoleShiftPayment.initInputFormatters();
    window.SoleShiftPayment.initFormValidation();
  },

  renderSummary: () => {
    const cart = window.SoleShiftCart.getCart();
    const itemsList = document.getElementById('checkout-items-list');
    const mainGrid = document.getElementById('checkout-main-content');
    const emptyState = document.getElementById('checkout-empty-state');
    const countBadge = document.getElementById('summary-items-count');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const totalEl = document.getElementById('checkout-total');

    if (!cart || cart.length === 0) {
      if (mainGrid) mainGrid.style.display = 'none';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (mainGrid) mainGrid.style.display = 'grid';
    if (emptyState) emptyState.style.display = 'none';

    const totalQty = window.SoleShiftCart.getTotalCount();
    if (countBadge) countBadge.textContent = `${totalQty} ITEM${totalQty > 1 ? 'S' : ''}`;

    if (itemsList) {
      itemsList.innerHTML = cart.map(item => `
        <div class="checkout-item-row">
          <div class="checkout-item-thumb">
            <img src="${item.image}" alt="${item.name}" />
          </div>
          <div class="checkout-item-info">
            <h4 class="checkout-item-name font-heading">${item.name}</h4>
            <div class="checkout-item-meta">
              <span class="checkout-size-pill">SIZE: ${item.selectedSize}</span>
              <span class="checkout-qty-tag">QTY: ${item.quantity}</span>
            </div>
          </div>
          <div class="checkout-item-price font-heading text-accent">
            ${window.SoleShiftPayment.formatCurrency(item.price * item.quantity)}
          </div>
        </div>
      `).join('');
    }

    const subtotal = window.SoleShiftCart.getSubtotal();
    if (subtotalEl) subtotalEl.textContent = window.SoleShiftPayment.formatCurrency(subtotal);
    if (totalEl) totalEl.textContent = window.SoleShiftPayment.formatCurrency(subtotal);
  },

  initInputFormatters: () => {
    const cardNumberInput = document.getElementById('cardNumber');
    const expiryInput = document.getElementById('expiry');
    const phoneInput = document.getElementById('phone');
    const pincodeInput = document.getElementById('pincode');
    const cvvInput = document.getElementById('cvv');

    // Card Number auto-formatter: 1234 5678 9012 3456
    if (cardNumberInput) {
      cardNumberInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, ''); // strip non-digits
        if (value.length > 16) value = value.slice(0, 16);
        
        // Group by 4 digits
        const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formatted;
        
        window.SoleShiftPayment.validateField('cardNumber');
      });
    }

    // Expiry Date auto-formatter: MM/YY
    if (expiryInput) {
      expiryInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, ''); // strip non-digits
        if (value.length > 4) value = value.slice(0, 4);
        
        if (value.length >= 3) {
          value = value.slice(0, 2) + '/' + value.slice(2);
        }
        e.target.value = value;

        window.SoleShiftPayment.validateField('expiry');
      });
    }

    // Phone auto-formatter (10 digits)
    if (phoneInput) {
      phoneInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
        window.SoleShiftPayment.validateField('phone');
      });
    }

    // PIN code auto-formatter (6 digits)
    if (pincodeInput) {
      pincodeInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6);
        window.SoleShiftPayment.validateField('pincode');
      });
    }

    // CVV auto-formatter (3 digits)
    if (cvvInput) {
      cvvInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
        window.SoleShiftPayment.validateField('cvv');
      });
    }

    // Real-time validation for text inputs
    ['fullName', 'email', 'address', 'city'].forEach(fieldId => {
      const input = document.getElementById(fieldId);
      if (input) {
        input.addEventListener('input', () => window.SoleShiftPayment.validateField(fieldId));
      }
    });
  },

  validateField: (fieldId) => {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`error-${fieldId}`);
    if (!input || !errorEl) return true;

    const val = input.value.trim();
    let isValid = true;

    switch (fieldId) {
      case 'fullName':
        isValid = val.length >= 3 && /^[a-zA-Z\s]+$/.test(val);
        break;

      case 'email':
        isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        break;

      case 'phone':
        isValid = /^\d{10}$/.test(val);
        break;

      case 'address':
        isValid = val.length >= 5;
        break;

      case 'city':
        isValid = val.length >= 2;
        break;

      case 'pincode':
        isValid = /^\d{6}$/.test(val);
        break;

      case 'cardNumber':
        const rawCard = val.replace(/\s/g, '');
        isValid = /^\d{16}$/.test(rawCard);
        break;

      case 'expiry':
        if (!/^(0[1-9]|1[0-2])\/([0-9]{2})$/.test(val)) {
          isValid = false;
        } else {
          const [mStr, yStr] = val.split('/');
          const month = parseInt(mStr, 10);
          const year = parseInt('20' + yStr, 10);
          
          const now = new Date();
          const curYear = now.getFullYear();
          const curMonth = now.getMonth() + 1;

          if (year < curYear) {
            isValid = false;
          } else if (year === curYear && month < curMonth) {
            isValid = false;
          } else {
            isValid = true;
          }
        }
        break;

      case 'cvv':
        isValid = /^\d{3}$/.test(val);
        break;
    }

    if (!isValid) {
      input.classList.add('input-error');
      errorEl.classList.add('visible');
    } else {
      input.classList.remove('input-error');
      errorEl.classList.remove('visible');
    }

    return isValid;
  },

  initFormValidation: () => {
    const form = document.getElementById('checkout-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const fields = ['fullName', 'email', 'phone', 'address', 'city', 'pincode', 'cardNumber', 'expiry', 'cvv'];
      let firstInvalidInput = null;
      let allValid = true;

      fields.forEach(fieldId => {
        const isFieldValid = window.SoleShiftPayment.validateField(fieldId);
        if (!isFieldValid) {
          allValid = false;
          if (!firstInvalidInput) {
            firstInvalidInput = document.getElementById(fieldId);
          }
        }
      });

      if (!allValid) {
        if (firstInvalidInput) {
          firstInvalidInput.focus();
          firstInvalidInput.classList.add('shake-anim');
          setTimeout(() => firstInvalidInput.classList.remove('shake-anim'), 400);
        }
        return;
      }

      // If valid, start simulated payment processing animation
      window.SoleShiftPayment.processSimulatedPayment();
    });
  },

  processSimulatedPayment: () => {
    const submitBtn = document.getElementById('pay-submit-btn');
    if (!submitBtn) return;

    // Change button state to PROCESSING...
    submitBtn.disabled = true;
    submitBtn.classList.add('processing-state');
    submitBtn.innerHTML = `PROCESSING... <span class="spinner-loader"></span>`;

    // Wait 1.3 seconds to simulate bank processing
    setTimeout(() => {
      // Generate dynamic order number e.g. SS-74921
      const randomOrderNum = 'SS-' + Math.floor(10000 + Math.random() * 90000);
      
      const confirmedIdEl = document.getElementById('confirmed-order-id');
      if (confirmedIdEl) confirmedIdEl.textContent = `#${randomOrderNum}`;

      // Open Order Success Modal
      const modal = document.getElementById('order-success-modal');
      if (modal) {
        modal.classList.add('active');
      }

      // Clear cart from localStorage and update navbar count
      localStorage.removeItem('soleshift_cart_v1');
      window.SoleShiftCart.updateCartBadge();

    }, 1300);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.SoleShiftPayment.init();
});
