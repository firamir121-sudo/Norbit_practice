// public/js/cart.js

document.addEventListener('DOMContentLoaded', () => {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceEl = document.getElementById('total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const orderForm = document.getElementById('order-form');

    // Проверка аутентификации
    const token = localStorage.getItem('token');
    if (!token) {
        Toastify({
            text: "Пожалуйста, войдите в систему, чтобы просматривать корзину.",
            duration: 3000,
            close: true,
            gravity: "top",
            position: "right",
            backgroundColor: "#FF6347",
        }).showToast();
        window.location.href = 'login.html';
        return;
    }

    // Функция для отображения корзины
    const displayCart = () => {
        let cart = localStorage.getItem('cart');
        cart = cart ? JSON.parse(cart) : [];

        // Очистка контейнера
        cartItemsContainer.innerHTML = '';

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Ваша корзина пуста.</p>';
            totalPriceEl.innerText = '0';
            checkoutBtn.disabled = true;
            return;
        }

        checkoutBtn.disabled = false;

        let total = 0;

        cart.forEach((item, index) => {
            total += item.price * item.quantity;

            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');

            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" width="80">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>Количество: ${item.quantity}</p>
                    <p>Цена за единицу: ${item.price.toFixed(2)} ₽</p>
                </div>
                <div class="cart-item-actions">
                    <button class="increase" data-index="${index}">+</button>
                    <button class="decrease" data-index="${index}">-</button>
                    <button class="remove" data-index="${index}">Удалить</button>
                </div>
            `;

            cartItemsContainer.appendChild(cartItem);
        });

        totalPriceEl.innerText = total.toFixed(2);
    };

    // Функция для обновления корзины в localStorage
    const updateCart = (cart) => {
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
    };

    // Обработчик кнопок увеличения, уменьшения и удаления
    cartItemsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('increase')) {
            const index = e.target.getAttribute('data-index');
            let cart = JSON.parse(localStorage.getItem('cart'));
            cart[index].quantity += 1;
            updateCart(cart);
        }

        if (e.target.classList.contains('decrease')) {
            const index = e.target.getAttribute('data-index');
            let cart = JSON.parse(localStorage.getItem('cart'));
            if (cart[index].quantity > 1) {
                cart[index].quantity -= 1;
                updateCart(cart);
            }
        }

        if (e.target.classList.contains('remove')) {
            const index = e.target.getAttribute('data-index');
            let cart = JSON.parse(localStorage.getItem('cart'));
            cart.splice(index, 1);
            updateCart(cart);
        }
    });

    // Обработчик формы оформления заказа
    orderForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        let cart = JSON.parse(localStorage.getItem('cart'));
        if (cart.length === 0) {
            Toastify({
                text: "Ваша корзина пуста.",
                duration: 3000,
                close: true,
                gravity: "top",
                position: "right",
                backgroundColor: "#FF6347",
            }).showToast();
            return;
        }

        const address = document.getElementById('address').value.trim();
        const contact_number = document.getElementById('contact_number').value.trim();

        if (!address || !contact_number) {
            Toastify({
                text: "Пожалуйста, укажите адрес и контактный номер.",
                duration: 3000,
                close: true,
                gravity: "top",
                position: "right",
                backgroundColor: "#FF6347",
            }).showToast();
            return;
        }

        // Пример отправки заказа на сервер
        try {
            const response = await fetch('/api/checkout', { // Относительный путь
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` // Если требуется аутентификация
                },
                body: JSON.stringify({ items: cart, address, contact_number })
            });

            const data = await response.json();

            if (response.ok) {
                Toastify({
                    text: "Заказ оформлен успешно!",
                    duration: 3000,
                    close: true,
                    gravity: "top",
                    position: "right",
                    backgroundColor: "#2E7D32",
                }).showToast();
                localStorage.removeItem('cart');
                displayCart();
                orderForm.reset();
            } else {
                Toastify({
                    text: `Ошибка: ${data.message}`,
                    duration: 3000,
                    close: true,
                    gravity: "top",
                    position: "right",
                    backgroundColor: "#FF6347",
                }).showToast();
            }
        } catch (error) {
            console.error('Ошибка при оформлении заказа:', error);
            Toastify({
                text: "Произошла ошибка при оформлении заказа.",
                duration: 3000,
                close: true,
                gravity: "top",
                position: "right",
                backgroundColor: "#FF6347",
            }).showToast();
        }
    });

    // Инициализация
    displayCart();
});
