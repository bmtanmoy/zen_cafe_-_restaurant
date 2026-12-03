(() => {
  document.documentElement.classList.add('js');

  // ---------- Config ----------
  const CONFIG = {
    phone: '' // e.g. '+8801XXXXXXXXX' (leave empty to hide)
  };

  // ---------- Helpers ----------
  const $ = (id) => document.getElementById(id);
  const money = (n) => `Tk ${n.toLocaleString('en-US')}`;
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const IMG = { wings: 'images/zen-wings.jpg', bites: 'images/zen-fried-bites.jpg' };
  const TAGS = { special: 'Zen Special', new: 'Newly Added', spicy: 'Spicy', chef: "Chef's Choice" };
  const item = (name, price, desc = '', tags = [], img = '') => ({ id: slug(name), name, price, desc, tags, img });

  // ---------- Menu data ----------
  const MENU = [
    { id: 'brunch', title: 'Brunch', short: 'Brunch', items: [
      item('Eggs Benedict', 500, 'Poached egg and bacon on an English muffin, served with hash browns, sausage, grilled tomato and hollandaise sauce.', ['new']),
      item('Shakshuka', 380, 'Perfectly poached eggs simmered in a spiced bell pepper sauce, served with toasted bread.', ['new', 'spicy']),
      item('Daybreak Delight', 380, 'Crispy potatoes, choice of omelette and freshly toasted bread.', ['new'])
    ] },
    { id: 'soup', title: 'Soup', short: 'Soup', items: [
      item('Wild Mushroom', 380, 'Mushroom puree cooked in vegetable stock, thickened with cream.'),
      item('Cream of Chicken', 300, 'Chicken meat cooked in chicken stock, thickened with cream.', ['special']),
      item('Irish Seafood Chowder', 699, 'A rich and hearty blend of tender scallops, crispy beef bacon, creamy potatoes and velvety cream.', ['new'])
    ] },
    { id: 'appetizer', title: 'Appetizer', short: 'Starter', items: [
      item('Crispy Dory Bites', 420, 'Aromatic herbs marinated dory fish served with dill dressing and garden salad.', ['special'], IMG.bites),
      item('Peppery Prawn Skewer', 590, 'Spiced herbs marinated prawns served with mint yoghurt dressing and garden salad.', ['spicy']),
      item('Fried Calamari', 510, 'Crispy fried calamari with a fresh garden salad, lemon vinaigrette and tangy tartar sauce.', ['chef']),
      item('Crispy Prawn Tempura', 490, 'Prawn tempura marinated and deep fried, with wasabi mayo and garden salad in lemon vinaigrette.', ['special']),
      item('Classic Buffalo Wings', 390, 'Marinated chicken wings served with secret hot sauce.', ['spicy'], IMG.wings),
      item('Chicken Vol Au Vent', 590, 'Golden puff pastry filled with creamy, flavorful chicken.', ['new']),
      item('Spicy Chicken Tortilla Roll', 590, 'Soft tortilla filled with spicy chicken and creamy cheese sauce.', ['new', 'spicy']),
      item('Peri Peri Chicken Skewer', 560, 'Juicy chicken skewers marinated in bold, zesty peri peri sauce, grilled to perfection.', ['new', 'spicy'])
    ] },
    { id: 'salad', title: 'Flavors of Salad', short: 'Salad', items: [
      item('Classic Caesar Salad', 580, 'Crisp lettuce, boiled egg, grilled chicken, creamy Caesar dressing and beef bacon.'),
      item('Waldorf Salad', 680, 'Black grapes, red and green apples, crunchy walnuts and crisp iceberg in a creamy dressing.', ['new']),
      item('Mexican Salad', 550, 'Crispy chips, bell peppers, sweet corn, kidney beans and tender chicken, bursting with bold flavors.', ['new', 'spicy']),
      item('Buffalo Garden Crunch', 750, 'Tender chicken breast, crisp iceberg, tomatoes, carrots and red cabbage with a zesty dressing.', ['new', 'spicy'])
    ] },
    { id: 'bites', title: 'Bites in Layers', short: 'Bites', items: [
      item('Zesty Chicken Club Sandwich', 550, 'Classic triple-layered sandwich loaded with juicy chicken, fresh veggies and your choice of spread.'),
      item('Smoked Chicken Croissant Sandwich', 670, 'Flaky croissant filled with smoky chicken.'),
      item('Flame Grilled Chicken Burger', 590, 'Flame grilled chicken patty in a soft bun with lettuce, tomato, onion and sauce, served with fries, tomato dip and coleslaw.'),
      item('Classic Beef Burger', 750, 'Juicy beef burger served with crispy french fries.'),
      item('Crunchy Chicken Wrap', 490, 'Soft tortilla filled with crunchy chicken, a perfect on-the-go snack.', ['spicy']),
      item('Ciabatta Beef Steak Sandwich', 780, 'Tender beef steak slices nestled in freshly baked ciabatta bread.', ['new']),
      item('Roasted Beef Wrap', 560, 'Soft tortilla packed with flavorful roasted beef.', ['spicy'])
    ] },
    { id: 'pasta', title: 'From the Fire Pan', short: 'Pasta', items: [
      item('Tagliatelle Beef Ragu', 850, 'Slow-cooked minced beef with mild spice, over tagliatelle and topped with parmesan cheese.'),
      item('Penne Arrabiata with Chicken', 460, 'Penne tossed in spicy tomato sauce, chili flakes and parsley, served with tender chicken.', ['spicy']),
      item('Fettuccini Alfredo', 630, 'Creamy fettuccini tossed in rich Alfredo sauce, parmesan cheese and tender chicken.'),
      item('Prawn Linguine', 690, 'Succulent prawns cooked with garlic and tossed in pesto sauce with linguine pasta.', ['special'])
    ] },
    { id: 'mains', title: 'From the Mains', short: 'Mains', items: [
      item('Pan Grilled Dory Fish', 640, 'Caper, lemon butter sauce, served with butter rice and grilled vegetables.'),
      item('Stuffed Chicken', 785, 'Served with garlic butter rice or mashed potato, seasonal green vegetables and creamy mushroom sauce.'),
      item('Grilled Greek Chicken', 590, 'Seasonal sauté vegetables, mashed potato or garlic rice and creamy mustard sauce.', ['special']),
      item('Chicken Teriyaki', 590, 'Served with rice or mashed potato and sautéed vegetables.', ['special']),
      item('Jamaican BBQ Chicken', 590, 'Served with garlic rice or mashed potato, grilled veggies and thigh with barbecue sauce.', ['special'])
    ] },
    { id: 'premium', title: 'House of Zen Premium', short: 'Premium', items: [
      item('Lobster Thermidor', 4989, 'Classic French dish with tender lobster, wrapped asparagus, Waldorf salad, rich cream sauce and melted mozzarella, baked to perfection.', ['new']),
      item('Chicken Parmigiana', 950, 'Crispy chicken breast topped with tomato sauce, melted Parmesan and mozzarella, served with a side of pasta.', ['new']),
      item('Beef Filet Mignon Steak', 2499, 'Perfectly cooked beef filet mignon with creamy mashed potatoes and tender asparagus.', ['new']),
      item('Chicken Ballotine', 599, 'Succulent chicken stuffed and rolled, with creamy potato gratin, sautéed spinach and a flavorful sauce.', ['new'])
    ] },
    { id: 'coffee', title: 'Hot Coffee', short: 'Coffee', items: [
      item('Espresso', 130), item('Doppio', 200), item('Macchiato', 215), item('Americano', 170),
      item('Cappuccino', 220), item('Latte', 230), item('Mocha', 250), item('Hot Chocolate', 230),
      item('Flavoured Latte', 290),
      item('Extra Espresso (Add-on)', 80),
      item('Extra Flavoured (Add-on)', 80, 'Caramel, Hazelnut, Vanilla, Cheese Cake, Butterscotch or Tiramisu.')
    ] },
    { id: 'mocktail', title: 'Zen Special Mocktails', short: 'Mocktail', items: [
      item('Trio Fruit Punch', 395, '', ['special']), item('Strawberry Julius', 380, '', ['special']),
      item('Virgin Sangria', 350, '', ['special']), item('Agua Fresca', 400, '', ['special']),
      item('Purple Glacier', 380, '', ['special']), item('Zen Sunset', 395, '', ['special']),
      item('Ocean Mermaid', 330, '', ['special']), item('Sea Breeze', 270, '', ['special']),
      item('Pearl of Ocean', 330, '', ['special'])
    ] },
    { id: 'drinks', title: 'Iced Tea, Shake & Water', short: 'Drinks', items: [
      item('Peach Iced Tea', 290), item('Lemon Iced Tea', 200), item('Orange Mint Iced Tea', 225),
      item('Cookies & Cream Shake', 400),
      item('Mineral Water', null, 'Priced at MRP. Please ask at the counter.')
    ] }
  ];

  const BY_ID = {};
  MENU.forEach((c) => c.items.forEach((d) => { BY_ID[d.id] = d; }));

  // ---------- Cart state ----------
  const loadCart = () => {
    try {
      const raw = JSON.parse(localStorage.getItem('zenCart')) || {};
      const clean = {};
      Object.keys(raw).forEach((id) => {
        if (BY_ID[id] && typeof BY_ID[id].price === 'number' && raw[id] > 0) clean[id] = raw[id];
      });
      return clean;
    } catch (e) { return {}; }
  };
  const saveCart = () => { try { localStorage.setItem('zenCart', JSON.stringify(cart)); } catch (e) { /* ignore */ } };
  let cart = loadCart();

  const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = () => Object.entries(cart).reduce((sum, [id, q]) => sum + BY_ID[id].price * q, 0);

  // ---------- Elements ----------
  const tabsEl = $('menuTabs');
  const gridEl = $('menuGrid');
  const searchEl = $('menuSearch');
  const cartEl = $('cart');
  const overlayEl = $('overlay');
  const toastEl = $('toast');
  const modalEl = $('checkoutModal');
  let activeCat = 'all';
  let toastTimer;

  // ---------- Menu rendering ----------
  const actionHTML = (d) => {
    if (typeof d.price !== 'number') return '';
    const q = cart[d.id] || 0;
    if (!q) return `<button class="add-btn" type="button" data-add="${d.id}">Add to cart</button>`;
    return `<div class="stepper">
      <button type="button" data-dec="${d.id}" aria-label="Remove one ${d.name}">&minus;</button>
      <span>${q}</span>
      <button type="button" data-inc="${d.id}" aria-label="Add one ${d.name}">+</button>
    </div>`;
  };

  const cardHTML = (d, c) => {
    const media = d.img
      ? `<div class="dish-media" data-label="${c.short}"><img src="${d.img}" alt="${d.name}" loading="lazy"></div>`
      : `<div class="dish-media dish-media--ph" data-label="${c.short}"></div>`;
    const tags = d.tags.length
      ? `<ul class="dish-tags">${d.tags.map((t) => `<li class="tag tag--${t}">${TAGS[t]}</li>`).join('')}</ul>`
      : '';
    const price = typeof d.price === 'number' ? money(d.price) : 'MRP';
    return `<article class="card" data-id="${d.id}">
      ${media}
      <div class="card-body">
        ${tags}
        <h4>${d.name}</h4>
        ${d.desc ? `<p class="card-desc">${d.desc}</p>` : ''}
        <div class="card-foot">
          <span class="price">${price}</span>
          <div class="card-action">${actionHTML(d)}</div>
        </div>
      </div>
    </article>`;
  };

  const renderTabs = () => {
    const tabs = [{ id: 'all', title: 'All' }, ...MENU];
    tabsEl.innerHTML = tabs
      .map((t) => `<button type="button" class="tab${t.id === activeCat ? ' is-active' : ''}" data-cat="${t.id}" aria-pressed="${t.id === activeCat}">${t.title}</button>`)
      .join('');
  };

  const renderMenu = () => {
    const q = searchEl.value.trim().toLowerCase();
    const html = MENU
      .filter((c) => activeCat === 'all' || c.id === activeCat)
      .map((c) => {
        const items = c.items.filter((d) => !q || `${d.name} ${d.desc}`.toLowerCase().includes(q));
        if (!items.length) return '';
        return `<section class="menu-cat">
          <header class="cat-head"><h3>${c.title}</h3></header>
          <div class="card-grid">${items.map((d) => cardHTML(d, c)).join('')}</div>
        </section>`;
      })
      .join('');
    gridEl.innerHTML = html || '<p class="menu-empty">No dishes found. Try another word.</p>';
  };

  // Image fallback: if a photo file is missing, show a styled placeholder
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    const wrap = img.closest('.dish-media');
    if (!wrap) return;
    wrap.classList.add('dish-media--ph');
    img.remove();
  }, true);

  // ---------- Cart rendering ----------
  const renderCart = () => {
    const ids = Object.keys(cart);
    const body = $('cartItems');
    if (!ids.length) {
      body.innerHTML = '<p class="cart-empty">Your cart is empty.<br>Add something delicious from the menu.</p>';
    } else {
      body.innerHTML = ids.map((id) => {
        const d = BY_ID[id];
        const q = cart[id];
        return `<div class="cart-item">
          <div>
            <h4>${d.name}</h4>
            <span class="unit">${money(d.price)} each</span>
          </div>
          <span class="cart-line">${money(d.price * q)}</span>
          <div class="stepper">
            <button type="button" data-dec="${id}" aria-label="Remove one ${d.name}">&minus;</button>
            <span>${q}</span>
            <button type="button" data-inc="${id}" aria-label="Add one ${d.name}">+</button>
          </div>
          <button class="remove-btn" type="button" data-remove="${id}">Remove</button>
        </div>`;
      }).join('');
    }
    $('cartSubtotal').textContent = money(cartTotal());
    $('checkoutTotal').textContent = money(cartTotal());
    const countEl = $('cartCount');
    countEl.textContent = cartCount();
    countEl.classList.remove('bump');
    void countEl.offsetWidth;
    countEl.classList.add('bump');

    const count = cartCount();
    $('orderBar').hidden = count === 0;
    $('orderBarCount').textContent = `${count} item${count > 1 ? 's' : ''}`;
    $('orderBarTotal').textContent = money(cartTotal());
    document.body.classList.toggle('has-order', count > 0);
  };

  const syncCards = (id) => {
    document.querySelectorAll(`.card[data-id="${id}"] .card-action`).forEach((el) => {
      el.innerHTML = actionHTML(BY_ID[id]);
    });
  };

  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 1800);
  };

  const change = (id, delta) => {
    if (!BY_ID[id] || typeof BY_ID[id].price !== 'number') return;
    const before = cart[id] || 0;
    const next = before + delta;
    if (next <= 0) delete cart[id]; else cart[id] = next;
    saveCart();
    syncCards(id);
    renderCart();
    if (before === 0 && next > 0) showToast(`${BY_ID[id].name} added to cart`);
  };

  const removeItem = (id) => {
    delete cart[id];
    saveCart();
    syncCards(id);
    renderCart();
  };

  const clearCart = () => {
    const ids = Object.keys(cart);
    cart = {};
    saveCart();
    ids.forEach(syncCards);
    renderCart();
  };

  // ---------- Drawer & modal ----------
  const openCart = () => {
    cartEl.classList.add('is-open');
    overlayEl.classList.add('is-open');
    cartEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };
  const closeCart = () => {
    cartEl.classList.remove('is-open');
    overlayEl.classList.remove('is-open');
    cartEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };
  const openModal = () => {
    $('checkoutForm').hidden = false;
    $('orderDone').hidden = true;
    $('checkoutError').textContent = '';
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };
  const closeModal = () => {
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  // ---------- Events ----------
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-add],[data-inc],[data-dec],[data-remove]');
    if (!t) return;
    if (t.dataset.add) change(t.dataset.add, 1);
    else if (t.dataset.inc) change(t.dataset.inc, 1);
    else if (t.dataset.dec) change(t.dataset.dec, -1);
    else if (t.dataset.remove) removeItem(t.dataset.remove);
  });

  tabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab');
    if (!btn) return;
    activeCat = btn.dataset.cat;
    renderTabs();
    renderMenu();
  });
  searchEl.addEventListener('input', renderMenu);

  $('cartOpen').addEventListener('click', openCart);
  $('orderBar').addEventListener('click', openCart);
  $('heroPicks').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-quick]');
    if (!btn) return;
    activeCat = btn.dataset.quick;
    searchEl.value = '';
    renderTabs();
    renderMenu();
    $('menu').scrollIntoView();
  });
  $('cartClose').addEventListener('click', closeCart);
  overlayEl.addEventListener('click', closeCart);
  $('clearCart').addEventListener('click', clearCart);
  $('checkoutBtn').addEventListener('click', () => {
    if (!cartCount()) { showToast('Your cart is empty'); return; }
    closeCart();
    openModal();
  });
  $('checkoutClose').addEventListener('click', closeModal);
  $('doneClose').addEventListener('click', () => { closeModal(); document.getElementById('menu').scrollIntoView(); });
  modalEl.addEventListener('click', (e) => { if (e.target === modalEl) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeCart();
    closeModal();
  });

  $('orderType').addEventListener('change', (e) => {
    $('addressField').hidden = e.target.value !== 'delivery';
  });

  // ---------- Checkout submit (front-end only) ----------
  $('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const name = f.name.value.trim();
    const phone = f.phone.value.trim();
    const type = f.type.value;
    const address = f.address.value.trim();
    const err = $('checkoutError');

    if (!name) { err.textContent = 'Please enter your name.'; return; }
    if (phone.replace(/\D/g, '').length < 10) { err.textContent = 'Please enter a valid phone number.'; return; }
    if (type === 'delivery' && !address) { err.textContent = 'Please enter your delivery address.'; return; }
    if (!cartCount()) { err.textContent = 'Your cart is empty.'; return; }
    err.textContent = '';

    const orderId = `ZEN-${String(Date.now()).slice(-6)}`;
    const list = $('doneList');
    list.textContent = '';
    Object.entries(cart).forEach(([id, q]) => {
      const li = document.createElement('li');
      const left = document.createElement('span');
      const right = document.createElement('span');
      left.textContent = `${q} × ${BY_ID[id].name}`;
      right.textContent = money(BY_ID[id].price * q);
      li.append(left, right);
      list.append(li);
    });
    $('doneName').textContent = name;
    $('doneId').textContent = orderId;
    $('doneTotal').textContent = money(cartTotal());

    clearCart();
    f.reset();
    $('addressField').hidden = true;
    f.hidden = true;
    $('orderDone').hidden = false;
  });

  // ---------- Contact form ----------
  $('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const msg = $('contactMsg');
    if (!f.name.value.trim() || !f.phone.value.trim() || !f.message.value.trim()) {
      msg.textContent = 'Please fill in your name, phone and message.';
      return;
    }
    msg.textContent = 'Thank you! We will get back to you soon.';
    f.reset();
  });

  // ---------- Header, nav, scroll effects ----------
  const header = $('siteHeader');
  const nav = $('nav');
  const toggle = $('navToggle');
  const setNav = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active nav link while scrolling
  const links = Array.from(document.querySelectorAll('.nav-link'));
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${en.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));

    const reveal = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-visible');
        obs.unobserve(en.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  // ---------- Init ----------

  
  if (CONFIG.phone) {
    $('phoneText').textContent = CONFIG.phone;
    $('phoneItem').hidden = false;
  }
  $('year').textContent = new Date().getFullYear();
  renderTabs();
  renderMenu();
  renderCart();
})();