const cartDrawer = document.querySelector('[data-cart-drawer]');
const cartOpenBtn = document.querySelector('[data-cart-open]');
const cartBackBtn = document.querySelector('[data-cart-back]');
const burgerBtn = document.querySelector('[data-burger]');
const cartList = document.querySelector('[data-cart-list]');
const cartEmpty = document.querySelector('[data-cart-empty]');
const cartTotalEl = document.querySelector('[data-cart-total]');
const cartCountEl = document.querySelector('[data-cart-count]');
const cartOrderBtn = document.querySelector('[data-cart-order]');

let cart = JSON.parse(localStorage.getItem('cleanhouse-cart')) || [];

function saveCart() {
  localStorage.setItem('cleanhouse-cart', JSON.stringify(cart));
  window.dispatchEvent(new Event('cartUpdated'));
}

function formatPrice(num) {
  return `${num.toLocaleString('ru-RU')} ₽`;
}

function renderCart() {
  if (!cartList) return;

  cartList.innerHTML = '';
  let totalSum = 0;
  let totalQty = 0;

  cart.forEach((item, index) => {
    totalSum += item.price * item.qty;
    totalQty += item.qty;

    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `
      <div class="cart-item__top">
        <p class="cart-item__name">${item.title}</p>
        <button type="button" class="btn-reset cart-item__remove" aria-label="Удалить" data-remove="${index}">&times;</button>
      </div>
      <div class="cart-item__bottom">
        <div class="cart-item__controls">
          <button type="button" class="btn-reset cart-item__qty-btn" data-minus="${index}">−</button>
          <span class="cart-item__qty">${item.qty}</span>
          <button type="button" class="btn-reset cart-item__qty-btn" data-plus="${index}">+</button>
        </div>
        <span class="cart-item__sum">${formatPrice(item.price * item.qty)}</span>
      </div>
    `;
    cartList.appendChild(li);
  });

  if (cartEmpty) {
    cartEmpty.style.display = cart.length === 0 ? 'block' : 'none';
  }
  if (cartTotalEl) {
    cartTotalEl.textContent = formatPrice(totalSum);
  }
  if (cartCountEl) {
    cartCountEl.textContent = totalQty;
  }
  if (cartOrderBtn) {
    cartOrderBtn.disabled = cart.length === 0;
  }
}

if (cartList) {
  cartList.addEventListener('click', (e) => {
    const plusIdx = e.target.getAttribute('data-plus');
    const minusIdx = e.target.getAttribute('data-minus');
    const removeIdx = e.target.getAttribute('data-remove');

    if (plusIdx !== null) {
      cart[plusIdx].qty += 1;
    } else if (minusIdx !== null) {
      if (cart[minusIdx].qty > 1) {
        cart[minusIdx].qty -= 1;
      } else {
        cart.splice(minusIdx, 1);
      }
    } else if (removeIdx !== null) {
      cart.splice(removeIdx, 1);
    } else {
      return;
    }

    saveCart();
  });
}

if (cartOpenBtn && cartDrawer) {
  cartOpenBtn.addEventListener('click', () => {
    cartDrawer.classList.add('cart-drawer--active');
  });
}

if (cartBackBtn && cartDrawer) {
  cartBackBtn.addEventListener('click', () => {
    cartDrawer.classList.remove('cart-drawer--active');
  });
}

if (burgerBtn && cartDrawer) {
  burgerBtn.addEventListener('click', () => {
    if (!burgerBtn.classList.contains('burger--active')) {
      cartDrawer.classList.remove('cart-drawer--active');
    }
  });
}

if (cartOrderBtn) {
  cartOrderBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    alert('Заказ сформирован! Итоговая сумма: ' + cartTotalEl.textContent);
    cart = [];
    saveCart();
    cartDrawer.classList.remove('cart-drawer--active');
  });
}

window.addEventListener('cartUpdated', () => {
  cart = JSON.parse(localStorage.getItem('cleanhouse-cart')) || [];
  renderCart();
});

renderCart();
