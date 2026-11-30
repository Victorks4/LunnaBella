import gsap from 'gsap';
import './style.css';

const products = [
  { id: 'blazer-pantalona', name: 'Blazer xadrez com calça pantalona', category: 'atemporal', price: 189.9, image: '/img/temp1.jpg', description: 'Alfaiataria em tons neutros para um visual elegante do trabalho ao jantar.', sizes: 'P · M · G' },
  { id: 'blazer-shorts', name: 'Blazer preto com body e shorts', category: 'atemporal', price: 129.9, image: '/img/temp2.jpg', description: 'Uma combinação urbana com blazer oversized e shorts de alfaiataria.', sizes: 'P · M · G' },
  { id: 'vestido-vinho', name: 'Vestido vinho com chapéu', category: 'atemporal', price: 159.9, image: '/img/temp3.jpg', description: 'Vestido com movimento e detalhes delicados para ocasiões especiais.', sizes: 'P · M · G' },
  { id: 'camisa-calca-bege', name: 'Camisa branca e calça bege', category: 'atemporal', price: 179.9, image: '/img/temp4.jpeg', description: 'Uma composição leve e versátil com toque de alfaiataria.', sizes: 'P · M · G' },
  { id: 'vestido-tricot-cinza', name: 'Vestido de tricot cinza', category: 'atemporal', price: 199.9, image: '/img/temp5.png', description: 'Tricot macio e aconchegante para os dias mais frescos.', sizes: 'P · M · G' },
  { id: 'vestido-tricot-claro', name: 'Vestido tricot gola ampla', category: 'atemporal', price: 229.9, image: '/img/vestido-tricot.jpg', description: 'Tricot em tom claro com caimento confortável e detalhe de gola ampla.', sizes: 'P · M · G' },
  { id: 'conjunto-tricot-terracota', name: 'Conjunto tricot terracota', category: 'atemporal', price: 219.9, image: '/img/temp6.png', description: 'Textura confortável e uma cor que traz calor ao look.', sizes: 'P · M · G' },
  { id: 'conjunto-tricot-caramelo', name: 'Conjunto tricot caramelo', category: 'atemporal', price: 209.9, image: '/img/temp7.png', description: 'Conjunto de toque macio para acompanhar os dias de inverno.', sizes: 'P · M · G' },
  { id: 'tricot-gola-alta', name: 'Tricot de gola alta bege', category: 'atemporal', price: 189.9, image: '/img/temp8.png', description: 'Uma peça coringa para composições elegantes e confortáveis.', sizes: 'P · M · G' },
  { id: 'outono-chic', name: 'Look outono chic', category: 'jovem', price: 149.9, image: '/imgjovem/jovem1.png', description: 'Camadas leves e uma silhueta contemporânea para a cidade.', sizes: 'P · M · G' },
  { id: 'noite-urbana', name: 'Look noite urbana', category: 'jovem', price: 129.9, image: '/imgjovem/jovem2.jpg', description: 'Peças descontraídas para sair com personalidade.', sizes: 'P · M · G' },
  { id: 'street-style', name: 'Street style atitude', category: 'jovem', price: 219.9, image: '/imgjovem/jovem3.jpg', description: 'Um look marcante com conforto para acompanhar seu ritmo.', sizes: 'P · M · G' },
  { id: 'urban-chic', name: 'Urban chic', category: 'jovem', price: 139.9, image: '/imgjovem/jovem4.jpg', description: 'Uma combinação atual para criar produções sem esforço.', sizes: 'P · M · G' },
  { id: 'vestido-luar', name: 'Vestido Luar branco', category: 'modesta', price: 189.9, image: '/imgmod/mod1.png', description: 'Uma proposta fluida e delicada para dias especiais.', sizes: 'P · M · G' },
  { id: 'vestido-mostarda', name: 'Vestido mostarda com saia plissada', category: 'modesta', price: 119.9, image: '/imgmod/mod2.png', description: 'Cor e movimento em uma composição feminina e versátil.', sizes: 'P · M · G' },
  { id: 'saia-jeans', name: 'Look casual com saia jeans longa', category: 'modesta', price: 149.9, image: '/imgmod/mod3.jpg', description: 'Jeans confortável em uma proposta fácil de combinar.', sizes: 'P · M · G' },
  { id: 'saia-midi', name: 'Blusa preta e saia midi bege', category: 'modesta', price: 159.9, image: '/imgmod/mod4.jpg', description: 'Contraste clássico e comprimento midi para diferentes ocasiões.', sizes: 'P · M · G' },
];

const categoryNames = { atemporal: 'Atemporal', jovem: 'Jovem', modesta: 'Modesta' };
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const grid = document.querySelector('#product-grid');
const searchInput = document.querySelector('#product-search');
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
const cartDialog = document.querySelector('#cart-dialog');
const checkoutDialog = document.querySelector('#checkout-dialog');
const cartItems = document.querySelector('#cart-items');
const cartCount = document.querySelector('#cart-count');
const toast = document.querySelector('#toast');
let activeCategory = 'todas';
let cart = readStorage('luna-bella-cart', []);
let favorites = new Set(readStorage('luna-bella-favorites', []));
let toastTimer;

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast('Não foi possível salvar neste navegador.');
  }
}

