// Whisker & Bowl: catalog, cart and demo checkout (static, no backend)

const PRODUCTS = [
  { id: 'salmon-dry',   name: 'Wild Salmon Crunch',        cat: 'dry',    tags: ['adult'],                     price: 24.99, unit: '2 kg bag',    pack: 'bag',   icon: 'fish',  color: '#E4572E', accent: '#9E2F12', bg: '#FDE2D6', label: 'SALMON',  rating: 4.9, desc: 'Grain-free kibble with wild-caught salmon and omega-3 for a glossy coat.', badge: 'Bestseller' },
  { id: 'chicken-dry',  name: 'Farmhouse Chicken',         cat: 'dry',    tags: ['adult'],                     price: 21.49, unit: '2 kg bag',    pack: 'bag',   icon: 'drum',  color: '#E9A23B', accent: '#8A5A0E', bg: '#FCEBC9', label: 'CHICKEN', rating: 4.8, desc: 'Free-range chicken and pumpkin. Gentle on sensitive tummies.' },
  { id: 'senior-dry',   name: 'Golden Years Turkey',       cat: 'dry',    tags: ['senior'],                    price: 26.99, unit: '1.5 kg bag',  pack: 'bag',   icon: 'bird',  color: '#7B5E57', accent: '#3F2E29', bg: '#EFE3D3', label: 'SENIOR',  rating: 4.7, desc: 'Lower-calorie formula with glucosamine for joints in cats aged 7+.' },
  { id: 'kitten-dry',   name: 'Little Pounce Kitten',      cat: 'dry',    tags: ['kitten'],                    price: 19.99, unit: '1 kg bag',    pack: 'bag',   icon: 'paw',   color: '#4E9F6B', accent: '#24573A', bg: '#E3F0E1', label: 'KITTEN',  rating: 4.9, desc: 'Small bites with DHA and extra protein for growing kittens.', badge: 'New' },
  { id: 'tuna-wet',     name: 'Tuna Flakes in Broth',      cat: 'wet',    tags: ['adult'],                     price: 18.99, unit: '12 × 85 g',   pack: 'can',   icon: 'fish',  color: '#3D7CB8', accent: '#1F4C78', bg: '#DCEAF5', label: 'TUNA',    rating: 4.8, desc: 'Hand-flaked tuna in a savory broth. Great for hydration.' },
  { id: 'duck-wet',     name: 'Duck & Pumpkin Pâté',       cat: 'wet',    tags: ['adult'],                     price: 22.49, unit: '12 × 85 g',   pack: 'can',   icon: 'bird',  color: '#B5487A', accent: '#6E2148', bg: '#F5E0E8', label: 'DUCK',    rating: 4.6, desc: 'Silky pâté with a single novel protein, ideal for picky eaters.' },
  { id: 'kitten-wet',   name: 'Kitten Chicken Mousse',     cat: 'wet',    tags: ['kitten'],                    price: 16.99, unit: '12 × 70 g',   pack: 'can',   icon: 'paw',   color: '#4E9F6B', accent: '#24573A', bg: '#E3F0E1', label: 'KITTEN',  rating: 4.9, desc: 'Soft mousse texture that is easy for tiny teeth.' },
  { id: 'sardine-wet',  name: 'Sardine Supper',            cat: 'wet',    tags: ['adult', 'senior'],           price: 19.49, unit: '12 × 85 g',   pack: 'can',   icon: 'fish',  color: '#5A6C8A', accent: '#2E3A50', bg: '#E2E7F0', label: 'SARDINE', rating: 4.5, desc: 'Whole sardines in jelly, packed with natural omega oils.' },
  { id: 'freeze-treat', name: 'Freeze-Dried Chicken Bites', cat: 'treats', tags: ['adult', 'kitten', 'senior'], price: 9.99,  unit: '60 g pouch',  pack: 'pouch', icon: 'drum',  color: '#E9A23B', accent: '#8A5A0E', bg: '#FCEBC9', label: 'BITES',   rating: 5.0, desc: 'Single-ingredient treats. Nothing added, everything loved.', badge: 'Top rated' },
  { id: 'dental-treat', name: 'Minty Dental Crunchies',    cat: 'treats', tags: ['adult'],                     price: 7.49,  unit: '120 g pouch', pack: 'pouch', icon: 'tooth', color: '#3FA7A0', accent: '#1D6560', bg: '#DDF2F0', label: 'DENTAL',  rating: 4.4, desc: 'Crunchy texture helps reduce tartar and freshen breath.' },
  { id: 'lick-treat',   name: 'Lickable Salmon Purée',     cat: 'treats', tags: ['adult', 'senior', 'kitten'], price: 11.99, unit: '20 × 15 g',   pack: 'pouch', icon: 'drop',  color: '#E4572E', accent: '#9E2F12', bg: '#FDE2D6', label: 'PURÉE',   rating: 4.8, desc: 'Squeeze tubes for bonding, pills or just because.' },
  { id: 'catnip',       name: 'Organic Catnip Sprinkle',   cat: 'treats', tags: ['adult'],                     price: 5.99,  unit: '30 g jar',    pack: 'jar',   icon: 'leaf',  color: '#6BA548', accent: '#35611E', bg: '#E6F1DC', label: 'CATNIP',  rating: 4.7, desc: 'Potent, organically grown catnip. Sprinkle and watch the zoomies.' },
];

