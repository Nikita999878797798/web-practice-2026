const productCards = document.querySelectorAll('.product-card');

function getCartData() {
  return JSON.parse(localStorage.getItem('cleanhouse-cart')) || [];
}

function updateCartData(cart) {
  localStorage.setItem('cleanhouse-cart', JSON.stringify(cart));
  window.dispatchEvent(new Event('cartUpdated'));
}

function syncCardButtons() {
  const cart = getCartData();

  productCards.forEach((card) => {
    const body = card.querySelector('.product-card__body');
    const titleEl = card.querySelector('.product-card__title');
    if (!body || !titleEl) return;

    const title = titleEl.textContent.trim();
    const itemInCart = cart.find((item) => item.title === title);
    const btn = card.querySelector('.product-card__btn');
    let counter = card.querySelector('.product-card__counter');

    if (itemInCart && itemInCart.qty > 0) {
      if (btn) btn.style.display = 'none';

      if (!counter) {
        counter = document.createElement('div');
        counter.className = 'product-card__counter';
        counter.innerHTML = `
          <button type="button" class="btn-reset product-card__counter-btn" data-card-minus aria-label="Уменьшить">−</button>
          <span class="product-card__counter-val">${itemInCart.qty}</span>
          <button type="button" class="btn-reset product-card__counter-btn" data-card-plus aria-label="Увеличить">+</button>
        `;
        body.appendChild(counter);
      } else {
        counter.querySelector('.product-card__counter-val').textContent = itemInCart.qty;
      }
    } else {
      if (counter) counter.remove();
      if (btn) btn.style.display = '';
    }
  });
}

productCards.forEach((card) => {
  card.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.product-card__btn');
    const plusBtn = e.target.closest('[data-card-plus]');
    const minusBtn = e.target.closest('[data-card-minus]');

    if (!addBtn && !plusBtn && !minusBtn) return;

    const cart = getCartData();
    const title = card.querySelector('.product-card__title').textContent.trim();
    const priceRaw = card.querySelector('.product-card__price').textContent;
    const price = parseInt(priceRaw.replace(/\D/g, ''), 10) || 0;
    const existingIndex = cart.findIndex((item) => item.title === title);

    if (addBtn || plusBtn) {
      if (existingIndex !== -1) {
        cart[existingIndex].qty += 1;
      } else {
        cart.push({ title, price, qty: 1 });
      }
    } else if (minusBtn && existingIndex !== -1) {
      if (cart[existingIndex].qty > 1) {
        cart[existingIndex].qty -= 1;
      } else {
        cart.splice(existingIndex, 1);
      }
    }

    updateCartData(cart);
  });
});

window.addEventListener('cartUpdated', syncCardButtons);
syncCardButtons();
