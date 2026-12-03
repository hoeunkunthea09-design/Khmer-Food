var cart = {};
try {
  cart = JSON.parse(localStorage.getItem('khmerCart')) || {};
} catch (e) {
  cart = {};
}

var countEl = document.getElementById('cart-count');
var panel = document.getElementById('cart-panel');
var toast = document.getElementById('toast');
var cartLink = document.getElementById('cart-link');

function saveCart() {
  try {
    localStorage.setItem('khmerCart', JSON.stringify(cart));
  } catch (e) {}
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(function () { toast.classList.remove('show'); }, 1800);
}

function render() {
  var list = document.getElementById('cart-items');
  var total = 0, count = 0;
  list.innerHTML = '';
  Object.keys(cart).forEach(function (name) {
    var item = cart[name];
    total += item.price * item.qty;
    count += item.qty;
    var li = document.createElement('li');
    li.textContent = name + ' x ' + item.qty + ' — $' + (item.price * item.qty).toFixed(2);
    list.appendChild(li);
  });
  if (count === 0) { list.innerHTML = '<li>Your cart is empty.</li>'; }
  countEl.textContent = count;
  document.getElementById('cart-total').textContent = total.toFixed(2);
}

function addToCart(name, price) {
  if (!cart[name]) { cart[name] = { price: price, qty: 0 }; }
  cart[name].qty += 1;
  saveCart();
  render();
  showToast(name + ' added to cart');
  cartLink.classList.add('bump');
  setTimeout(function () { cartLink.classList.remove('bump'); }, 300);
}

// Buy Now buttons on the menu (index.html)
document.querySelectorAll('.buy-btn[data-name]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    addToCart(btn.dataset.name, parseFloat(btn.dataset.price));
  });
});

cartLink.addEventListener('click', function (e) {
  e.preventDefault();
  panel.classList.remove('hidden');
});
document.getElementById('close-btn').addEventListener('click', function () {
  panel.classList.add('hidden');
});
document.getElementById('checkout-btn').addEventListener('click', function () {
  if (Object.keys(cart).length === 0) { showToast('Your cart is empty'); return; }
  cart = {};
  saveCart();
  render();
  panel.classList.add('hidden');
  showToast('Thank you! Your order has been received.');
});

render();