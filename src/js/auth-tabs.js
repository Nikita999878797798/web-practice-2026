const authTabs = document.querySelectorAll('[data-auth-tab]');
const authForms = document.querySelectorAll('[data-auth-form]');

authTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.getAttribute('data-auth-tab');

    authTabs.forEach((t) => t.classList.remove('auth-card__tab--active'));
    tab.classList.add('auth-card__tab--active');

    authForms.forEach((form) => {
      if (form.getAttribute('data-auth-form') === target) {
        form.classList.add('auth-card__form--active');
      } else {
        form.classList.remove('auth-card__form--active');
      }
    });
  });
});