const FREE_SHIP = 40;
const SHIP_COST = 4.99;
const CART_KEY = 'wb_cart_v2';

const $ = (s) => document.querySelector(s);
const fmt = (n) => '$' + n.toFixed(2);
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- Product packaging art (inline SVG, consistent on every device) ----------
const CREAM = '#FFF8EF';

function icon(kind, c) {
  switch (kind) {
    case 'fish':  return `<g fill="${c}"><path d="M-17 0c6-9 18-11 27-4l7-6v20l-7-6c-9 7-21 5-27-4z"/><circle cx="-8" cy="-2" r="2" fill="${CREAM}"/></g>`;
    case 'drum':  return `<g fill="${c}"><ellipse cx="-4" cy="-4" rx="12" ry="10" transform="rotate(-35 -4 -4)"/><rect x="3" y="2" width="6" height="14" rx="3" transform="rotate(-45 6 9)"/><circle cx="13" cy="12" r="4"/><circle cx="9" cy="16" r="4"/></g>`;
    case 'bird':  return `<g fill="${c}"><ellipse cx="-2" cy="4" rx="14" ry="10"/><circle cx="9" cy="-8" r="7"/><path d="M15 -9l7 2-7 3z"/><path d="M-16 2l-6-6 2 10z"/><circle cx="10" cy="-9" r="1.6" fill="${CREAM}"/></g>`;
    case 'paw':   return `<g fill="${c}"><ellipse cx="0" cy="6" rx="10" ry="8"/><circle cx="-12" cy="-4" r="4.5"/><circle cx="-5" cy="-12" r="4.5"/><circle cx="5" cy="-12" r="4.5"/><circle cx="12" cy="-4" r="4.5"/></g>`;
    case 'tooth': return `<path fill="${c}" d="M-12-14c5-3 8 0 12 0s7-3 12 0c5 4 2 14-1 20-2 5-2 12-5 12-3 0-3-10-6-10s-3 10-6 10c-3 0-3-7-5-12-3-6-6-16-1-20z"/>`;
    case 'drop':  return `<path fill="${c}" d="M0-18c7 10 13 16 13 24A13 13 0 0 1-13 6c0-8 6-14 13-24z"/>`;
    case 'leaf':  return `<g fill="${c}"><path d="M-14 14C-14-6 0-16 16-16 16 2 6 16-14 14z"/><path d="M-14 14L8-8" stroke="${CREAM}" stroke-width="2"/></g>`;
    default:      return '';
  }
}

