// ==================== DATA ====================
const products = [
    { id: 1, name: 'Discover 2 Step-Thru',   brand: 'Premium Sets',  price: 768,  oldPrice: 980,  image: './imge/bike-1.png',            badge: 'SALE 22%', cat: 'electric', stars: '★★★★★' },
    { id: 2, name: 'Folding Electric Bike',   brand: 'Exclusive',     price: 1270, oldPrice: null, image: './imge/bike-pr3-600x392.png',   badge: 'NEW',      cat: 'folding',  stars: '★★★★★' },
    { id: 3, name: 'Parkwood Electric Bike',  brand: 'Cannondale',    price: 980,  oldPrice: null, image: './imge/bike-pr6-768x502.png',   badge: null,       cat: 'electric', stars: '★★★★★' },
    { id: 4, name: 'Special Roar Bike CE',    brand: 'Cannondale',    price: 675,  oldPrice: null, image: './imge/bike-pr7.png',           badge: null,       cat: 'mountain', stars: '★★★★★' },
    { id: 5, name: 'Vega CE Low-Step',        brand: 'Cannondale',    price: 805,  oldPrice: null, image: './imge/bike-pr8.png',           badge: null,       cat: 'road',     stars: '★★★★★' },
    { id: 6, name: 'Hybrid Electric Bike',    brand: 'Bianchi',       price: 999,  oldPrice: null, image: './imge/bike-pr10.png',          badge: 'HOT',      cat: 'electric', stars: '★★★★★' },
    { id: 7, name: 'Kids Trail Blazer',       brand: 'XTRA Junior',   price: 349,  oldPrice: 499,  image: './imge/bike-pr11.png',          badge: 'SALE',     cat: 'kids',     stars: '★★★★☆' },
    { id: 8, name: 'Pro Road Racer 700',      brand: 'Trek',          price: 1450, oldPrice: null, image: './imge/bike-3-1.png',           badge: 'NEW',      cat: 'road',     stars: '★★★★★' },
];

let cartCount = 0;

// ==================== PRODUCTS ====================
function createProductCard(p) {
    return `
    <div class="product-card reveal" data-cat="${p.cat}">
        <div class="product-img" style="display:flex;justify-content:center;align-items:center;height:200px;position:relative;">
            <img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:contain;max-height:160px;padding:10px;">
            ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
            <div class="product-wishlist" onclick="event.stopPropagation();showNotification('❤️ Added to wishlist!')">♡</div>
        </div>
        <div class="product-info">
            <div class="product-brand">${p.brand}</div>
            <div class="product-name">${p.name}</div>
            <div class="stars">${p.stars}</div>
            <div class="product-price-row">
                <div class="product-price">
                    $${p.price.toLocaleString()}
                    ${p.oldPrice ? `<span class="old">$${p.oldPrice}</span>` : ''}
                </div>
                <button class="add-cart-btn" onclick="addToCart('${p.name}')">+ Cart</button>
            </div>
        </div>
    </div>`;
}

function renderProducts(containerID, items) {
    const el = document.getElementById(containerID);
    if (!el) return;
    el.innerHTML = items.map(createProductCard).join('');
    observeReveal();
}

function filterProducts(btn, cat) {
    document.querySelectorAll('.categories-row .category-chip').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filtered = cat === 'all' ? products.slice(0, 6) : products.filter(p => p.cat === cat);
    renderProducts('homeProducts', filtered.length ? filtered : products.slice(0, 6));
}

function filterShop(btn, cat) {
    document.querySelectorAll('.shop-filters .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filtered = cat === 'all' ? products : products.filter(p => p.cat === cat);
    renderProducts('shopProducts', filtered.length ? filtered : products);
}

// ==================== NAVIGATION ====================
function showPage(pageId) {
    const id = pageId.toLowerCase();
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop() || 'index.html';
    const targetPage = (id === 'home') ? 'index.html' : id + '.html';

    if (currentPage === targetPage) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    document.body.classList.add('page-exit');
    setTimeout(() => { window.location.href = targetPage; }, 300);
}

// ==================== FAQ ====================
function toggleFaq(item) {
    item.classList.toggle('open');
}

// ==================== CART ====================
function addToCart(name) {
    cartCount++;
    const badge = document.getElementById('cartBadge');
    if (badge) badge.textContent = cartCount;
    showNotification(`🛒 "${name}" added to cart!`);
}

// ==================== NOTIFICATION ====================
let notifTimeout;
function showNotification(msg) {
    const n = document.getElementById('notification');
    if (!n) return;
    document.getElementById('notifText').textContent = msg;
    n.classList.add('show');
    clearTimeout(notifTimeout);
    notifTimeout = setTimeout(() => n.classList.remove('show'), 3000);
}

// ==================== FORM ====================
function handleFormSubmit() {
    showNotification("✅ Message sent! We'll reply soon.");
}

// ==================== HAMBURGER ====================
function toggleMobile() {
    document.getElementById('hamburger').classList.toggle('open');
    document.getElementById('mobileMenu').classList.toggle('open');
}

function closeMobile() {
    const h = document.getElementById('hamburger');
    const m = document.getElementById('mobileMenu');
    if (h) h.classList.remove('open');
    if (m) m.classList.remove('open');
}

// ==================== SCROLL ====================
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const btt = document.getElementById('backToTop');
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
        if (btt) btt.classList.add('visible');
    } else {
        navbar.classList.remove('scrolled');
        if (btt) btt.classList.remove('visible');
    }
});

function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

// ==================== REVEAL ====================
function observeReveal() {
    const els = document.querySelectorAll('.reveal:not(.visible)');
    if (!els.length) return;
    const obs = new IntersectionObserver((entries) => {
        entries.forEach((e, i) => {
            if (e.isIntersecting) {
                setTimeout(() => e.target.classList.add('visible'), i * 80);
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.05, rootMargin: '0px 0px -10px 0px' });
    els.forEach(el => obs.observe(el));
}

// ==================== COUNTERS ====================
function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.getAttribute('data-count'));
        let current = 0;
        const step = target / 50;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current) + '+';
        }, 30);
    });
}

// ==================== RESIZE ====================
function handleResize() {
    const cat = document.getElementById('catShowcase');
    if (window.innerWidth > 768) {
        closeMobile();
        if (cat) cat.style.gridTemplateColumns = '';
    } else {
        if (cat) cat.style.gridTemplateColumns = '1fr';
    }
}
window.addEventListener('resize', handleResize);

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.remove('page-exit');
    document.body.style.opacity = '1';
    document.body.style.transform = 'scale(1)';

    if (document.getElementById('homeProducts')) {
        renderProducts('homeProducts', products.slice(0, 6));
    }
    if (document.getElementById('shopProducts')) {
        renderProducts('shopProducts', products);
    }

    if (document.querySelector('[data-count]')) {
        setTimeout(animateCounters, 300);
    }

    handleResize();

    // reveal — نشغله مرتين: مرة فوراً ومرة بعد 400ms للعناصر اللي تحتاج وقت تحميل
    observeReveal();
    setTimeout(observeReveal, 400);
});