function formatMoney(value) {
  return currency.format(value);
}

function productCard(product) {
  const saved = favorites.has(product.id);
  return `<article class="product-card reveal">
    <div class="product-image-wrap">
      <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy" />
      <span class="product-category">${categoryNames[product.category]}</span>
      <button class="favorite-button${saved ? ' is-favorite' : ''}" type="button" data-favorite="${product.id}" aria-label="${saved ? 'Remover dos' : 'Adicionar aos'} favoritos" aria-pressed="${saved}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.7c0 5.1-8.8 10.1-8.8 10.1S3.2 13.8 3.2 8.7A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.6Z" /></svg>
      </button>
      <button class="quick-add" type="button" data-add="${product.id}">Adicionar à sacola <span aria-hidden="true">+</span></button>
    </div>
    <div class="product-info"><div class="product-title-row"><h3>${product.name}</h3><strong>${formatMoney(product.price)}</strong></div>
      <p>${product.description}</p><span class="product-sizes">Tamanhos ${product.sizes}</span></div>
  </article>`;
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase('pt-BR');
  const sortMode = document.querySelector('#sort-products').value;
  let visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'todas' || product.category === activeCategory;
    const searchable = `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase('pt-BR');
    return matchesCategory && searchable.includes(query);
  });

  if (sortMode === 'price-low') visibleProducts.sort((a, b) => a.price - b.price);
  if (sortMode === 'price-high') visibleProducts.sort((a, b) => b.price - a.price);
  if (sortMode === 'name') visibleProducts.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

  grid.innerHTML = visibleProducts.map(productCard).join('');
  resultCount.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? 'peça' : 'peças'}`;
  emptyState.hidden = visibleProducts.length > 0;
  grid.hidden = visibleProducts.length === 0;
  animateReveals(grid);
}

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll('[data-filter]').forEach((button) => {
    const selected = button.dataset.filter === category;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelectorAll('.main-nav [data-nav-category]').forEach((link) => {
    link.classList.toggle('active', link.dataset.navCategory === category);
  });
  renderProducts();
}

function getProduct(id) {
  return products.find((product) => product.id === id);
}

function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
  return cart.reduce((total, item) => total + item.quantity * getProduct(item.id).price, 0);
}

function renderCart() {
  cart = cart.filter((item) => getProduct(item.id) && Number.isInteger(item.quantity) && item.quantity > 0);
  writeStorage('luna-bella-cart', cart);
  const count = getCartCount();
  cartCount.textContent = count;
  document.querySelector('#cart-trigger').setAttribute('aria-label', `Abrir sacola, ${count} ${count === 1 ? 'item' : 'itens'}`);
  document.querySelector('#cart-subtotal').textContent = formatMoney(getCartTotal());
  document.querySelector('#checkout-subtotal').textContent = formatMoney(getCartTotal());

  cartItems.innerHTML = cart.map(({ id, quantity }) => {
    const product = getProduct(id);
    return `<article class="cart-item">
      <img src="${product.image}" alt="" />
      <div class="cart-item-info"><h3>${product.name}</h3><strong>${formatMoney(product.price)}</strong>
        <div class="quantity-control" aria-label="Quantidade de ${product.name}">
          <button type="button" data-quantity="${id}" data-change="-1" aria-label="Diminuir quantidade">−</button><span>${quantity}</span><button type="button" data-quantity="${id}" data-change="1" aria-label="Aumentar quantidade">+</button>
        </div>
      </div>
      <button class="remove-item" type="button" data-remove="${id}" aria-label="Remover ${product.name}">Remover</button>
    </article>`;
  }).join('');

  const hasItems = cart.length > 0;
  document.querySelector('#cart-empty').hidden = hasItems;
  document.querySelector('#cart-footer').hidden = !hasItems;
}

function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += 1;
  else cart.push({ id, quantity: 1 });
  renderCart();
  showToast('Peça adicionada à sua sacola.');
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2600);
}

function animateReveals(root = document) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cards = root.querySelectorAll('.product-card.reveal');
  if (cards.length) gsap.fromTo(cards, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.42, stagger: 0.025, ease: 'power2.out', clearProps: 'all' });
}

function setupPageMotion() {
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('.hero-copy > *', { opacity: 0, y: 18, duration: 0.65, stagger: 0.09, ease: 'power2.out', delay: 0.1 });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        gsap.fromTo(entry.target, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', clearProps: 'all' });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal:not(.product-card)').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  });
}

function closeDialog(id) {
  document.getElementById(id)?.close();
}

function setCepMessage(message, state = '') {
  const feedback = document.querySelector('#cep-feedback');
  feedback.textContent = message;
  feedback.dataset.state = state;
}

