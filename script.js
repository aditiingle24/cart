// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "electronics",
        price: 890,
        oldPrice: 1290,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        badge: "Sale",
        description: "Premium noise-cancelling wireless headphones with 30-hour battery life."
    },
    {
        id: 2,
        name: "Smart Watch Series 5",
        category: "electronics",
        price: 2490,
        oldPrice: 2990,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1099&q=80",
        badge: "New",
        description: "Advanced smartwatch with health monitoring and GPS tracking."
    },
    {
        id: 3,
        name: "Men's Casual Shirt",
        category: "fashion",
        price: 340,
        oldPrice: 490,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80",
        badge: "Sale",
        description: "Comfortable cotton shirt perfect for casual outings."
    },
    {
        id: 4,
        name: "Ceramic Coffee Mug Set",
        category: "home",
        price: 240,
        rating: 4.8,
        image: "ceramic.avif",
        description: "Set of 4 ceramic mugs with elegant design, dishwasher safe."
    },
    {
        id: 5,
        name: "Yoga Mat Premium",
        category: "sports",
        price: 390,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "Non-slip yoga mat with carrying strap, 6mm thickness."
    },
    {
        id: 6,
        name: "Laptop Stand Aluminum",
        category: "electronics",
        price: 450,
        oldPrice: 590,
        rating: 4.4,
        image: "laptop.webp",
        description: "Adjustable aluminum laptop stand for better ergonomics."
    },
    {
        id: 7,
        name: "Women's Running Shoes",
        category: "fashion",
        price: 790,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1112&q=80",
        badge: "New",
        description: "Lightweight running shoes with superior cushioning."
    },
    {
        id: 8,
        name: "Air Fryer 5.5 Quart",
        category: "home",
        price: 899,
        oldPrice: 1190,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        badge: "Sale",
        description: "Digital air fryer with 7 cooking presets, easy to clean."
    },
    {
        id: 9,
        name: "Dumbbell Set 20kg",
        category: "sports",
        price: 699,
        rating: 4.3,
        image: "dumbell.jpg",
        description: "Adjustable dumbbell set with storage rack included."
    },
    {
        id: 10,
        name: "Wireless Gaming Mouse",
        category: "electronics",
        price: 599,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1167&q=80",
        badge: "New",
        description: "Ergonomic gaming mouse with RGB lighting and programmable buttons."
    },
    {
        id: 11,
        name: "Leather Handbag",
        category: "fashion",
        price: 1290,
        oldPrice: 1590,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=735&q=80",
        badge: "Sale",
        description: "Genuine leather handbag with multiple compartments."
    },
    {
        id: 12,
        name: "Blender with Glass Jar",
        category: "home",
        price: 549,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        description: "High-speed blender with 64oz glass jar, perfect for smoothies."
    }
];

// Cart Data
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentFilter = 'all';
let currentSort = 'default';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartItems = document.getElementById('cartItems');
const cartSummary = document.getElementById('cartSummary');
const cartCount = document.getElementById('cartCount');
const cartIcon = document.getElementById('cartIcon');
const clearCartBtn = document.getElementById('clearCartBtn');
const filterButtons = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sortSelect');
const navLinks = document.querySelectorAll('.nav-link');
const sections = {
    home: document.getElementById('homeSection'),
    products: document.getElementById('productsSection'),
    cart: document.getElementById('cartSection'),
    about: document.getElementById('aboutSection'),
    contact: document.getElementById('contactSection')
};
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinksContainer = document.querySelector('.nav-links');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notificationText');
const contactForm = document.getElementById('contactForm');
const shopNowBtn = document.getElementById('shopNowBtn');

// Initialize the page
function init() {
    renderProducts();
    updateCartCount();
    showSection('home');
    
    // Load cart from localStorage
    loadCart();
    
    // Set up event listeners
    setupEventListeners();
}

