const products = [
    {
        id: 1,
        name: 'Спінінгова вудка Pro Series',
        price: 2499,
        image: 'https://images.unsplash.com/photo-1729362337858-49794cc5aa22?w=400',
        category: 'Вудки',
        inStock: true
    },
    {
        id: 2,
        name: 'Набір приманок Universal',
        price: 599,
        image: 'https://images.unsplash.com/photo-1707314262683-6beee19447b0?w=400',
        category: 'Приманки',
        inStock: true
    },
    {
        id: 3,
        name: 'Рибальська сітка Professional',
        price: 899,
        image: 'https://images.unsplash.com/photo-1538904029080-68e0f3167224?w=400',
        category: 'Аксесуари',
        inStock: true
    },
    {
        id: 4,
        name: 'Котушка безінерційна Premium',
        price: 1899,
        image: 'https://images.unsplash.com/photo-1650081484358-b338642813c0?w=400',
        category: 'Котушки',
        inStock: true
    },
    {
        id: 5,
        name: 'Фідерна вудка Elite',
        price: 3299,
        image: 'https://images.unsplash.com/photo-1624218656926-da680b8127c9?w=400',
        category: 'Вудки',
        inStock: false
    },
    {
        id: 6,
        name: 'Приманка силіконова Bass Hunter',
        price: 299,
        image: 'https://images.unsplash.com/photo-1762110749192-8d936cf59911?w=400',
        category: 'Приманки',
        inStock: true
    }
];

let cart = [];

function showPage(pageName) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    document.getElementById(pageName).classList.add('active');

    const links = document.querySelectorAll('.menu a');
    links.forEach(link => link.classList.remove('active'));
    
    links.forEach(link => {
        if (link.getAttribute('onclick').includes(pageName)) {
            link.classList.add('active');
        }
    });

    if (pageName === 'catalog') {
        displayProducts();
    }
}

function displayProducts() {
    const productList = document.getElementById('productList');
    const filter = document.getElementById('categoryFilter').value;

    let filteredProducts = products;
    if (filter !== 'all') {
        filteredProducts = products.filter(p => p.category === filter);
    }

    let html = '';
    filteredProducts.forEach(product => {
        html += `
            <div class="card">
                <div style="position: relative;">
                    <img src="${product.image}" class="card-image" alt="${product.name}">
                    <div class="card-overlay" onclick="openQuickView(${product.id})">
                        <span>👁</span>
                    </div>
                </div>
                <div class="card-content">
                    <div class="card-category">${product.category}</div>
                    <h3>${product.name}</h3>
                    <div class="price">${product.price} грн</div>
                    <button class="button-outline" 
                            onclick="addToCart(${product.id})"
                            ${!product.inStock ? 'disabled' : ''}>
                        ${product.inStock ? 'Додати в кошик' : 'Немає в наявності'}
                    </button>
                </div>
            </div>
        `;
    });

    productList.innerHTML = html;
}

function filterProducts() {
    displayProducts();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
        showToast(`Збільшено кількість: ${product.name}`);
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
        showToast(`Додано до кошика: ${product.name}`);
    }

    updateCartCount();
}

function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = total;
}

function openCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.add('show');
    displayCart();
}

function closeCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.remove('show');
}

function displayCart() {
    const cartItems = document.getElementById('cartItems');

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Ваш кошик порожній</div>';
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-category" style="color: #6b7280; font-size: 13px; margin-bottom: 8px;">${item.category}</div>
                    <div class="cart-item-price">${item.price} грн</div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Видалити">🗑</button>
            </div>
        `;
    });

    html += `
        <div class="cart-total">
            Загальна сума: <span style="font-size: 18px; margin-left: 8px; color: #3b82f6;">${total} грн</span>
        </div>
        <div class="cart-actions">
            <button class="button-secondary" onclick="closeCart()">Продовжити покупки</button>
            <button class="button" onclick="checkout()">Оформити замовлення</button>
        </div>
    `;

    cartItems.innerHTML = html;
}

function changeQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity < 1) {
            item.quantity = 1;
        }
        
        updateCartCount();
        displayCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    displayCart();
    showToast('Товар видалено з кошика');
}

function checkout() {
    if (cart.length === 0) {
        showToast('Кошик порожній');
        return;
    }
    
    showToast('Дякуємо за замовлення! Ми зв\'яжемося з вами найближчим часом.');
    cart = [];
    updateCartCount();
    closeCart();
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

window.onclick = function(event) {
    const cartModal = document.getElementById('cartModal');
    const quickViewModal = document.getElementById('quickViewModal');
    
    if (event.target === cartModal) {
        closeCart();
    }
    if (event.target === quickViewModal) {
        closeQuickView();
    }
}

function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('quickViewModal');
    const content = document.getElementById('quickViewContent');

    const description = getProductDescription(product.category);

    content.innerHTML = `
        <div class="quick-view-content">
            <img src="${product.image}" alt="${product.name}" class="quick-view-image">
            <div class="quick-view-info">
                <div class="quick-view-category">${product.category}</div>
                <h3 class="quick-view-title">${product.name}</h3>
                <p class="quick-view-description">${description}</p>
                <div class="quick-view-price">${product.price} грн</div>
                <div class="quick-view-stock ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                    ${product.inStock ? 'В наявності' : 'Немає в наявності'}
                </div>
                <div class="quick-view-actions">
                    <button class="button" onclick="addToCart(${product.id}); closeQuickView();" ${!product.inStock ? 'disabled' : ''}>
                        Додати в кошик
                    </button>
                    <button class="button-secondary" onclick="closeQuickView()">
                        Закрити
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('show');
}

function closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    modal.classList.remove('show');
}

function getProductDescription(category) {
    const descriptions = {
        'Вудки': 'Високоякісне снаряддя для рибалки. Ідеально підходить для професійного та любительського використання.',
        'Приманки': 'Широкий асортимент приманок для різних видів риб. Перевірена якість та ефективність.',
        'Аксесуари': 'Все необхідне для комфортної рибалки. Надійні та практичні аксесуари.',
        'Котушки': 'Професійні котушки для різних видів риболовлі. Висока якість та довговічність.'
    };
    return descriptions[category] || 'Високоякісний товар для рибалки.';
}

window.onload = function() {
}