function packArt(p) {
  const { color: c, accent: a, label, pack } = p;
  const ic = icon(p.icon, a);
  const brand = `<text x="60" y="__Y__" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="700" font-size="6.5" letter-spacing="1.2" fill="${CREAM}" opacity=".9">WHISKER &amp; BOWL</text>`;
  const name = (y, fill = CREAM, size = 11) => `<text x="60" y="${y}" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="${size}" letter-spacing=".5" fill="${fill}">${esc(label)}</text>`;

  if (pack === 'bag') {
    return `<svg viewBox="0 0 120 150" role="img" aria-label="${esc(p.name)} bag">
      <path d="M22 8h76l2 16H20z" fill="${a}"/>
      <path d="M22 12h76" stroke="${CREAM}" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="3 3"/>
      <path d="M20 22h80l6 116a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z" fill="${c}"/>
      <path d="M20 22h14l-6 124h-6a8 8 0 0 1-8-8z" fill="#fff" opacity=".12"/>
      ${brand.replace('__Y__', '40')}
      <circle cx="60" cy="80" r="27" fill="${CREAM}"/>
      <g transform="translate(60 80)">${ic}</g>
      ${name(128)}
      <rect x="40" y="134" width="40" height="5" rx="2.5" fill="${CREAM}" opacity=".35"/>
    </svg>`;
  }
  if (pack === 'can') {
    return `<svg viewBox="0 0 120 150" role="img" aria-label="${esc(p.name)} can">
      <rect x="20" y="38" width="80" height="100" rx="8" fill="${c}"/>
      <rect x="20" y="38" width="14" height="100" fill="#fff" opacity=".14"/>
      <ellipse cx="60" cy="138" rx="40" ry="8" fill="${a}"/>
      <rect x="20" y="66" width="80" height="48" fill="${CREAM}"/>
      <g transform="translate(60 84) scale(.8)">${ic}</g>
      ${name(108, a, 10.5)}
      <ellipse cx="60" cy="38" rx="40" ry="10" fill="#D7D2CB"/>
      <ellipse cx="60" cy="38" rx="33" ry="7" fill="#C4BDB4"/>
      <rect x="52" y="33" width="16" height="7" rx="3.5" fill="none" stroke="#9C948A" stroke-width="2"/>
      ${brand.replace('__Y__', '58')}
      <text x="60" y="128" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="700" font-size="7" fill="${CREAM}">12 PACK</text>
    </svg>`;
  }
  if (pack === 'pouch') {
    return `<svg viewBox="0 0 120 150" role="img" aria-label="${esc(p.name)} pouch">
      <path d="M26 10h68a6 6 0 0 1 6 6v118a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10V16a6 6 0 0 1 6-6z" fill="${c}"/>
      <path d="M20 16a6 6 0 0 1 6-6h10v134h-6a10 10 0 0 1-10-10z" fill="#fff" opacity=".12"/>
      <path d="M20 26h80" stroke="${a}" stroke-width="3"/>
      <path d="M94 10l6 6" stroke="${CREAM}" stroke-width="2"/>
      <circle cx="60" cy="18" r="3.5" fill="${CREAM}" opacity=".8"/>
      ${brand.replace('__Y__', '42')}
      <rect x="32" y="52" width="56" height="56" rx="18" fill="${CREAM}"/>
      <g transform="translate(60 80)">${ic}</g>
      ${name(128)}
    </svg>`;
  }
  // jar
  return `<svg viewBox="0 0 120 150" role="img" aria-label="${esc(p.name)} jar">
    <rect x="30" y="14" width="60" height="20" rx="5" fill="${a}"/>
    <path d="M30 20h60M30 26h60" stroke="${CREAM}" stroke-opacity=".3" stroke-width="1.5"/>
    <path d="M28 34h64a6 6 0 0 1 6 6v94a10 10 0 0 1-10 10H32a10 10 0 0 1-10-10V40a6 6 0 0 1 6-6z" fill="#EAF3E2" stroke="${a}" stroke-width="2"/>
    <path d="M23 96h74v38a10 10 0 0 1-10 10H33a10 10 0 0 1-10-10z" fill="${c}"/>
    <rect x="34" y="50" width="52" height="40" rx="10" fill="${CREAM}" stroke="${a}" stroke-width="1.5"/>
    <g transform="translate(60 70) scale(.75)">${ic}</g>
    ${name(126)}
    <rect x="28" y="40" width="7" height="94" rx="3.5" fill="#fff" opacity=".5"/>
  </svg>`;
}

