// app.js - Interactive Logic for Trendy Gohona Website

// 1. Product Database
const products = [
  {
    id: "prod-1",
    title: "Bohemian Oxidized Silver Choker Set",
    category: "Oxidized",
    price: 1250,
    rating: 4.8,
    image: "images/prod_oxidized.png",
    tryonImage: "images/prod_oxidized.png",
    description: "Intricately carved tribal-patterned choker necklace with matching dangling hook earrings. Crafted from premium-grade alloys with a rich dark antique silver finish. Perfect for traditional wear and fusion boho styling.",
    material: "High-grade alloy, metallic beads",
    weight: "85 grams",
    inStock: true
  },
  {
    id: "prod-2",
    title: "Royal Ruby Kundan Choker Set",
    category: "Kundan",
    price: 3500,
    rating: 4.9,
    image: "images/prod_kundan.png",
    tryonImage: "images/prod_kundan.png",
    description: "Luxurious heavy gold-plated Kundan choker necklace featuring exquisite ruby-colored beads and hanging freshwater pearl clusters. Ideal for bridal wear, wedding receptions, and royal festive celebrations.",
    material: "22K gold plating, uncut polki stones, ruby beads, freshwater pearls",
    weight: "140 grams",
    inStock: true
  },
  {
    id: "prod-3",
    title: "Artistic Hand-Painted Clay Set",
    category: "Clay",
    price: 750,
    rating: 4.7,
    image: "images/prod_clay.png",
    tryonImage: "images/prod_clay.png",
    description: "Vibrant and eco-friendly necklace and earring set handcrafted from baked clay and hand-painted by local folk artisans. Features beautiful traditional floral and peacock motifs in saffron, deep indigo, and gold.",
    material: "Baked terracotta clay, natural cotton cords, organic acrylic paints",
    weight: "50 grams",
    inStock: true
  },
  {
    id: "prod-4",
    title: "Classic Freshwater Pearl Choker",
    category: "Pearl",
    price: 1800,
    rating: 4.9,
    image: "images/prod_pearl.png",
    tryonImage: "images/prod_pearl.png",
    description: "Elegant double-strand necklace made of hand-selected cream white freshwater pearls, completed with an antique gold-plated filigree lock. Perfect for both minimalist modern styling and heavy saree pairings.",
    material: "Genuine freshwater pearls, brass lock closure",
    weight: "60 grams",
    inStock: true
  },
  {
    id: "prod-5",
    title: "Bohemian Oxidized Jhumkas",
    category: "Oxidized",
    price: 450,
    rating: 4.6,
    image: "images/prod_oxidized.png", // Reuse image to avoid 404
    tryonImage: "images/prod_oxidized.png",
    description: "Stunning dangling jhumka earrings featuring intricate filigree work and tiny bell clusters. The perfect addition to your daily ethnic outfits.",
    material: "Antiqued silver alloy",
    weight: "22 grams",
    inStock: true
  },
  {
    id: "prod-6",
    title: "Festive Kundan Statement Ring",
    category: "Kundan",
    price: 850,
    rating: 4.8,
    image: "images/prod_kundan.png", // Reuse image to avoid 404
    tryonImage: "images/prod_kundan.png",
    description: "An adjustable statement ring embedded with a large central polki glass stone and surrounded by rich emerald green and ruby red enamel details.",
    material: "Gold-plated brass, glass stones, enamel",
    weight: "15 grams",
    inStock: true
  },
  {
    id: "prod-7",
    title: "Folk Craft Terracotta Jhumkas",
    category: "Clay",
    price: 320,
    rating: 4.5,
    image: "images/prod_clay.png", // Reuse image to avoid 404
    tryonImage: "images/prod_clay.png",
    description: "Lightweight, handmade clay earrings with hand-painted floral designs and a matching terracotta drop hanging. Charming and fully organic.",
    material: "Baked clay, hypoallergenic hooks",
    weight: "12 grams",
    inStock: true
  },
  {
    id: "prod-8",
    title: "Elegant Pearl Dangle Earrings",
    category: "Pearl",
    price: 680,
    rating: 4.8,
    image: "images/prod_pearl.png", // Reuse image to avoid 404
    tryonImage: "images/prod_pearl.png",
    description: "Dainty drop earrings featuring baroque style pearls suspended from delicate 18K gold-plated chains. Enhances any dress with a subtle glow.",
    material: "Baroque pearls, gold-plated chains",
    weight: "10 grams",
    inStock: true
  }
];

// 2. Global State Variables
let cart = JSON.parse(localStorage.getItem('trendy_gohona_cart')) || [];
let currentCategory = 'all';
let currentTheme = localStorage.getItem('trendy_gohona_theme') || 'dark';
let activeTryonJewelry = null;