async function lookupCep() {
  const cepInput = document.querySelector('#customer-cep');
  const cep = cepInput.value.replace(/\D/g, '');
  if (cep.length !== 8) {
    setCepMessage('Digite um CEP válido com 8 números.', 'error');
    cepInput.focus();
    return;
  }

  const button = document.querySelector('#lookup-cep');
  button.disabled = true;
  button.textContent = 'Buscando…';
  setCepMessage('Consultando endereço…', 'loading');
  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`, { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Não foi possível consultar este CEP.');
    const address = await response.json();
    if (address.erro) throw new Error('CEP não encontrado. Confira os números e tente novamente.');
    document.querySelector('#customer-street').value = address.logradouro || '';
    document.querySelector('#customer-neighborhood').value = address.bairro || '';
    document.querySelector('#customer-city').value = address.localidade || '';
    document.querySelector('#customer-state').value = address.uf || '';
    setCepMessage('Endereço localizado. Complete o número e o complemento.', 'success');
    document.querySelector('#customer-number').focus();
  } catch (error) {
    setCepMessage(error instanceof Error ? error.message : 'Falha ao consultar o CEP. Tente novamente.', 'error');
  } finally {
    button.disabled = false;
    button.textContent = 'Buscar CEP';
  }
}

document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => setCategory(button.dataset.filter)));
document.querySelectorAll('[data-nav-category]').forEach((link) => link.addEventListener('click', () => {
  setCategory(link.dataset.navCategory);
  document.querySelector('#mobile-nav').hidden = true;
  document.querySelector('#menu-toggle').setAttribute('aria-expanded', 'false');
}));
document.querySelectorAll('[data-category-card]').forEach((button) => button.addEventListener('click', () => {
  setCategory(button.dataset.categoryCard);
  document.querySelector('#colecao').scrollIntoView({ behavior: 'smooth', block: 'start' });
}));
searchInput.addEventListener('input', renderProducts);
document.querySelector('#sort-products').addEventListener('change', renderProducts);
document.querySelector('#clear-search').addEventListener('click', () => {
  searchInput.value = '';
  setCategory('todas');
  searchInput.focus();
});

grid.addEventListener('click', (event) => {
  const addButton = event.target.closest('[data-add]');
  const favoriteButton = event.target.closest('[data-favorite]');
  if (addButton) addToCart(addButton.dataset.add);
  if (favoriteButton) {
    const { favorite } = favoriteButton.dataset;
    if (favorites.has(favorite)) favorites.delete(favorite);
    else favorites.add(favorite);
    writeStorage('luna-bella-favorites', [...favorites]);
    renderProducts();
    grid.querySelector(`[data-favorite="${favorite}"]`)?.focus();
    showToast(favorites.has(favorite) ? 'Peça salva nos favoritos.' : 'Peça removida dos favoritos.');
  }
});

cartItems.addEventListener('click', (event) => {
  const quantityButton = event.target.closest('[data-quantity]');
  const removeButton = event.target.closest('[data-remove]');
  if (quantityButton) {
    const item = cart.find((entry) => entry.id === quantityButton.dataset.quantity);
    item.quantity += Number(quantityButton.dataset.change);
    if (item.quantity <= 0) cart = cart.filter((entry) => entry !== item);
    renderCart();
    cartItems.querySelector(`[data-quantity="${quantityButton.dataset.quantity}"][data-change="${quantityButton.dataset.change}"]`)?.focus();
  }
  if (removeButton) {
    cart = cart.filter((entry) => entry.id !== removeButton.dataset.remove);
    renderCart();
  }
});

document.querySelector('#cart-trigger').addEventListener('click', () => cartDialog.showModal());
document.querySelector('#checkout-button').addEventListener('click', () => {
  cartDialog.close();
  checkoutDialog.showModal();
});
document.querySelectorAll('[data-close-dialog]').forEach((button) => button.addEventListener('click', () => closeDialog(button.dataset.closeDialog)));
document.querySelector('#lookup-cep').addEventListener('click', lookupCep);
document.querySelector('#customer-cep').addEventListener('input', (event) => {
  const digits = event.target.value.replace(/\D/g, '').slice(0, 8);
  event.target.value = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
});
document.querySelector('#customer-cep').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    lookupCep();
  }
});
document.querySelector('#checkout-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const formData = new FormData(form);
  const customer = Object.fromEntries(formData.entries());
  const lines = cart.map(({ id, quantity }) => {
    const product = getProduct(id);
    return `• ${product.name} (${quantity}x): ${formatMoney(product.price * quantity)}`;
  });
  const address = [customer.street, customer.number, customer.complement, customer.neighborhood, `${customer.city} - ${customer.state}`, customer.cep].filter(Boolean).join(', ');
  const message = `Olá, Luna Bella! Quero fazer este pedido:\n\n${lines.join('\n')}\n\nSubtotal: ${formatMoney(getCartTotal())}\n\nCliente: ${customer.name}\nTelefone: ${customer.phone}\nEndereço: ${address}`;
  window.open(`https://wa.me/5575998013978?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  showToast('Resumo pronto para enviar no WhatsApp.');
});

document.querySelector('#menu-toggle').addEventListener('click', (event) => {
  const menu = document.querySelector('#mobile-nav');
  const expanded = event.currentTarget.getAttribute('aria-expanded') === 'true';
  event.currentTarget.setAttribute('aria-expanded', String(!expanded));
  menu.hidden = expanded;
});

renderProducts();
renderCart();
setupPageMotion();
