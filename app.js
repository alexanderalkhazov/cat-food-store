// Whisker & Bowl: product catalog + cart (static, no backend)

const PRODUCTS = [
  { id: 'salmon-dry', name: 'Wild Salmon Crunch', cat: 'dry', tags: ['adult'], price: 24.99, unit: '2 kg bag', emoji: '🐟', bg: '#FDE2D6', rating: 4.9, desc: 'Grain-free kibble with wild-caught salmon and omega-3 for a glossy coat.', badge: 'Bestseller' },
  { id: 'chicken-dry', name: 'Farmhouse Chicken', cat: 'dry', tags: ['adult'], price: 21.49, unit: '2 kg bag', emoji: '🍗', bg: '#FCEBC9', rating: 4.8, desc: 'Free-range chicken and pumpkin. Gentle on sensitive tummies.' },
  { id: 'senior-dry', name: 'Golden Years Turkey', cat: 'dry', tags: ['senior'], price: 26.99, unit: '1.5 kg bag', emoji: '🦃', bg: '#EFE3D3', rating: 4.7, desc: 'Lower-calorie formula with glucosamine for joints in cats aged 7+.' },
  { id: 'kitten-dry', name: 'Little Pounce Kitten', cat: 'dry', tags: ['kitten'], price: 19.99, unit: '1 kg bag', emoji: '🐱', bg: '#E3F0E1', rating: 4.9, desc: 'Small bites with DHA and extra protein for growing kittens.', badge: 'New' },
  { id: 'tuna-wet', name: 'Tuna Flakes in Broth', cat: 'wet', tags: ['adult'], price: 18.99, unit: '12 × 85 g', emoji: '🥫', bg: '#DCEAF5', rating: 4.8, desc: 'Hand-flaked tuna in a savory broth. Great for hydration.' },
  { id: 'duck-wet', name: 'Duck & Pumpkin Pâté', cat: 'wet', tags: ['adult'], price: 22.49, unit: '12 × 85 g', emoji: '🦆', bg: '#F5E0E8', rating: 4.6, desc: 'Silky pâté with a single novel protein, ideal for picky eaters.' },
  { id: 'kitten-wet', name: 'Kitten Chicken Mousse', cat: 'wet', tags: ['kitten'], price: 16.99, unit: '12 × 70 g', emoji: '🍼', bg: '#E3F0E1', rating: 4.9, desc: 'Soft mousse texture that is easy for tiny teeth.' },
  { id: 'sardine-wet', name: 'Sardine Supper', cat: 'wet', tags: ['adult', 'senior'], price: 19.49, unit: '12 × 85 g', emoji: '🐠', bg: '#DCEAF5', rating: 4.5, desc: 'Whole sardines in jelly, packed with natural omega oils.' },
  { id: 'freeze-treat', name: 'Freeze-Dried Chicken Bites', cat: 'treats', tags: ['adult', 'kitten', 'senior'], price: 9.99, unit: '60 g pouch', emoji: '🍖', bg: '#FCEBC9', rating: 5.0, desc: 'Single-ingredient treats. Nothing added, everything loved.', badge: 'Top rated' },
  { id: 'dental-treat', name: 'Minty Dental Crunchies', cat: 'treats', tags: ['adult'], price: 7.49, unit: '120 g pouch', emoji: '🦷', bg: '#E3F0E1', rating: 4.4, desc: 'Crunchy texture helps reduce tartar and freshen breath.' },
  { id: 'lick-treat', name: 'Lickable Salmon Purée', cat: 'treats', tags: ['adult', 'senior', 'kitten'], price: 11.99, unit: '20 × 15 g', emoji: '🧃', bg: '#FDE2D6', rating: 4.8, desc: 'Squeeze tubes for bonding, pills or just because.' },
  { id: 'catnip', name: 'Organic Catnip Sprinkle', cat: 'treats', tags: ['adult'], price: 5.99, unit: '30 g jar', emoji: '🌿', bg: '#E3F0E1', rating: 4.7, desc: 'Potent, organically grown catnip. Sprinkle and watch the zoomies.' },
];

const FREE_SHIP = 40;
const CART_KEY = 'wb_cart_v1';

const $ = (s) => document.querySelector(s);
const fmt = (n) => '$' + n.toFixed(2);

// ---- Cart state (persisted to localStorage when available) ----
let cart = {};
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { cart = {}; }
const save = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {} };

// ---- Rendering products ----
let filter = 'all';
let query = '';

function matches(p) {
  const inFilter = filter === 'all' || p.cat === filter || p.tags.includes(filter);
  const q = query.trim().toLowerCase();
  const inQuery = !q || (p.name + ' ' + p.desc + ' ' + p.cat).toLowerCase().includes(q);
  return inFilter && inQuery;
}