const EMPTY_BOWL = `<svg viewBox="0 0 80 80" aria-hidden="true"><ellipse cx="40" cy="66" rx="30" ry="5" fill="#2B211812"/><path d="M12 42h56l-6 20H18z" fill="#E4572E"/><ellipse cx="40" cy="42" rx="28" ry="6" fill="#C4421D"/><g fill="#B8A898"><ellipse cx="40" cy="24" rx="6" ry="5"/><circle cx="31" cy="17" r="3"/><circle cx="36" cy="12" r="3"/><circle cx="44" cy="12" r="3"/><circle cx="49" cy="17" r="3"/></g></svg>`;

// ---------- State ----------
let cart = {};
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { cart = {}; }
for (const id of Object.keys(cart)) { if (!byId(id) || !(cart[id] > 0)) delete cart[id]; }
const save = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* storage unavailable */ } };

let filter = 'all';
let query = '';

// ---------- Products ----------
function matches(p) {
  const inFilter = filter === 'all' || p.cat === filter || p.tags.includes(filter);
  const q = query.trim().toLowerCase();
  const inQuery = !q || [p.name, p.desc, p.cat, p.label, ...p.tags].join(' ').toLowerCase().includes(q);
  return inFilter && inQuery;
}

function stars(r) {
  const full = Math.round(r);
  return `<span aria-hidden="true">${'★'.repeat(full)}${'☆'.repeat(5 - full)}</span><span>${r.toFixed(1)}</span>`;
}

function renderGrid() {
  const list = PRODUCTS.filter(matches);
  $('#grid').innerHTML = list.map((p, i) => `
    <article class="card" style="animation-delay:${Math.min(i, 8) * 30}ms">
      <div class="card-art" style="background:${p.bg}">
        ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ''}
        ${packArt(p)}
      </div>
      <div class="card-body">
        <span class="card-cat">${esc(p.cat)} · ${esc(p.unit)}</span>
        <h3>${esc(p.name)}</h3>
        <div class="rating" aria-label="Rated ${p.rating} out of 5">${stars(p.rating)}</div>
        <p>${esc(p.desc)}</p>
        <div class="card-foot">
          <span class="price">${fmt(p.price)}</span>
          <button class="add-btn" data-add="${p.id}" aria-label="Add ${esc(p.name)} to cart">Add to cart</button>
        </div>
      </div>
    </article>`).join('');
  $('#empty').hidden = list.length > 0;
  $('#resultCount').textContent = list.length === PRODUCTS.length
    ? `${list.length} products`
    : `${list.length} of ${PRODUCTS.length} products`;
}

