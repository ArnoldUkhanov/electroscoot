document.addEventListener('DOMContentLoaded', () => {
    const CART_KEY = 'cart';

    // Загружаем корзину из localStorage или создаём пустую
    let cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');

    // --- служебные функции ---

    function saveCart() {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        updateCartCount();
    }

    function updateCartCount() {
        // считаем общее количество товаров
        const totalCount = cart.reduce((sum, item) => {
            return sum + (Number(item.count) || 0);
        }, 0);

        // обновляем все элементы с id="cart-count" (на всякий случай, если их несколько)
        const countEls = document.querySelectorAll('#cart-count');
        countEls.forEach(el => {
            el.textContent = totalCount;
        });
    }

    function addToCart(name, price) {
        price = Number(price);
        if (!name || isNaN(price)) return;

        const existing = cart.find(item => item.name === name);
        if (existing) {
            existing.count += 1;
        } else {
            cart.push({ name, price, count: 1 });
        }

        saveCart();
        alert('Товар добавлен в корзину');
        renderCart(); // вдруг мы на странице cart.html
    }

    // --- обработка кнопок "В корзину" (catalog/index) ---

    const addButtons = document.querySelectorAll('.add-to-cart');
    addButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.dataset.name;
            const price = btn.dataset.price;
            addToCart(name, price);
        });
    });

    // --- логика страницы cart.html ---

    const cartItemsEl = document.getElementById('cart-items');
    const cartTotalEl = document.getElementById('cart-total');
    const cartEmptyEl = document.getElementById('cart-empty');
    const cartSummaryEl = document.getElementById('cart-summary');

    function renderCart() {
        // если этих элементов нет — значит мы не на cart.html, просто обновим счётчик и выйдем
        if (!cartItemsEl || !cartTotalEl || !cartEmptyEl || !cartSummaryEl) {
            updateCartCount();
            return;
        }

        cartItemsEl.innerHTML = '';

        if (cart.length === 0) {
            cartEmptyEl.style.display = 'block';
            cartSummaryEl.style.display = 'none';
            cartTotalEl.textContent = '0';
            updateCartCount();
            return;
        } else {
            cartEmptyEl.style.display = 'block'; // текст будет над списком
            cartSummaryEl.style.display = 'flex';
        }

        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.count;
            total += itemTotal;

            const row = document.createElement('div');
            row.className = 'cart-item';
            row.innerHTML = `
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${item.price} ₽</div>
                <div class="cart-item-qty">
                    <input type="number" min="1" value="${item.count}" data-index="${index}">
                </div>
                <div class="cart-item-subtotal">${itemTotal} ₽</div>
                <button class="cart-remove" data-index="${index}">Удалить</button>
            `;
            cartItemsEl.appendChild(row);
        });

        cartTotalEl.textContent = total.toString();
        updateCartCount();

        // изменение количества
        cartItemsEl.querySelectorAll('.cart-item-qty input').forEach(input => {
            input.addEventListener('change', () => {
                const idx = Number(input.dataset.index);
                let val = Number(input.value);
                if (isNaN(val) || val < 1) val = 1;
                cart[idx].count = val;
                saveCart();
                renderCart();
            });
        });

        // удаление товара
        cartItemsEl.querySelectorAll('.cart-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.dataset.index);
                cart.splice(idx, 1);
                saveCart();
                renderCart();
            });
        });
    }
    // --- переход на страницу заказа ---
    const goToOrder = document.getElementById("goToOrder");
    if (goToOrder) {
        goToOrder.addEventListener("click", () => {
            localStorage.setItem("order_items", JSON.stringify(cart));
        });
    }
    // первичная отрисовка и обновление счётчика при загрузке любой страницы
    renderCart();
    updateCartCount();
});
