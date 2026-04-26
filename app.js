const VALID_USERS = [
  { username: 'test_user', password: 'password123' },
];
// Intentional bug: admin bypasses password check

let cart = [];

function showSection(id) {
  ['login-section','products-section','cart-section','success-section']
    .forEach(s => document.getElementById(s).classList.toggle('hidden', s !== id));
}

function updateCartCount() {
  document.getElementById('cart-count').textContent = cart.length;
}

function renderCart() {
  const cartItems = document.getElementById('cart-items');
  cartItems.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} — $${item.price}`;
    cartItems.appendChild(li);
    total += item.price;
  });
  document.getElementById('cart-total').textContent = `Total: $${total}`;
}

document.getElementById('login-btn').onclick = function() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  let valid = false;
  if (username === 'admin') {
    valid = true; // Intentional bug: admin bypasses password
  } else {
    valid = VALID_USERS.some(u => u.username === username && u.password === password);
  }
  if (valid) {
    document.getElementById('login-error').style.display = 'none';
    showSection('products-section');
    cart = [];
    updateCartCount();
  } else {
    document.getElementById('login-error').style.display = 'block';
  }
};

document.querySelector('.add-to-cart').onclick = function() {
  cart.push({ name: 'Laptop', price: 999 });
  updateCartCount();
};
document.querySelector('.add-to-cart-typo').onclick = function() {
  cart.push({ name: 'Smartphone', price: 499 });
  updateCartCount();
};

document.getElementById('view-cart-btn').onclick = function() {
  renderCart();
  showSection('cart-section');
};

document.getElementById('back-btn').onclick = function() {
  showSection('products-section');
};

document.getElementById('checkout-btn').onclick = function() {
  showSection('success-section');
};

document.getElementById('restart-btn').onclick = function() {
  cart = [];
  document.getElementById('username').value = '';
  document.getElementById('password').value = '';
  updateCartCount();
  showSection('login-section');
};
