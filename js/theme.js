/* ==========================================
   SOLE//SHIFT - THEME TOGGLE CONTROLLER
   ========================================== */

(function () {
  // Apply saved theme immediately before DOM render to prevent white/dark flash
  const savedTheme = localStorage.getItem('soleshift_theme') || 'dark';
  if (savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();

window.SoleShiftTheme = {
  init: function () {
    const currentTheme = localStorage.getItem('soleshift_theme') || 'dark';
    window.SoleShiftTheme.setTheme(currentTheme);

    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const activeTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
        window.SoleShiftTheme.setTheme(nextTheme);
      });
    });
  },

  setTheme: function (theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('soleshift_theme', theme);

    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach(btn => {
      const iconSpan = btn.querySelector('.theme-icon');
      const textSpan = btn.querySelector('.theme-text');
      
      if (theme === 'light') {
        if (iconSpan) iconSpan.textContent = '☀️';
        if (textSpan) textSpan.textContent = 'LIGHT';
        btn.setAttribute('aria-label', 'Switch to Dark Mode');
      } else {
        if (iconSpan) iconSpan.textContent = '🌙';
        if (textSpan) textSpan.textContent = 'DARK';
        btn.setAttribute('aria-label', 'Switch to Light Mode');
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.SoleShiftTheme.init();
});
