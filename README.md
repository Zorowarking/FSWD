# SOLE//SHIFT

A high-end, editorial sneaker e-commerce website built with pure vanilla **HTML5**, **CSS3**, and **JavaScript**. Designed with cinematic dark aesthetics, smooth micro-interactions, size validation, persistent local cart management, and a simulated checkout terminal experience.

![SOLE//SHIFT Preview Banner](assets/sneakers/airmax_dn8.png)

---

## 🌟 Features

- **Cinematic Landing Page**: Responsive hero with smooth text reveals, dynamic glow effects, and editorial brand storytelling.
- **Editorial Product Collection**: High-contrast grid catalog featuring 8 architectural sneaker products.
- **Dynamic Category Filtering**: Real-time category filtering (`ALL`, `RUNNING`, `STREET`, `LIFESTYLE`, `PERFORMANCE`) with live count badges and smooth grid transitions without page reloads.
- **Quick View Modal**: Glassmorphism presentation modal featuring full detail view, size pill selection validation, quantity adjustments, and confirmation states.
- **Persistent Shopping Cart**: Size-aware cart system utilizing `localStorage` (`soleshift_cart_v1`) to persist item variations, quantities, subtotals, and animated navbar count badges across sessions.
- **Order Summary Terminal**: Dedicated cart & checkout page with real-time recalculations, line-item removal animations, and zero-item fallback views.
- **Interactive Payment Form Validation**: Real-time inline field validation (Full Name, Email, 10-digit Indian Mobile, Address, City, 6-digit PIN, 16-digit Card Number, MM/YY Expiry, 3-digit CVV) without disruptive browser `alert()` popups.
- **Automatic Input Formatting**: Real-time auto-formatting for Card Number (`1234 5678 9012 3456`) and Expiry Date (`MM/YY`).
- **Simulated Payment & Success Animation**: Button processing state with loader spinner leading into a dark full-screen success modal featuring SVG checkmark drawing animations and dynamic Order ID generation (e.g., `#SS-48291`).
- **Fully Responsive & Accessible**: Seamless performance across mobile (375px+), tablet (768px+), laptop (1024px+), and desktop (1920px+) viewports with native `prefers-reduced-motion` support.

---

## 🛠️ Technologies Used

- **HTML5**: Semantic document architecture, accessible form elements, aria attributes.
- **CSS3**: Custom properties (CSS variables), Grid & Flexbox, SVG animations, glassmorphism backdrop filters, responsive media queries.
- **JavaScript (ES6+)**: Modular vanilla JS (`products.js`, `cart.js`, `modal.js`, `payment.js`, `animations.js`), `localStorage` API, IntersectionObserver scroll reveals.

---

## 📄 Pages Included

1. `index.html` — Landing page & brand story preview.
2. `products.html` — Full editorial sneaker collection with category filtering & quick view.
3. `cart.html` — Shopping cart order summary & item management.
4. `payment.html` — Secure checkout terminal with form validation & animated success screen.

---

## 🚀 How to Run Locally

Since this is a lightweight, pure frontend web application with zero external frameworks or node dependencies:

### Option 1: Direct File Opening
Double-click `index.html` in your file browser or drag it into any standard web browser (Chrome, Firefox, Safari, Edge).

### Option 2: Local HTTP Server (Recommended)
If using VS Code, use the **Live Server** extension, or run a lightweight Python HTTP server from your terminal:

```bash
# Clone or navigate to project directory
cd "fswd project"

# Start Python 3 HTTP server on port 3000
python3 -m http.server 3000
```
Then open your browser and navigate to: `http://localhost:3000`

---

## 📁 Project Structure

```
fswd project/
├── index.html            # Landing page
├── products.html         # Editorial collection catalog
├── cart.html             # Shopping cart order summary
├── payment.html          # Checkout form & success modal
├── css/
│   ├── style.css         # Core CSS design system & component rules
│   ├── animations.css    # Motion keyframes, reveals & micro-interactions
│   └── responsive.css    # Viewport breakpoints (375px - 1920px)
├── js/
│   ├── products.js       # Centralized 8-product catalog data & card HTML generator
│   ├── cart.js           # Size-aware localStorage cart engine & badge pulse
│   ├── modal.js          # Quick View modal logic & inline size validator
│   ├── payment.js        # Checkout form validation, auto-formatters & order processing
│   └── animations.js     # Scroll reveal observers & navbar scroll states
├── assets/
│   └── sneakers/         # High-fidelity sneaker assets (PNG)
└── README.md             # Project documentation
```

---

## 🎓 Academic Info

- **Project**: Full Stack Web Development (FSWD) Coursework Assignment
- **Phase Completed**: Phase 1, Phase 2 & Phase 3 (100% Complete)
- **Developer**: College Student Project