// Set up all event listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            setActiveFilter(button, filter);
        });
    });
    
    // Sort select
    sortSelect.addEventListener('change', () => {
        currentSort = sortSelect.value;
        renderProducts();
    });
    
    // Cart icon click
    cartIcon.addEventListener('click', () => showSection('cart'));
    
    // Clear cart button
    clearCartBtn.addEventListener('click', clearCart);
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            showSection(section);
            
            // Close mobile menu if open
            navLinksContainer.classList.remove('active');
        });
    });
    
    // Footer links
    document.querySelectorAll('.footer-links a[data-section]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            showSection(section);
        });
    });
    
    // Footer filter links
    document.querySelectorAll('.footer-links a[data-filter]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = link.getAttribute('data-filter');
            showSection('products');
            
            // Find and click the corresponding filter button
            const filterBtn = document.querySelector(`.filter-btn[data-filter="${filter}"]`);
            if (filterBtn) {
                setActiveFilter(filterBtn, filter);
            }
        });
    });
    
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
    });
    
    // Shop now button
    shopNowBtn.addEventListener('click', (e) => {
        e.preventDefault();
        showSection('products');
    });
    
    // Contact form submit
    contactForm.addEventListener('submit', handleContactSubmit);
}

// Render products to the grid
function renderProducts() {
    // Clear the grid
    productsGrid.innerHTML = '';
    
    // Filter products
    let filteredProducts = products;
    if (currentFilter !== 'all') {
        filteredProducts = products.filter(product => product.category === currentFilter);
    }
    
    // Sort products
    let sortedProducts = [...filteredProducts];
    switch (currentSort) {
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    // Create product cards
    sortedProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    // If no products match the filter
    if (sortedProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-cart" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                <i class="fas fa-search" style="font-size: 60px; color: #ccc; margin-bottom: 20px;"></i>
                <h3>No Products Found</h3>
                <p>Try selecting a different category.</p>
            </div>
        `;
    }
}

// Create a product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    // Generate star rating HTML
    const stars = generateStarRating(product.rating);
    
    // Check if product is in cart
    const inCart = cart.some(item => item.id === product.id);
    
    card.innerHTML = `
        ${product.badge ? `<span class="product-badge ${product.badge === 'Featured' ? 'featured' : ''}">${product.badge}</span>` : ''}
        <img src="${product.image}" alt="${product.name}" class="product-img">
        <div class="product-info">
            <div class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-rating">
                ${stars}
                <span>(${product.rating})</span>
            </div>
            <div class="product-price">
                ₹${product.price.toFixed(2)}
                ${product.oldPrice ? `<span class="product-old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
            </div>
            <button class="add-to-cart-btn ${inCart ? 'added' : ''}" data-id="${product.id}">
                ${inCart ? '<i class="fas fa-check"></i> Added to Cart' : '<i class="fas fa-cart-plus"></i> Add to Cart'}
            </button>
        </div>
    `;
    
    // Add event listener to the add to cart button
    const addToCartBtn = card.querySelector('.add-to-cart-btn');
    addToCartBtn.addEventListener('click', () => addToCart(product));
    
    return card;
}

// Generate star rating HTML
function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Add product to cart
function addToCart(product) {
    // Check if product is already in cart
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Save cart to localStorage
    saveCart();
    
    // Update cart count
    updateCartCount();
    
    // Update the button text
    updateAddToCartButton(product.id);
    
    // Show notification
    showNotification(`${product.name} added to cart!`);
    
    // If we're on the cart page, update it
    if (document.querySelector('.cart-section').style.display !== 'none') {
        renderCart();
    }
}

// Update the add to cart button state
function updateAddToCartButton(productId) {
    const buttons = document.querySelectorAll(`.add-to-cart-btn[data-id="${productId}"]`);
    const inCart = cart.some(item => item.id === productId);
    
    buttons.forEach(button => {
        if (inCart) {
            button.innerHTML = '<i class="fas fa-check"></i> Added to Cart';
            button.classList.add('added');
        } else {
            button.innerHTML = '<i class="fas fa-cart-plus"></i> Add to Cart';
            button.classList.remove('added');
        }
    });
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
    updateAddToCartButton(productId);
    
    // Show notification
    const product = products.find(p => p.id === productId);
    if (product) {
        showNotification(`${product.name} removed from cart!`);
    }
}

// Update item quantity in cart
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        
        // If quantity is 0 or less, remove the item
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        
        saveCart();
        renderCart();
        updateCartCount();
    }
}

// Render cart items
function renderCart() {
    // Clear cart items
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some products to your cart to see them here.</p>
                <a href="#" class="btn" data-section="products" style="margin-top: 20px;">Browse Products</a>
            </div>
        `;
        
        // Add event listener to the button
        const browseBtn = cartItems.querySelector('.btn');
        browseBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showSection('products');
        });
        
        // Hide summary
        cartSummary.innerHTML = '';
        return;
    }
    
    // Render each cart item
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <div class="cart-item-category">${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</div>
            </div>
            <div class="cart-item-price">₹${(item.price * item.quantity).toFixed(2)}</div>
            <div class="quantity-controls">
                <button class="quantity-btn minus" data-id="${item.id}">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn plus" data-id="${item.id}">+</button>
            </div>
            <button class="remove-item" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Add event listeners to quantity buttons and remove buttons
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.getAttribute('data-id'));
            updateQuantity(productId, -1);
        });
    });
    
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.getAttribute('data-id'));
            updateQuantity(productId, 1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
    
    // Render cart summary
    renderCartSummary();
}

// Render cart summary
function renderCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;
    
    cartSummary.innerHTML = `
        <h3>Order Summary</h3>
        <div class="summary-row">
            <span>Subtotal</span>
            <span>₹${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Shipping</span>
            <span>₹${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Tax</span>
            <span>₹${tax.toFixed(2)}</span>
        </div>
        <div class="summary-row summary-total">
            <span>Total</span>
            <span>₹${total.toFixed(2)}</span>
        </div>
        <button class="btn checkout-btn">Proceed to Checkout <i class="fas fa-lock"></i></button>
        <p style="text-align: center; margin-top: 15px; color: var(--gray); font-size: 14px;">Free shipping on orders over ₹100</p>
    `;
    
    // Add event listener to checkout button
    const checkoutBtn = cartSummary.querySelector('.checkout-btn');
    checkoutBtn.addEventListener('click', () => {
        showNotification('Checkout functionality would be implemented in a real application!');
    });
}

// Clear cart
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        updateCartCount();
        renderCart();
        
        // Update all add to cart buttons
        products.forEach(product => updateAddToCartButton(product.id));
        
        showNotification('Cart cleared!');
    }
}

// Update cart count in the header
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Hide cart count if it's 0
    if (totalItems === 0) {
        cartCount.style.display = 'none';
    } else {
        cartCount.style.display = 'flex';
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Set active filter and update products
function setActiveFilter(button, filter) {
    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    // Update current filter
    currentFilter = filter;
    
    // Re-render products
    renderProducts();
}

// Show specific section
function showSection(sectionName) {
    // Hide all sections
    Object.values(sections).forEach(section => {
        section.style.display = 'none';
    });
    
    // Show selected section
    if (sections[sectionName]) {
        sections[sectionName].style.display = 'block';
        
        // Special handling for cart section
        if (sectionName === 'cart') {
            renderCart();
        }
        
        // Special handling for products section
        if (sectionName === 'products') {
            // Scroll to top of products
            setTimeout(() => {
                sections[sectionName].scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    }
    
    // Update active nav link
    navLinks.forEach(link => {
        if (link.getAttribute('data-section') === sectionName) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // Close mobile menu if open
    navLinksContainer.classList.remove('active');
}

// Show notification
function showNotification(message) {
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Handle contact form submission
function handleContactSubmit(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // In a real application, you would send this data to a server
    // For now, we'll just show a success message
    showNotification(`Thank you, ${name}! Your message has been sent.`);
    
    // Reset form
    contactForm.reset();
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);