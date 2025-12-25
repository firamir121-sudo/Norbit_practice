// public/js/menu.js

document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItemsContainer = document.getElementById('menu-items');
    const searchInput = document.getElementById('search-input');
    let menuData = []; // Для хранения полученных данных

    // Функция для получения данных меню из API
    const fetchMenu = async () => {
        try {
            const response = await fetch('/api/menu'); // Используем относительный путь
            if (!response.ok) {
                throw new Error('Ошибка при получении данных меню');
            }
            menuData = await response.json();
            console.log('Полученные данные меню:', menuData);
            displayMenu(menuData);
        } catch (error) {
            console.error('Ошибка:', error);
            menuItemsContainer.innerHTML = '<p>Не удалось загрузить меню. Пожалуйста, попробуйте позже.</p>';
        }
    };

    // Функция для отображения меню
    const displayMenu = (data) => {
        menuItemsContainer.innerHTML = ''; // Очистка контейнера

        if (data.length === 0) {
            menuItemsContainer.innerHTML = '<p>Меню пусто.</p>';
            return;
        }

        data.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.classList.add('menu-item');
            menuItem.setAttribute('data-category', item.category);

            menuItem.innerHTML = `
                <img src="${item.image_url}" alt="${item.name}" loading="lazy">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <p class="price">${parseFloat(item.price).toFixed(2)} ₽</p>
                <button class="add-to-cart">Добавить в корзину</button>
            `;

            menuItemsContainer.appendChild(menuItem);
        });
    };

    // Функция для фильтрации меню
    const filterMenu = (category) => {
        let filteredData = [];
        if (category === 'all') {
            filteredData = menuData;
        } else {
            filteredData = menuData.filter(item => item.category === category);
        }
        displayMenu(filteredData);
    };

    // Функция для поиска по меню
    const searchMenu = (query) => {
        const lowerQuery = query.toLowerCase();
        const filteredData = menuData.filter(item => 
            item.name.toLowerCase().includes(lowerQuery) || 
            item.description.toLowerCase().includes(lowerQuery)
        );
        displayMenu(filteredData);
    };

    // Добавление обработчиков событий к кнопкам фильтра
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Удаление класса 'active' у всех кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Добавление класса 'active' к нажатой кнопке
            button.classList.add('active');

            const category = button.getAttribute('data-category');
            filterMenu(category);
        });
    });

    // Обработчик поиска
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim();
        searchMenu(query);
    });

    // Обработчик добавления в корзину (делегирование событий)
    menuItemsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const menuItem = e.target.parentElement;
            const itemName = menuItem.querySelector('h3').innerText;
            const itemPrice = parseFloat(menuItem.querySelector('.price').innerText.replace(' ₽', ''));
            const itemImage = menuItem.querySelector('img').src;

            // Создание объекта товара
            const cartItem = {
                name: itemName,
                price: itemPrice,
                image: itemImage,
                quantity: 1
            };

            // Получение корзины из localStorage
            let cart = localStorage.getItem('cart');
            cart = cart ? JSON.parse(cart) : [];

            // Проверка, есть ли уже этот товар в корзине
            const existingItem = cart.find(item => item.name === cartItem.name);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push(cartItem);
            }

            // Сохранение обновленной корзины в localStorage
            localStorage.setItem('cart', JSON.stringify(cart));

            // Вывод уведомления с помощью Toastify
            Toastify({
                text: `${cartItem.name} добавлен(а) в корзину.`,
                duration: 3000,
                close: true,
                gravity: "top",
                position: "right",
                backgroundColor: "#2E7D32",
            }).showToast();
        }
    });

    // Инициализация: получение и отображение меню
    fetchMenu();
});
