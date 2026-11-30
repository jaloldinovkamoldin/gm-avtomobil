// Ochiq va barqaror ishlaydigan avtomobil rasmlari bazasi (50+ mahsulot)
const carsData = [
    { id: 1, name: "Chevrolet Cobalt", category: "Sedan", model: "Cobalt", year: 2026, engine: "1.5 L", fuel: "Benzin", transmission: "Avtomat", trim: "LTZ", color: "Oq", price: 145000000, image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop&q=60" },
    { id: 2, name: "Chevrolet Onix", category: "Sedan", model: "Onix", year: 2026, engine: "1.2 Turbo", fuel: "Benzin", transmission: "Avtomat", trim: "Premier", color: "Qora", price: 185000000, image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&auto=format&fit=crop&q=60" },
    { id: 3, name: "Chevrolet Tracker", category: "Crossover", model: "Tracker", year: 2026, engine: "1.2 Turbo", fuel: "Benzin", transmission: "Avtomat", trim: "Premier", color: "Qizil", price: 245000000, image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&auto=format&fit=crop&q=60" },
    { id: 4, name: "Chevrolet Malibu XL", category: "Sedan", model: "Malibu XL", year: 2026, engine: "2.0 Turbo", fuel: "Benzin", transmission: "Avtomat", trim: "Midnight", color: "Qora", price: 395000000, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=60" },
    { id: 5, name: "Chevrolet Captiva", category: "SUV", model: "Captiva", year: 2026, engine: "1.5 Turbo", fuel: "Benzin", transmission: "Avtomat", trim: "Premier", color: "Kulrang", price: 340000000, image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&auto=format&fit=crop&q=60" },
    { id: 6, name: "Chevrolet Tahoe", category: "SUV", model: "Tahoe", year: 2026, engine: "5.3 V8", fuel: "Benzin", transmission: "Avtomat", trim: "High Country", color: "Qora", price: 1150000000, image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&auto=format&fit=crop&q=60" },
    { id: 7, name: "Chevrolet Equinox", category: "Crossover", model: "Equinox", year: 2026, engine: "2.0 Turbo", fuel: "Benzin", transmission: "Avtomat", trim: "RS", color: "Oq", price: 410000000, image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&auto=format&fit=crop&q=60" },
    { id: 8, name: "Chevrolet Traverse", category: "SUV", model: "Traverse", year: 2026, engine: "3.6 V6", fuel: "Benzin", transmission: "Avtomat", trim: "Premier", color: "Kumush", price: 580000000, image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=800&auto=format&fit=crop&q=60" },
    { id: 9, name: "Chevrolet Damas", category: "Crossover", model: "Damas", year: 2026, engine: "0.8 L", fuel: "Benzin", transmission: "Mexanika", trim: "Standard", color: "Oq", price: 92000000, image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=60" },
    { id: 10, name: "Chevrolet Labo", category: "Crossover", model: "Labo", year: 2026, engine: "0.8 L", fuel: "Benzin", transmission: "Mexanika", trim: "Standard", color: "Oq", price: 91000000, image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&auto=format&fit=crop&q=60" }
];

const extraModels = ["Cobalt", "Onix", "Tracker", "Malibu XL", "Captiva", "Equinox"];
for (let i = 11; i <= 60; i++) {
    let baseModel = extraModels[i % extraModels.length];
    let priceMultiplier = 130000000 + (i * 3500000);
    carsData.push({
        id: i,
        name: `Chevrolet ${baseModel} (${i}-versiya)`,
        category: baseModel === 'Tracker' || baseModel === 'Captiva' || baseModel === 'Equinox' ? 'Crossover' : 'Sedan',
        model: baseModel,
        year: 2025 + (i % 2),
        engine: "1.5 L",
        fuel: "Benzin",
        transmission: i % 2 === 0 ? "Avtomat" : "Mexanika",
        trim: i % 3 === 0 ? "Premier" : "LTZ",
        color: i % 4 === 0 ? "Qora" : "Oq",
        price: priceMultiplier,
        image: carsData.find(c => c.model === baseModel)?.image || "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop&q=60"
    });
}

let cart = JSON.parse(localStorage.getItem('gm_cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    renderCars(carsData);
    updateCartCount();
    initTheme();
    initEventListeners();
});

function initCarousel() {
    const carousel = document.getElementById('carousel');
    const dotsContainer = document.getElementById('carousel-dots');
    const slidesData = carsData.slice(0, 10);
    
    carousel.innerHTML = slidesData.map((car) => `
        <div class="carousel-slide" style="background-image: url('${car.image}')">
            <div class="carousel-caption">
                <h2>${car.name}</h2>
                <p>${car.price.toLocaleString()} so'm</p>
                <button class="btn-primary" onclick="openOrderModal('${car.name}', ${car.price})">Buyurtma berish</button>
            </div>
        </div>
    `).join('');

    dotsContainer.innerHTML = slidesData.map((_, index) => `
        <span class="dot ${index === 0 ? 'active' : ''}" data-index="${index}"></span>
    `).join('');

    let currentSlide = 0;
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');

    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;
        carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentSlide].classList.add('active');
    }

    document.querySelector('.next-btn').addEventListener('click', () => showSlide(currentSlide + 1));
    document.querySelector('.prev-btn').addEventListener('click', () => showSlide(currentSlide - 1));
    dots.forEach((dot, idx) => dot.addEventListener('click', () => showSlide(idx)));

    setInterval(() => showSlide(currentSlide + 1), 4000);
}

function renderCars(data) {
    const grid = document.getElementById('cars-grid');
    if (data.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 40px;">Hech qanday avtomobil topilmadi.</p>`;
        return;
    }

    grid.innerHTML = data.map(car => `
        <div class="car-card">
            <div class="car-img-box">
                <span class="car-badge">${car.trim}</span>
                <img src="${car.image}" alt="${car.name}" loading="lazy">
            </div>
            <div class="car-details">
                <h3>${car.name}</h3>
                <div class="car-specs">
                    <span>Yil: ${car.year}</span>
                    <span>Dvigatel: ${car.engine}</span>
                    <span>Yoqilg'i: ${car.fuel}</span>
                    <span>Uzatma: ${car.transmission}</span>
                </div>
                <div class="car-price">${car.price.toLocaleString()} so'm</div>
                <div class="car-actions">
                    <button class="btn-outline" onclick="addToCart(${car.id})">Savatcha</button>
                    <button class="btn-primary" onclick="openOrderModal('${car.name}', ${car.price})">Buyurtma</button>
                </div>
            </div>
        </div>
    `).join('');
}

function initEventListeners() {
    const categorySelect = document.getElementById('filter-category');
    const modelSelect = document.getElementById('filter-model');
    const sortSelect = document.getElementById('filter-sort');
    const resetBtn = document.getElementById('reset-filters');
    const searchInput = document.getElementById('main-search');

    function applyFilters() {
        let result = [...carsData];
        const cat = categorySelect.value;
        const mod = modelSelect.value;
        const sort = sortSelect.value;
        const query = searchInput.value.toLowerCase();

        if (cat !== 'all') result = result.filter(c => c.category === cat);
        if (mod !== 'all') result = result.filter(c => c.model === mod);
        if (query) result = result.filter(c => c.name.toLowerCase().includes(query));

        if (sort === 'low-high') result.sort((a, b) => a.price - b.price);
        if (sort === 'high-low') result.sort((a, b) => b.price - a.price);

        renderCars(result);
    }

    categorySelect.addEventListener('change', applyFilters);
    modelSelect.addEventListener('change', applyFilters);
    sortSelect.addEventListener('change', applyFilters);
    searchInput.addEventListener('input', applyFilters);

    resetBtn.addEventListener('click', () => {
        categorySelect.value = 'all';
        modelSelect.value = 'all';
        sortSelect.value = 'default';
        searchInput.value = '';
        renderCars(carsData);
    });

    document.getElementById('menu-toggle').addEventListener('click', () => {
        document.querySelector('.nav-links').classList.toggle('active');
    });

    document.getElementById('search-toggle-btn').addEventListener('click', () => {
        const sb = document.getElementById('search-container');
        sb.style.display = sb.style.display === 'block' ? 'none' : 'block';
    });

    const cartModal = document.getElementById('cart-modal');
    const loginModal = document.getElementById('login-modal');
    const orderModal = document.getElementById('order-modal');

    document.getElementById('cart-btn').addEventListener('click', () => {
        renderCartItems();
        cartModal.style.display = 'flex';
    });
    document.getElementById('close-cart').addEventListener('click', () => cartModal.style.display = 'none');

    document.getElementById('login-open-btn').addEventListener('click', () => loginModal.style.display = 'flex');
    document.getElementById('close-login').addEventListener('click', () => loginModal.style.display = 'none');
    document.getElementById('close-order').addEventListener('click', () => orderModal.style.display = 'none');

    document.getElementById('tab-login').addEventListener('click', (e) => {
        document.getElementById('login-form').style.display = 'flex';
        document.getElementById('register-form').style.display = 'none';
        e.target.classList.add('active');
        document.getElementById('tab-register').classList.remove('active');
    });
    document.getElementById('tab-register').addEventListener('click', (e) => {
        document.getElementById('register-form').style.display = 'flex';
        document.getElementById('login-form').style.display = 'none';
        e.target.classList.add('active');
        document.getElementById('tab-login').classList.remove('active');
    });
}

function filterByCategory(cat) {
    document.getElementById('filter-category').value = cat;
    document.getElementById('filter-category').dispatchEvent(new Event('change'));
}

function addToCart(id) {
    const car = carsData.find(c => c.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...car, quantity: 1 });
    }
    saveCart();
    updateCartCount();
    alert(`${car.name} savatchaga qo'shildi!`);
}

function saveCart() {
    localStorage.setItem('gm_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').innerText = totalCount;
}

function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    const totalPriceEl = document.getElementById('cart-total-price');

    if (cart.length === 0) {
        container.innerHTML = `<p>Savatchangiz bo'sh.</p>`;
        totalPriceEl.innerText = '0';
        return;
    }

    let total = 0;
    container.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>${item.price.toLocaleString()} so'm x ${item.quantity}</p>
                </div>
                <button class="btn-outline" onclick="removeFromCart(${item.id})">O'chirish</button>
            </div>
        `;
    }).join('');

    totalPriceEl.innerText = total.toLocaleString();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartCount();
    renderCartItems();
}

function openOrderModal(carName, carPrice) {
    document.getElementById('order-car').value = carName;
    document.getElementById('order-price').value = carPrice.toLocaleString() + " so'm";
    document.getElementById('order-modal').style.display = 'flex';
}

document.getElementById('order-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Buyurtmangiz qabul qilindi! Operatorlarimiz tez orada siz bilan bog'lanadi.");
    document.getElementById('order-modal').style.display = 'none';
    document.getElementById('order-form').reset();
});

function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('gm_theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    themeToggle.innerHTML = currentTheme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        let newTheme = theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('gm_theme', newTheme);
        themeToggle.innerHTML = newTheme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    });
}