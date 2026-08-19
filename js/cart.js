/* ==========================================
   SOLE//SHIFT - CART STATE MODULE
   ========================================== */

const CART_STORAGE_KEY = 'soleshift_cart_v1';

window.SoleShiftCart = {
  getCart: () => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Cart retrieval error:", e);
      return [];
    }
  },

  saveCart: (cartItems) => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
      window.SoleShiftCart.updateCartBadge();
    } catch (e) {
      console.error("Cart save error:", e);
    }
  },

  addItem: (product, selectedSize, quantity = 1) => {
    const cart = window.SoleShiftCart.getCart();
    const parsedSize = Number(selectedSize);
    
    // Check if item with same ID and same size already exists
    const existingIndex = cart.findIndex(item => item.id === product.id && Number(item.selectedSize) === parsedSize);
    
    if (existingIndex > -1) {
      cart[existingIndex].quantity += Number(quantity);
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        category: product.category,
        image: product.image,
        price: product.price,
        selectedSize: parsedSize,
        quantity: Number(quantity)
      });
    }
    
    window.SoleShiftCart.saveCart(cart);
    window.SoleShiftCart.triggerBadgeAnimation();
  },

  updateQuantity: (productId, selectedSize, change) => {
    let cart = window.SoleShiftCart.getCart();
    const parsedSize = Number(selectedSize);
    const itemIndex = cart.findIndex(item => item.id === productId && Number(item.selectedSize) === parsedSize);
    
    if (itemIndex > -1) {
      cart[itemIndex].quantity += change;
      if (cart[itemIndex].quantity <= 0) {
        cart.splice(itemIndex, 1);
      }
      window.SoleShiftCart.saveCart(cart);
    }
    return cart;
  },

  removeItem: (productId, selectedSize) => {
    let cart = window.SoleShiftCart.getCart();
    const parsedSize = Number(selectedSize);
    cart = cart.filter(item => !(item.id === productId && Number(item.selectedSize) === parsedSize));
    window.SoleShiftCart.saveCart(cart);
    return cart;
  },

  getTotalCount: () => {
    const cart = window.SoleShiftCart.getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
  },

  getSubtotal: () => {
    const cart = window.SoleShiftCart.getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  updateCartBadge: () => {
    const badgeElements = document.querySelectorAll('.cart-count-badge');
    const totalCount = window.SoleShiftCart.getTotalCount();
    badgeElements.forEach(badge => {
      badge.textContent = totalCount;
    });
  },

  triggerBadgeAnimation: () => {
    const badgeElements = document.querySelectorAll('.cart-count-badge');
    badgeElements.forEach(badge => {
      badge.classList.remove('badge-pulse');
      // Trigger reflow to restart CSS animation
      void badge.offsetWidth;
      badge.classList.add('badge-pulse');
    });
  },

  init: () => {
    document.addEventListener('DOMContentLoaded', () => {
      window.SoleShiftCart.updateCartBadge();
    });
  }
};

window.SoleShiftCart.init();