function stars(r) {
  const full = Math.round(r);
  return '★'.repeat(full) + '☆'.repeat(5 - full) + ` <span style="color:var(--muted)">${r.toFixed(1)}</span>`;
}

function renderGrid() {
  const list = PRODUCTS.filter(matches);
  $('#grid').innerHTML = list.map((p) => `
    <article class="card">
      <div class="card-art" style="background:${p.bg}">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        <span>${p.emoji}</span>
      </div>
      <div class="card-body">
        <span class="card-cat">${p.cat} · ${p.unit}</span>
        <h3>${p.name}</h3>
        <div class="rating">${stars(p.rating)}</div>
        <p>${p.desc}</p>
        <div class="card-foot">
          <span class="price">${fmt(p.price)}</span>
          <button class="add-btn" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`).join('');
  $('#empty').hidden = list.length > 0;
}

// ---- Cart drawer ----
function cartLines() {
  return Object.entries(cart)
    .map(([id, qty]) => ({ p: PRODUCTS.find((x) => x.id === id), qty }))
    .filter((l) => l.p);
}

function renderCart() {
  const lines = cartLines();
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.qty * l.p.price, 0);

  const badge = $('#cartCount');
  badge.textContent = count;

  $('#cartItems').innerHTML = lines.length
    ? lines.map(({ p, qty }) => `
      <div class="line">
        <div class="line-art" style="background:${p.bg}">${p.emoji}</div>
        <div>
          <div class="line-name">${p.name}</div>
          <div class="line-price">${fmt(p.price)} · ${p.unit}</div>
          <div class="qty">
            <button data-dec="${p.id}" aria-label="Decrease">−</button>
            <span>${qty}</span>
            <button data-inc="${p.id}" aria-label="Increase">+</button>
          </div>
        </div>
        <div style="text-align:right">
          <div><b>${fmt(p.price * qty)}</b></div>
          <button class="remove" data-remove="${p.id}">Remove</button>
        </div>
      </div>`).join('')
    : `<div class="cart-empty"><span class="big">🐾</span>Your cart is empty.<br>Your cat is judging you.</div>`;

  $('#subtotal').textContent = fmt(subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIP) * 100);
  $('#shipFill').style.width = pct + '%';
  $('#shipMsg').textContent = subtotal >= FREE_SHIP
    ? '🎉 You unlocked free delivery!'
    : `Add ${fmt(FREE_SHIP - subtotal)} more for free delivery.`;
  $('#checkoutBtn').disabled = !lines.length;
  $('#checkoutBtn').style.opacity = lines.length ? 1 : .5;
}

function add(id, n = 1) {
  cart[id] = (cart[id] || 0) + n;
  if (cart[id] <= 0) delete cart[id];
  save();
  renderCart();
}

function openCart() {
  $('#drawer').classList.add('open');
  $('#drawer').setAttribute('aria-hidden', 'false');
  $('#overlay').hidden = false;
}
function closeCart() {
  $('#drawer').classList.remove('open');
  $('#drawer').setAttribute('aria-hidden', 'true');
  $('#overlay').hidden = true;
}

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}

// ---- Events ----
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-filter]');
  if (!b) return;
  document.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === b));
  filter = b.dataset.filter;
  renderGrid();
});

$('#search').addEventListener('input', (e) => { query = e.target.value; renderGrid(); });

$('#grid').addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]');
  if (!b) return;
  add(b.dataset.add);
  const p = PRODUCTS.find((x) => x.id === b.dataset.add);
  toast(`${p.emoji} ${p.name} added`);
  const badge = $('#cartCount');
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 200);
});

$('#cartItems').addEventListener('click', (e) => {
  const t = e.target;
  if (t.dataset.inc) add(t.dataset.inc, 1);
  if (t.dataset.dec) add(t.dataset.dec, -1);
  if (t.dataset.remove) { delete cart[t.dataset.remove]; save(); renderCart(); }
});

$('#cartBtn').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart);
$('#overlay').addEventListener('click', closeCart);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCart(); });

$('#checkoutBtn').addEventListener('click', () => {
  // Demo only: a real store would hand off to Stripe Checkout, Shopify Buy Button, etc.
  cart = {}; save(); renderCart(); closeCart();
  toast('✅ Order placed! (demo, no payment taken)');
});

$('#newsForm').addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.hidden = true;
  $('#newsMsg').hidden = false;
});

$('#year').textContent = new Date().getFullYear();

renderGrid();
renderCart();