// ---------- Cart ----------
function lines() {
  return Object.entries(cart).map(([id, qty]) => ({ p: byId(id), qty })).filter((l) => l.p);
}
function totals() {
  const ls = lines();
  const count = ls.reduce((s, l) => s + l.qty, 0);
  const subtotal = ls.reduce((s, l) => s + l.qty * l.p.price, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIP ? 0 : SHIP_COST;
  return { ls, count, subtotal, shipping, total: subtotal + shipping };
}

function renderCart() {
  const { ls, count, subtotal } = totals();
  const badge = $('#cartCount');
  badge.textContent = count > 99 ? '99+' : count;
  badge.classList.toggle('zero', count === 0);
  $('#cartBtn').setAttribute('aria-label', `Open cart, ${count} item${count === 1 ? '' : 's'}`);

  $('#cartItems').innerHTML = ls.length
    ? ls.map(({ p, qty }) => `
      <div class="line">
        <div class="line-art" style="background:${p.bg}">${packArt(p)}</div>
        <div>
          <div class="line-name">${esc(p.name)}</div>
          <div class="line-price">${fmt(p.price)} · ${esc(p.unit)}</div>
          <div class="qty">
            <button data-dec="${p.id}" aria-label="Decrease quantity of ${esc(p.name)}">−</button>
            <span aria-live="polite">${qty}</span>
            <button data-inc="${p.id}" aria-label="Increase quantity of ${esc(p.name)}">+</button>
          </div>
        </div>
        <div class="line-right">
          <b>${fmt(p.price * qty)}</b>
          <button class="remove" data-remove="${p.id}">Remove</button>
        </div>
      </div>`).join('')
    : `<div class="cart-empty">${EMPTY_BOWL}<p>Your cart is empty.<br>Miso is judging you.</p><button class="btn btn-ghost" id="browseBtn">Browse the menu</button></div>`;

  $('#drawerFoot').hidden = ls.length === 0;
  $('#subtotal').textContent = fmt(subtotal);
  const fill = $('#shipFill');
  fill.style.width = Math.min(100, (subtotal / FREE_SHIP) * 100) + '%';
  fill.classList.toggle('done', subtotal >= FREE_SHIP);
  $('#shipMsg').textContent = subtotal >= FREE_SHIP
    ? 'You unlocked free delivery!'
    : `Add ${fmt(FREE_SHIP - subtotal)} more for free delivery.`;
}

function setQty(id, qty) {
  if (qty <= 0) delete cart[id]; else cart[id] = Math.min(qty, 99);
  save();
  renderCart();
}

// ---------- Overlays (menu, drawer, modal) ----------
let lastFocus = null;
function lockScroll() {
  const anyOpen = $('#drawer').classList.contains('open') || !$('#modal').hidden || $('#nav').classList.contains('open');
  document.body.classList.toggle('locked', anyOpen);
}

function setMenu(open) {
  $('#nav').classList.toggle('open', open);
  $('#navScrim').hidden = !open;
  $('#menuBtn').setAttribute('aria-expanded', String(open));
  $('#menuBtn').setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  lockScroll();
}

function openCart() {
  setMenu(false);
  lastFocus = document.activeElement;
  $('#drawer').classList.add('open');
  $('#drawer').setAttribute('aria-hidden', 'false');
  $('#overlay').hidden = false;
  lockScroll();
  setTimeout(() => $('#closeCart').focus(), 50);
}
function closeCart(restore = true) {
  $('#drawer').classList.remove('open');
  $('#drawer').setAttribute('aria-hidden', 'true');
  $('#overlay').hidden = true;
  lockScroll();
  if (restore && lastFocus) lastFocus.focus();
}

function renderSummary() {
  const { ls, subtotal, shipping, total } = totals();
  $('#summary').innerHTML = `
    <h4>Order summary</h4>
    ${ls.map(({ p, qty }) => `<div class="sum-line"><span>${qty} × ${esc(p.name)}</span><span>${fmt(p.price * qty)}</span></div>`).join('')}
    <div class="sum-line"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
    <div class="sum-line"><span>Delivery</span><span>${shipping ? fmt(shipping) : 'Free'}</span></div>
    <div class="sum-line sum-total"><span>Total</span><span>${fmt(total)}</span></div>`;
  $('#placeOrder').textContent = `Place order · ${fmt(total)}`;
}

function openModal() {
  if (!totals().ls.length) return;
  $('#toast').classList.remove('show');
  closeCart(false);
  renderSummary();
  $('#checkoutView').hidden = false;
  $('#doneView').hidden = true;
  $('#modal').hidden = false;
  lockScroll();
  setTimeout(() => $('#cName').focus(), 50);
}
function closeModal() {
  $('#modal').hidden = true;
  lockScroll();
  $('#cartBtn').focus();
}

// ---------- Toast ----------
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2000);
}

// ---------- Validation ----------
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function validateField(input) {
  const v = input.value.trim();
  let msg = '';
  if (!v) msg = 'Required';
  else if (input.type === 'email' && !EMAIL_RE.test(v)) msg = 'Enter a valid email';
  input.classList.toggle('invalid', !!msg);
  input.setAttribute('aria-invalid', String(!!msg));
  let err = input.parentElement.querySelector('.err');
  if (msg) {
    if (!err) { err = document.createElement('span'); err.className = 'err'; input.after(err); }
    err.textContent = msg;
  } else if (err) err.remove();
  return !msg;
}

