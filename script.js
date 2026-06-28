const products = [
  {
    id: 1,
    name: 'Personalized T-Shirt',
    category: 'Apparel',
    price: 16000.0,
    // Replace this image path with your own product photo later.
    image: 'images/WhatsApp Image 2026-06-28 at 3.30.47 AM.jpeg',
    description: 'Custom printed design on a soft, white tee.',
  },
  {
    id: 2,
    name: 'Custom Hoodie',
    category: 'Apparel',
    price: 25000.0,
    image: 'images/WhatsApp Image 2026-06-28 at 4.11.53 AM.jpeg',
    description: 'Cozy hoodie with your name or message.',
  },
  {
    id: 3,
    name: 'Branded Mug',
    category: 'Drinkware',
    price: 4000.0,
    image: 'images/WhatsApp Image 2026-06-28 at 4.16.17 AM.jpeg',
    description: 'Elegant mug for morning coffee or tea.',
  },
  {
    id: 4,
    name: 'Personalized Tumbler',
    category: 'Drinkware',
    price: 12000.0,
    image: 'images/WhatsApp Image 2026-06-28 at 5.04.07 AM.jpeg',
    description: 'Premium tumbler with a custom name or monogram.',
  },
  {
    id: 5,
    name: 'Custom Cap',
    category: 'Accessories',
    price: 6000.0,
    image: 'images/WhatsApp Image 2026-06-28 at 5.04.07 AM (1).jpeg',
    description: 'Stylish cap with embroidery-ready design.',
  },
  {
    id: 6,
    name: 'Tote Bag',
    category: 'Accessories',
    price: 20000.0,
    image: 'images/WhatsApp Image 2026-06-28 at 5.04.07 AM (2).jpeg',
    description: 'Chic tote bag for shopping and daily use.',
  },
  {
    id: 7,
    name: 'Key Holder',
    category: 'Accessories',
    price: 3000.0,
    image: 'images/WhatsApp Image 2026-06-28 at 5.04.08 AM.jpeg',
    description: 'Personalized key holder with elegant style.',
  },
  {
    id: 8,
    name: 'Gift Box Set',
    category: 'Gift Sets',
    price: 40000.0,
    image: 'images/WhatsApp Image 2026-06-28 at 5.04.08 AM (1).jpeg',
    description: 'Complete gift box with premium packaging.',
  },
  {
    id: 9,
    name: 'Necklace',
    category: 'Jewelry',
    price: 14000.0,
    image: 'images/WhatsApp Image 2026-06-28 at 5.04.08 AM (2).jpeg',
    description: 'Delicate necklace customized with a name.',
  },
  {
    id: 10,
    name: 'Bracelet Set',
    category: 'Jewelry',
    price: 15000.0,
    image: 'images/WhatsApp Image 2026-06-28 at 5.04.08 AM (3).jpeg',
    description: 'Beautiful bracelet set with custom charms.',
  },
  {
    id: 11,
    name: 'Brand Paper Bag',
    category: 'branding',
    price: 900.0,
    image: 'images/WhatsApp Image 2026-06-28 at 5.04.09 AM.jpeg',
    description: 'Brand Paper Bag For Premuim Packaging.',
  },
  {
    id: 12,
    name: 'Custom Nylons',
    category: 'Packaging',
    price: 250.0,
    image: 'images/WhatsApp Image 2026-06-28 at 5.04.09 AM (1).jpeg',
    description: 'Personalized Nylons for Premium Packaging.',
  },
  {
    id: 13,
    name: 'Signage Board',
    category: 'Brandin',
    price: 35000.0,
    image: 'images/WhatsApp Image 2026-06-28 at 5.04.09 AM (2).jpeg',
    description: 'For Brand Identification.',
  },
  {
    id: 14,
    name: 'Complimentary Card',
    category: 'Recognition',
    price: 150.0,
    image: 'images/WhatsApp Image 2026-06-28 at 5.04.10 AM.jpeg',
    description: 'Personalized Complimentary Card for Business Attraction.',
  },
  {
    id: 15,
    name: 'Frames',
    category: 'Decors',
    price: 10000.0,
    image: 'images/WhatsApp Image 2026-06-28 at 5.04.09 AM (3).jpeg',
    description: 'Personalized frames for Home Decors.',
  },
  {
    id: 16,
    name: 'Custom sticker',
    category: 'Brandin',
    price: 85.0,
    image: 'images/WhatsApp Image 2026-06-28 at 6.07.16 AM.jpeg',
    description: 'Custom sticker for Brand Awareness.',
  }
];

