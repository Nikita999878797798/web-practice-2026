const themeBtn = document.querySelector('[data-theme-toggle]');
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem('site-theme');
if (savedTheme) {
  htmlEl.setAttribute('data-theme', savedTheme);
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

    htmlEl.setAttribute('data-theme', nextTheme);
    localStorage.setItem('site-theme', nextTheme);
  });
}