// ---------- Events ----------
$('#menuBtn').addEventListener('click', () => setMenu(!$('#nav').classList.contains('open')));
$('#navScrim').addEventListener('click', () => setMenu(false));
$('#nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-filter]');
  if (!b) return;
  filter = b.dataset.filter;
  document.querySelectorAll('.chip').forEach((c) => {
    const on = c === b;
    c.classList.toggle('active', on);
    c.setAttribute('aria-pressed', String(on));
  });
  b.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' });
  renderGrid();
});

$('#search').addEventListener('input', (e) => { query = e.target.value; renderGrid(); });

$('#clearFilters').addEventListener('click', () => {
  query = ''; $('#search').value = '';
  $('[data-filter="all"]').click();
});

$('#grid').addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]');
  if (!b) return;
  const p = byId(b.dataset.add);
  setQty(p.id, (cart[p.id] || 0) + 1);
  toast(`${p.name} added to cart`);
  b.classList.add('added');
  b.textContent = 'Added ✓';
  setTimeout(() => { b.classList.remove('added'); b.textContent = 'Add to cart'; }, 1200);
  const badge = $('#cartCount');
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 200);
});

$('#cartItems').addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.inc) setQty(t.dataset.inc, (cart[t.dataset.inc] || 0) + 1);
  else if (t.dataset.dec) setQty(t.dataset.dec, (cart[t.dataset.dec] || 0) - 1);
  else if (t.dataset.remove) { const p = byId(t.dataset.remove); setQty(p.id, 0); toast(`${p.name} removed`); }
  else if (t.id === 'browseBtn') { closeCart(false); document.getElementById('shop').scrollIntoView(); }
});

$('#cartBtn').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', () => closeCart());
$('#overlay').addEventListener('click', () => closeCart());
$('#checkoutBtn').addEventListener('click', openModal);
$('#closeModal').addEventListener('click', closeModal);
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!$('#modal').hidden) closeModal();
  else if ($('#drawer').classList.contains('open')) closeCart();
  else if ($('#nav').classList.contains('open')) setMenu(false);
});

// Keep focus inside open dialogs
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const box = !$('#modal').hidden ? $('#modal') : $('#drawer').classList.contains('open') ? $('#drawer') : null;
  if (!box) return;
  const f = [...box.querySelectorAll('button, input, a[href]')].filter((el) => el.offsetParent !== null && !el.disabled);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

$('#checkoutForm').addEventListener('input', (e) => { if (e.target.classList.contains('invalid')) validateField(e.target); });
$('#checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const inputs = [...e.target.querySelectorAll('input')];
  const ok = inputs.map(validateField).every(Boolean);
  if (!ok) { e.target.querySelector('.invalid').focus(); return; }
  const { total, count } = totals();
  const orderNo = 'WB-' + Math.floor(100000 + Math.random() * 900000);
  const name = $('#cName').value.trim().split(' ')[0];
  $('#doneMsg').textContent = `Thanks ${name}! Order ${orderNo} (${count} item${count === 1 ? '' : 's'}, ${fmt(total)}) is confirmed. This is a demo, so no payment was taken.`;
  $('#checkoutView').hidden = true;
  $('#doneView').hidden = false;
  e.target.reset();
  cart = {}; save(); renderCart();
  setTimeout(() => $('#doneBtn').focus(), 50);
});
$('#doneBtn').addEventListener('click', closeModal);

$('#newsForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = $('#newsEmail').value.trim();
  if (!EMAIL_RE.test(v)) { $('#newsError').hidden = false; $('#newsEmail').focus(); return; }
  $('#newsError').hidden = true;
  e.target.hidden = true;
  $('#newsMsg').hidden = false;
});
$('#newsEmail').addEventListener('input', () => { $('#newsError').hidden = true; });

window.addEventListener('resize', () => { if (window.innerWidth > 860) setMenu(false); });

$('#year').textContent = new Date().getFullYear();
renderGrid();
renderCart();