const STORAGE_KEY = 'cbc-cart';
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const cartButton = document.getElementById('cart-button');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartClose = document.getElementById('cart-close');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalLabel = document.getElementById('cart-total');
const cartCountLabel = document.getElementById('cart-count');
const checkoutButton = document.getElementById('checkout-button');
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

let cart = [];
let activeProducts = [...products];

function formatPrice(value) {
  return `#${value.toFixed(2)}`;
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function loadCart() {
  const savedCart = localStorage.getItem(STORAGE_KEY);
  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
}

function renderProducts(items) {
  productGrid.innerHTML = '';
  if (items.length === 0) {
    productGrid.innerHTML = '<p class="empty-state">No products found. Try another search or filter.</p>';
    return;
  }

  items.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <span class="category-tag">${product.category}</span>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="product-meta">
        <span class="price">${formatPrice(product.price)}</span>
      </div>
      <div class="product-action">
        <button type="button" data-product-id="${product.id}">Add to Cart</button>
      </div>
    `;

    const button = card.querySelector('button');
    button.addEventListener('click', () => addToCart(product.id));

    productGrid.appendChild(card);
  });
}

function updateCartCount() {
  const totalCount = cart.reduce((count, item) => count + item.quantity, 0);
  cartCountLabel.textContent = totalCount;
}

function updateCartContents() {
  cartItemsContainer.innerHTML = '';
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-state">Your cart is empty. Add something beautiful to get started.</p>';
    cartTotalLabel.textContent = formatPrice(0);
    updateCartCount();
    saveCart();
    return;
  }

  cart.forEach((item) => {
    const product = products.find((productEntry) => productEntry.id === item.id);
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="cart-item-details">
        <h4>${product.name}</h4>
        <p>${formatPrice(product.price)} × ${item.quantity}</p>
        <div class="cart-item-actions">
          <button type="button" class="quantity-btn" data-action="decrease" data-product-id="${product.id}">−</button>
          <span>${item.quantity}</span>
          <button type="button" class="quantity-btn" data-action="increase" data-product-id="${product.id}">+</button>
        </div>
        <button type="button" class="remove-item" data-product-id="${product.id}">Remove</button>
      </div>
    `;

    const removeButton = cartItem.querySelector('.remove-item');
    removeButton.addEventListener('click', () => removeFromCart(product.id));

    cartItem.querySelectorAll('.quantity-btn').forEach((button) => {
      button.addEventListener('click', () => adjustQuantity(product.id, button.dataset.action === 'increase' ? 1 : -1));
    });

    cartItemsContainer.appendChild(cartItem);
  });

  const totalPrice = cart.reduce((total, item) => {
    const product = products.find((productEntry) => productEntry.id === item.id);
    return total + product.price * item.quantity;
  }, 0);

  cartTotalLabel.textContent = formatPrice(totalPrice);
  updateCartCount();
  saveCart();
}

function addToCart(productId) {
  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  updateCartContents();
  openCart();
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCartContents();
}

function adjustQuantity(productId, change) {
  const existingItem = cart.find((item) => item.id === productId);
  if (!existingItem) {
    return;
  }

  existingItem.quantity += change;
  if (existingItem.quantity <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  }

  updateCartContents();
}

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('visible');
  cartDrawer.setAttribute('aria-hidden', 'false');
  cartOverlay.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('visible');
  cartDrawer.setAttribute('aria-hidden', 'true');
  cartOverlay.setAttribute('aria-hidden', 'true');
}

function filterProducts() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const categoryValue = categoryFilter.value;

  activeProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchValue) || product.description.toLowerCase().includes(searchValue);
    const matchesCategory = categoryValue === 'all' || product.category === categoryValue;
    return matchesSearch && matchesCategory;
  });

  renderProducts(activeProducts);
}

function toggleNavigation() {
  mainNav.classList.toggle('open');
}

function closeNavigationOnLinkClick() {
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mainNav.classList.remove('open'));
  });
}

searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);
cartButton.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
navToggle.addEventListener('click', toggleNavigation);
checkoutButton.addEventListener('click', () => {
  cart = [];
  updateCartContents();
  closeCart();
});

closeNavigationOnLinkClick();
loadCart();
renderProducts(activeProducts);
updateCartContents();
