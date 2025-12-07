// ГЛАВНЫЙ КОД САЙТА KOTRP

// 1. ЖДЕМ КОГДА СТРАНИЦА ПОЛНОСТЬЮ ЗАГРУЗИТСЯ
document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт KOTRP загружен!');
    
    // 2. ЗАГРУЖАЕМ ТОВАРЫ НА СТРАНИЦУ
    loadProducts();
    
    // 3. НАСТРАИВАЕМ МОДАЛЬНОЕ ОКНО ОПЛАТЫ
    setupPaymentModal();
    
    // 4. ДЕЛАЕМ ПЛАВНУЮ ПРОКРУТКУ
    setupSmoothScroll();
    
    // 5. ОБНОВЛЯЕМ КОНТАКТЫ ИЗ CONFIG
    updateContacts();
});

// ФУНКЦИЯ: ЗАГРУЗКА ТОВАРОВ
function loadProducts() {
    console.log('Загружаем товары...');
    
    // ЗАГРУЗКА ВАЛЮТЫ
    const currencyGrid = document.getElementById('currencyProducts');
    products.currency.forEach(product => {
        currencyGrid.appendChild(createProductCard(product));
    });
    
    // ЗАГРУЗКА АВТО
    const carsGrid = document.getElementById('carsProducts');
    products.cars.forEach(product => {
        carsGrid.appendChild(createProductCard(product));
    });
    
    // ЗАГРУЗКА ДОМОВ
    const housesGrid = document.getElementById('housesProducts');
    products.houses.forEach(product => {
        housesGrid.appendChild(createProductCard(product));
    });
}

// ФУНКЦИЯ: СОЗДАНИЕ КАРТОЧКИ ТОВАРА
function createProductCard(product) {
    // СОЗДАЕМ DIV ДЛЯ КАРТОЧКИ
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = product.id;
    
    // ДОБАВЛЯЕМ БЕЙДЖ АКЦИИ ЕСЛИ ЕСТЬ
    let badgeHTML = '';
    if (product.hot) {
        badgeHTML = '<div class="product-badge">🔥 АКЦИЯ</div>';
    }
    
    // СОЗДАЕМ HTML ЦЕНЫ (СТАРАЯ И НОВАЯ)
    let priceHTML = '';
    if (product.oldPrice) {
        priceHTML = `
            <div class="product-price">
                <span class="price-old">${product.oldPrice}</span>
                <span class="price-current">${product.price}</span>
            </div>
        `;
    } else {
        priceHTML = `
            <div class="product-price">
                <span class="price-current">${product.price}</span>
            </div>
        `;
    }
    
    // СОБИРАЕМ ВСЮ КАРТОЧКУ
    card.innerHTML = `
        ${badgeHTML}
        <div class="product-icon">
            <i class="${product.icon}"></i>
        </div>
        <div class="product-content">
            <h3 class="product-title">${product.title}</h3>
            <p class="product-desc">${product.description}</p>
            ${priceHTML}
            <button class="buy-btn" onclick="openPaymentModal('${product.id}')">
                <i class="fas fa-shopping-cart"></i> Купить сейчас
            </button>
        </div>
    `;
    
    return card;
}

// ФУНКЦИЯ: НАСТРОЙКА МОДАЛЬНОГО ОКНА
function setupPaymentModal() {
    const modal = document.getElementById('paymentModal');
    const closeBtn = document.querySelector('.modal-close');
    const cancelBtn = document.querySelector('.close-modal-btn');
    const confirmBtn = document.getElementById('confirmPaymentBtn');
    
    // ЗАКРЫТИЕ ПО КРЕСТИКУ
    closeBtn.onclick = function() {
        modal.style.display = 'none';
    };
    
    // ЗАКРЫТИЕ ПО КНОПКЕ ОТМЕНА
    cancelBtn.onclick = function() {
        modal.style.display = 'none';
    };
    
    // ЗАКРЫТИЕ ПО КЛИКУ ВНЕ ОКНА
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
    
    // КНОПКА ПОДТВЕРЖДЕНИЯ
    confirmBtn.onclick = function() {
        alert('✅ Спасибо за покупку! Пришлите скриншот перевода на @EgorikGames791');
        modal.style.display = 'none';
    };
}

// ФУНКЦИЯ: ОТКРЫТИЕ МОДАЛЬКИ ДЛЯ КОНКРЕТНОГО ТОВАРА
function openPaymentModal(productId) {
    console.log('Открываем покупку товара:', productId);
    
    // ИЩЕМ ТОВАР ВО ВСЕХ КАТЕГОРИЯХ
    let selectedProduct = null;
    
    // ПРОВЕРЯЕМ ВАЛЮТУ
    for (let product of products.currency) {
        if (product.id === productId) {
            selectedProduct = product;
            break;
        }
    }
    
    // ПРОВЕРЯЕМ АВТО
    if (!selectedProduct) {
        for (let product of products.cars) {
            if (product.id === productId) {
                selectedProduct = product;
                break;
            }
        }
    }
    
    // ПРОВЕРЯЕМ ДОМА
    if (!selectedProduct) {
        for (let product of products.houses) {
            if (product.id === productId) {
                selectedProduct = product;
                break;
            }
        }
    }
    
    // ЕСЛИ ТОВАР НЕ НАЙДЕН - ВЫХОДИМ
    if (!selectedProduct) {
        alert('Товар не найден!');
        return;
    }
    
    // ОБНОВЛЯЕМ ИНФОРМАЦИЮ В МОДАЛЬНОМ ОКНЕ
    document.getElementById('modalProductTitle').textContent = selectedProduct.title;
    document.getElementById('modalProductDesc').textContent = selectedProduct.description;
    document.getElementById('modalProductPrice').textContent = selectedProduct.price;
    
    // ОБНОВЛЯЕМ КОММЕНТАРИЙ ДЛЯ ПЕРЕВОДА
    document.getElementById('modalPaymentComment').textContent = 
        `С сайта (${selectedProduct.title})`;
    
    // ПОКАЗЫВАЕМ МОДАЛЬНОЕ ОКНО
    document.getElementById('paymentModal').style.display = 'flex';
}

// ФУНКЦИЯ: ПЛАВНАЯ ПРОКРУТКА
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ФУНКЦИЯ: ОБНОВЛЕНИЕ КОНТАКТОВ ИЗ КОНФИГА
function updateContacts() {
    // ОБНОВЛЯЕМ НОМЕР КАРТЫ В КОНТАКТАХ
    const cardElements = document.querySelectorAll('.card-number');
    cardElements.forEach(el => {
        el.textContent = config.cardNumber;
    });
    
    // ОБНОВЛЯЕМ НОМЕР КАРТЫ В МОДАЛЬКЕ
    const modalCard = document.querySelector('.card-number-large');
    if (modalCard) {
        modalCard.textContent = config.cardNumber;
    }
}

// ФУНКЦИЯ: КНОПКА "НАВЕРХ" (ДОПОЛНИТЕЛЬНО)
function createBackToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 40px;
        height: 40px;
        background: #3b82f6;
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 18px;
        cursor: pointer;
        display: none;
        z-index: 100;
        box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
    `;
    
    document.body.appendChild(button);
    
    // ПОКАЗЫВАЕМ КНОПКУ ПРИ ПРОКРУТКЕ
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            button.style.display = 'block';
        } else {
            button.style.display = 'none';
        }
    });
    
    // ПРОКРУТКА НАВЕРХ
    button.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// СОЗДАЕМ КНОПКУ "НАВЕРХ" ПОСЛЕ ЗАГРУЗКИ СТРАНИЦЫ
window.addEventListener('load', createBackToTopButton);