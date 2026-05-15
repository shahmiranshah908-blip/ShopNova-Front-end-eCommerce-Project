

// ===== PAGE ROUTER =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (el) { el.classList.add('active'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
}

// ===== CART COUNTER =====
let cartCount = 3;
function addToCart(e) {
  if (e) e.stopPropagation();
  cartCount++;
  document.getElementById('cartBadge').textContent = cartCount;
  showToast('✓ Item added to cart!', 'success');
}
function updateCart() { /* live update placeholder which updates the cart count in real-time */ }

// ===== TOAST =====
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast show ' + type;
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ===== COUNTDOWN TIMER =====
let totalSecs = 4 * 86400 + 13 * 3600 + 34 * 60 + 56;
setInterval(() => {
  if (totalSecs <= 0) return;
  totalSecs--;
  const d = Math.floor(totalSecs / 86400);
  const h = Math.floor((totalSecs % 86400) / 3600);
  const m = Math.floor((totalSecs % 3600) / 60);
  const s = totalSecs % 60;
  const pad = n => String(n).padStart(2, '0');
  const dEl = document.getElementById('t-days');
  const hEl = document.getElementById('t-hours');
  const mEl = document.getElementById('t-mins');
  const sEl = document.getElementById('t-secs');
  if (dEl) dEl.textContent = pad(d);
  if (hEl) hEl.textContent = pad(h);
  if (mEl) mEl.textContent = pad(m);
  if (sEl) sEl.textContent = pad(s);
}, 1000);

// ===== IMAGE GALLERY =====
function changeImg(thumb, url) {
  document.getElementById('mainImg').src = url;
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

// ===== TABS =====
function switchTab(btn, tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-' + tab).classList.add('active');
}

// ===== QTY CONTROL =====
function changeQty(delta) {
  const inp = document.getElementById('qtyInput');
  if (inp) inp.value = Math.max(1, +inp.value + delta);
}

// ===== PRICE TIERS =====
document.querySelectorAll('.tier').forEach(t => {
  t.addEventListener('click', function() {
    document.querySelectorAll('.tier').forEach(x => x.classList.remove('active'));
    this.classList.add('active');
  });
});

// ===== SIZE/COLOR CHIPS =====
document.querySelectorAll('.option-chips').forEach(group => {
  group.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', function() {
      group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      this.classList.add('active');
    });
  });
});

// ===== VIEW TOGGLE =====
function setView(mode) {
  const grid = document.getElementById('listingGrid');
  const gBtn = document.getElementById('gridBtn');
  const lBtn = document.getElementById('listBtn');
  if (mode === 'list') {
    grid.classList.add('list-view');
    lBtn.classList.add('active');
    gBtn.classList.remove('active');
  } else {
    grid.classList.remove('list-view');
    gBtn.classList.add('active');
    lBtn.classList.remove('active');
  }
}

// ===== PAGINATION =====
document.querySelectorAll('.page-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.page-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
  });
});

// ===== SEARCH =====
function handleSearch() {
  const val = document.getElementById('searchInput').value.trim();
  if (val) { showPage('listing'); showToast('🔍 Searching for: ' + val); }
}
document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSearch();
});

// ===== FAV BUTTONS =====
document.querySelectorAll('.fav-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    this.textContent = this.textContent === '♡' ? '♥' : '♡';
    this.style.color = this.textContent === '♥' ? 'var(--danger)' : '';
    showToast(this.textContent === '♥' ? '❤️ Added to wishlist' : 'Removed from wishlist');
  });
});

// ===== CART REMOVE  for the next =====
document.querySelectorAll('.cart-remove').forEach(btn => {
  btn.addEventListener('click', function() {
    const row = this.closest('.cart-item-row');
    row.style.opacity = '0';
    row.style.transform = 'translateX(20px)';
    row.style.transition = 'all 0.3s';
    setTimeout(() => row.remove(), 300);
    cartCount = Math.max(0, cartCount - 1);
    document.getElementById('cartBadge').textContent = cartCount;
    showToast('Item removed from cart');
  });
});

// ===== COUPON function =====
document.querySelector('.btn-coupon').addEventListener('click', function() {
  const input = document.querySelector('.coupon-input');
  if (input.value.trim()) {
    showToast('🎉 Coupon applied! -$60.00 saved', 'success');
  } else {
    showToast('Please enter a coupon code');
  }
});