// Draggable Overlay Variables
let isDragging = false;
let startX, startY;
let currentX = 0, currentY = 0;
let scale = 1.0;
let rotation = 0;

// Shipping Rates (BDT)
const SHIPPING_RATES = {
  'inside-dhaka': 80,
  'outside-dhaka': 150
};
let selectedShippingArea = '';

// 3. Document Elements Cache
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderCatalog();
  renderTryonSelector();
  updateCartUI();
  setupEventListeners();
});

// 4. Initializations
function initTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  const themeBtnIcon = document.querySelector('#theme-toggle-btn i');
  if (currentTheme === 'light') {
    themeBtnIcon.className = 'fa-solid fa-sun';
  } else {
    themeBtnIcon.className = 'fa-solid fa-moon';
  }
}

// 5. Event Listeners Setup
function setupEventListeners() {
  // Sticky Navbar Scroll Effect
  window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  // Scroll to Top Click
  document.getElementById('scroll-top-btn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('menu-toggle-btn');
  const navMenu = document.getElementById('nav-menu');
  menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    menuBtn.querySelector('i').classList.toggle('fa-bars');
    menuBtn.querySelector('i').classList.toggle('fa-xmark');
  });

  // Close menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuBtn.querySelector('i').className = 'fa-solid fa-bars';
      // Set active link visually
      document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Theme Toggle Button
  document.getElementById('theme-toggle-btn').addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('trendy_gohona_theme', currentTheme);
    initTheme();
  });

  // Cart Drawer Show/Hide
  const cartDrawer = document.getElementById('cart-drawer-box');
  document.getElementById('cart-toggle-btn').addEventListener('click', () => {
    cartDrawer.classList.add('open');
  });
  document.getElementById('close-cart-btn-click').addEventListener('click', () => {
    cartDrawer.classList.remove('open');
  });
  document.getElementById('continue-shopping-btn').addEventListener('click', () => {
    cartDrawer.classList.remove('open');
  });

  // Catalog Sort Listener
  document.getElementById('catalog-sort').addEventListener('change', () => {
    renderCatalog();
  });

  // Catalog Search Input
  document.getElementById('catalog-search').addEventListener('input', () => {
    renderCatalog();
  });

  // Try-On Selfie Uploader
  const fileInput = document.getElementById('selfie-upload-input');
  fileInput.addEventListener('change', handleSelfieUpload);

  // Try-On Canvas Controls
  document.getElementById('btn-scale-up').addEventListener('click', () => adjustJewelryScale(0.05));
  document.getElementById('btn-scale-down').addEventListener('click', () => adjustJewelryScale(-0.05));
  document.getElementById('btn-rotate-left').addEventListener('click', () => adjustJewelryRotation(-5));
  document.getElementById('btn-rotate-right').addEventListener('click', () => adjustJewelryRotation(5));
  
  document.getElementById('btn-remove-selfie').addEventListener('click', () => {
    document.getElementById('selfie-upload-input').value = '';
    document.getElementById('tryon-canvas-container').style.display = 'none';
    document.getElementById('studio-placeholder-text').style.display = 'block';
    activeTryonJewelry = null;
    resetDraggableState();
  });

  // Setup Draggable events on overlaid jewelry item
  const dragItem = document.getElementById('draggable-jewelry-item');
  dragItem.addEventListener('mousedown', dragStart);
  dragItem.addEventListener('touchstart', dragStart, { passive: false });
  window.addEventListener('mousemove', dragMove);
  window.addEventListener('touchmove', dragMove, { passive: false });
  window.addEventListener('mouseup', dragEnd);
  window.addEventListener('touchend', dragEnd);

  // Checkout Button Trigger
  document.getElementById('checkout-btn-click').addEventListener('click', () => {
    if (cart.length === 0) {
      alert("Your shopping cart is empty!");
      return;
    }
    cartDrawer.classList.remove('open');
    openCheckoutModal();
  });
}

// 6. Catalog Render Controller
function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  const searchQuery = document.getElementById('catalog-search').value.toLowerCase();
  const sortBy = document.getElementById('catalog-sort').value;
  
  // Filter products by search and category
  let filtered = products.filter(p => {
    const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery) || 
                          p.description.toLowerCase().includes(searchQuery) ||
                          p.category.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  // Sort products
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'name-asc') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }
  
  // Inject HTML template
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; color: var(--glass-border); margin-bottom: 15px;"></i>
        <p>No products found matching your search.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <div class="product-card glass-card">
      <div class="product-img-wrapper" onclick="openProductModal('${product.id}')">
        <img class="product-img" src="${product.image}" alt="${product.title}" loading="lazy">
        ${product.price > 2000 ? '<span class="product-tag">Bridal Pick</span>' : ''}
        <div class="product-actions" onclick="event.stopPropagation()">
          <button class="action-btn" onclick="addToCart('${product.id}')"><i class="fa-solid fa-cart-plus"></i> Add Bag</button>
          <button class="action-btn" onclick="tryOnJewelry('${product.id}')"><i class="fa-solid fa-camera"></i> Try On</button>
        </div>
      </div>
      <div class="product-info" onclick="openProductModal('${product.id}')">
        <div class="product-category">${product.category} Collection</div>
        <h3 class="product-title">${product.title}</h3>
        <div class="product-price">${product.price.toLocaleString()} BDT</div>
      </div>
    </div>
  `).join('');
}

// Handler for category selection from main category grids
function filterCategory(catName) {
  currentCategory = catName;
  // Update category navigation button active styles
  const buttons = document.querySelectorAll('#filter-buttons .filter-btn');
  buttons.forEach(btn => {
    if (btn.textContent.includes(catName)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  renderCatalog();
  // Smooth scroll down to catalog section
  document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

// Handler for category filter buttons
function filterProducts(category, buttonEl) {
  currentCategory = category;
  document.querySelectorAll('#filter-buttons .filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  buttonEl.classList.add('active');
  renderCatalog();
}

// 7. Shopping Cart Management
function addToCart(productId) {
  const item = products.find(p => p.id === productId);
  if (!item) return;

  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: item.id,
      title: item.title,
      price: item.price,
      image: item.image,
      quantity: 1
    });
  }
  
  saveCart();
  updateCartUI();
  
  // Show subtle dynamic visual feedback on bag button
  const bagBtn = document.getElementById('cart-toggle-btn');
  bagBtn.style.transform = 'scale(1.2)';
  setTimeout(() => bagBtn.style.transform = 'scale(1)', 300);
}

function updateCartUI() {
  const container = document.getElementById('cart-items-container');
  const countSpan = document.getElementById('cart-count');
  
  let subtotal = 0;
  let totalCount = 0;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty-msg">
        <i class="fa-solid fa-bag-shopping"></i>
        <p>Your bag is currently empty.</p>
      </div>
    `;
    countSpan.textContent = "0";
    document.getElementById('cart-subtotal').textContent = "0 BDT";
    document.getElementById('cart-shipping').textContent = "0 BDT";
    document.getElementById('cart-total').textContent = "0 BDT";
    return;
  }

  // Populate cart elements
  container.innerHTML = cart.map(item => {
    subtotal += item.price * item.quantity;
    totalCount += item.quantity;
    return `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.image}" alt="${item.title}">
        <div class="cart-item-info">
          <h4 class="cart-item-title">${item.title}</h4>
          <div class="cart-item-price">${(item.price * item.quantity).toLocaleString()} BDT</div>
          <div class="cart-item-controls">
            <div class="qty-selector">
              <button class="qty-btn" onclick="updateQty('${item.id}', -1)"><i class="fa-solid fa-minus"></i></button>
              <span class="qty-input">${item.quantity}</span>
              <button class="qty-btn" onclick="updateQty('${item.id}', 1)"><i class="fa-solid fa-plus"></i></button>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart('${item.id}')"><i class="fa-solid fa-trash-can"></i> Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  countSpan.textContent = totalCount;
  document.getElementById('cart-subtotal').textContent = `${subtotal.toLocaleString()} BDT`;
  
  // Update shipping fee dynamically if area is selected
  let shipping = 0;
  if (selectedShippingArea) {
    shipping = SHIPPING_RATES[selectedShippingArea];
    document.getElementById('cart-shipping').textContent = `${shipping} BDT`;
  } else {
    document.getElementById('cart-shipping').textContent = "Select Zone";
  }

  const grandTotal = subtotal + shipping;
  document.getElementById('cart-total').textContent = `${grandTotal.toLocaleString()} BDT`;
}

function updateQty(id, offset) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.quantity += offset;
  if (item.quantity <= 0) {
    removeFromCart(id);
    return;
  }
  
  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('trendy_gohona_cart', JSON.stringify(cart));
}

// 8. Virtual Try-On Logic
function renderTryonSelector() {
  const container = document.getElementById('try-item-thumbnails');
  // Feature unique jewelry pieces only
  const tryonItems = products.filter(p => p.price > 500);
  
  container.innerHTML = tryonItems.map(item => `
    <div class="try-item-thumbnail" onclick="selectTryonJewelry('${item.id}', this)" title="Click to Try On">
      <img src="${item.tryonImage}" alt="${item.title}">
    </div>
  `).join('');
}

function handleSelfieUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const imgPreview = document.getElementById('user-image-preview');
    imgPreview.src = e.target.result;
    
    document.getElementById('studio-placeholder-text').style.display = 'none';
    document.getElementById('tryon-canvas-container').style.display = 'block';
    
    // Auto select first item for convenience if nothing is selected yet
    if (!activeTryonJewelry) {
      const firstThumb = document.querySelector('.try-item-thumbnail');
      if (firstThumb) firstThumb.click();
    }
  };
  reader.readAsDataURL(file);
}

function selectTryonJewelry(id, thumbnailEl) {
  const item = products.find(p => p.id === id);
  if (!item) return;

  // Visual thumbnail activation
  document.querySelectorAll('.try-item-thumbnail').forEach(t => t.classList.remove('selected'));
  if (thumbnailEl) thumbnailEl.classList.add('selected');

  activeTryonJewelry = item;
  
  const studioImg = document.getElementById('tryon-jewelry-img');
  studioImg.src = item.tryonImage;
  
  // Show image uploader warning if portrait is missing
  const container = document.getElementById('tryon-canvas-container');
  if (container.style.display === 'none' || !container.style.display) {
    alert("Portrait loaded! Now upload your photo to preview the jewelry overlay.");
    document.getElementById('selfie-upload-input').click();
  }

  // Center the draggable overlay
  resetDraggableState();
}

function tryOnJewelry(id) {
  // Active try-on overlay on specific item and scroll to Try-on section
  document.getElementById('try-on').scrollIntoView({ behavior: 'smooth' });
  const targetThumb = Array.from(document.querySelectorAll('.try-item-thumbnail img'))
    .find(img => img.alt.includes(products.find(p => p.id === id).title));
  
  if (targetThumb) {
    targetThumb.parentElement.click();
  } else {
    selectTryonJewelry(id, null);
  }
}

// Drag & Drop Overlaid Canvas Items
function dragStart(e) {
  const container = document.getElementById('tryon-studio-box');
  const dragItem = document.getElementById('draggable-jewelry-item');
  
  if (e.type === "touchstart") {
    startX = e.touches[0].clientX - currentX;
    startY = e.touches[0].clientY - currentY;
  } else {
    startX = e.clientX - currentX;
    startY = e.clientY - currentY;
  }
  
  isDragging = true;
}

function dragMove(e) {
  if (!isDragging) return;
  e.preventDefault();

  const dragItem = document.getElementById('draggable-jewelry-item');
  
  let clientX, clientY;
  if (e.type === "touchmove") {
    clientX = e.touches[0].clientX;
    clientY = e.touches[0].clientY;
  } else {
    clientX = e.clientX;
    clientY = e.clientY;
  }
  
  currentX = clientX - startX;
  currentY = clientY - startY;

  updateDraggableTransform();
}

function dragEnd() {
  isDragging = false;
}

function adjustJewelryScale(amount) {
  scale = Math.max(0.3, Math.min(2.5, scale + amount));
  updateDraggableTransform();
}

function adjustJewelryRotation(amount) {
  rotation = (rotation + amount) % 360;
  updateDraggableTransform();
}

function updateDraggableTransform() {
  const dragItem = document.getElementById('draggable-jewelry-item');
  dragItem.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale}) rotate(${rotation}deg)`;
}

function resetDraggableState() {
  currentX = 0;
  currentY = 0;
  scale = 1.0;
  rotation = 0;
  updateDraggableTransform();
}

// 9. Modals Controller (Product Quick View & Checkout)
function openProductModal(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const container = document.getElementById('product-detail-layout-container');
  container.innerHTML = `
    <div class="product-detail-img">
      <img src="${product.image}" alt="${product.title}">
    </div>
    <div class="product-detail-info">
      <span class="product-category">${product.category} Collection</span>
      <h2 class="product-detail-title">${product.title}</h2>
      <div class="product-detail-price">${product.price.toLocaleString()} BDT</div>
      
      <p class="product-detail-desc">${product.description}</p>
      
      <div class="product-meta-item">
        <strong>Materials:</strong> ${product.material}
      </div>
      <div class="product-meta-item">
        <strong>Weight:</strong> ${product.weight}
      </div>
      <div class="product-meta-item">
        <strong>Availability:</strong> ${product.inStock ? '<span style="color:#25d366;font-weight:600;">In Stock</span>' : '<span style="color:#ff4d4d;">Out of Stock</span>'}
      </div>
      
      <div class="product-detail-actions">
        <button class="gold-btn" onclick="addToCart('${product.id}'); closeProductModal();">Add to Bag</button>
        <button class="outline-btn" onclick="tryOnJewelry('${product.id}'); closeProductModal();">Virtual Try-On</button>
      </div>
    </div>
  `;

  document.getElementById('product-modal').classList.add('open');
}

function closeProductModal() {
  document.getElementById('product-modal').classList.remove('open');
}

function openCheckoutModal() {
  const itemsContainer = document.getElementById('checkout-items-list');
  let subtotal = 0;

  // Load checkout summary lists
  itemsContainer.innerHTML = cart.map(item => {
    subtotal += item.price * item.quantity;
    return `
      <div class="order-summary-item" style="margin-bottom: 10px;">
        <span>${item.title} (x${item.quantity})</span>
        <strong>${(item.price * item.quantity).toLocaleString()} BDT</strong>
      </div>
    `;
  }).join('');

  document.getElementById('summary-subtotal').textContent = `${subtotal.toLocaleString()} BDT`;
  
  // Set shipping dropdown to null initially
  document.getElementById('cust-area').selectedIndex = 0;
  document.getElementById('summary-shipping').textContent = "Select Zone";
  document.getElementById('summary-total').textContent = `${subtotal.toLocaleString()} BDT`;

  document.getElementById('checkout-modal').classList.add('open');
}

function closeCheckoutModal() {
  document.getElementById('checkout-modal').classList.remove('open');
}

function updateShippingCost(value) {
  selectedShippingArea = value;
  
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = SHIPPING_RATES[value] || 0;
  const total = subtotal + shipping;

  document.getElementById('summary-shipping').textContent = `${shipping} BDT`;
  document.getElementById('summary-total').textContent = `${total.toLocaleString()} BDT`;
  
  updateCartUI(); // Keep cart side drawer sync'd
}

function selectPayment(method) {
  document.querySelectorAll('.payment-option').forEach(el => {
    el.classList.remove('selected');
  });
  
  // Activate selected card styling
  event.currentTarget.classList.add('selected');
  document.getElementById('cust-payment').value = method;
}

// 10. WhatsApp Checkout Redirection Form Submission
function submitOrder(event) {
  event.preventDefault();

  const name = document.getElementById('cust-name').value;
  const phone = document.getElementById('cust-phone').value;
  const zone = document.getElementById('cust-area').value;
  const address = document.getElementById('cust-address').value;
  const payment = document.getElementById('cust-payment').value;

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = SHIPPING_RATES[zone] || 0;
  const total = subtotal + shipping;

  // Format cart list for text msg
  let itemsListText = '';
  cart.forEach((item, idx) => {
    itemsListText += `${idx + 1}. ${item.title} (x${item.quantity}) - ${(item.price * item.quantity)} BDT\n`;
  });

  // bKash / Nagad instructions addition
  let paymentText = payment.toUpperCase();
  if (payment === 'bkash' || payment === 'nagad') {
    paymentText += ' (Send Money will be completed)';
  }

  // Precompiled order message
  const whatsappMessage = `*NEW ORDER - TRENDY GOHONA*\n` +
                          `---------------------------------\n` +
                          `*Customer Details:*\n` +
                          `Name: ${name}\n` +
                          `Phone: ${phone}\n` +
                          `Delivery Zone: ${zone === 'inside-dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'}\n` +
                          `Address: ${address}\n\n` +
                          `*Order Items:*\n` +
                          `${itemsListText}\n` +
                          `---------------------------------\n` +
                          `Subtotal: ${subtotal} BDT\n` +
                          `Delivery Cost: ${shipping} BDT\n` +
                          `*Grand Total: ${total} BDT*\n` +
                          `Payment Method: ${paymentText}\n` +
                          `---------------------------------\n` +
                          `Thank you for shopping at Trendy Gohona!`;

  // Encode message for URL
  const encodedText = encodeURIComponent(whatsappMessage);
  
  // Official WhatsApp merchant target phone (replace with real number)
  const targetPhoneNumber = "8801700000000"; 
  const whatsappURL = `https://wa.me/${targetPhoneNumber}?text=${encodedText}`;

  // Open WhatsApp Link
  window.open(whatsappURL, '_blank');

  // Success Feedback & Reset State
  alert("Thank you! Your order summary has been compiled. You will now be redirected to WhatsApp to confirm your order with us.");
  
  // Clear cart state
  cart = [];
  saveCart();
  updateCartUI();
  
  closeCheckoutModal();
}
