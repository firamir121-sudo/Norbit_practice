// public/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logout-btn');
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');

    const checkAuth = () => {
        const token = localStorage.getItem('token');
        if (token) {
            // Показываем кнопку "Выйти" и скрываем "Вход" и "Регистрация"
            if (logoutBtn) logoutBtn.classList.remove('hidden');
            document.querySelectorAll('.auth-link').forEach(link => link.classList.add('hidden'));
        } else {
            // Скрываем кнопку "Выйти" и показываем "Вход" и "Регистрация"
            if (logoutBtn) logoutBtn.classList.add('hidden');
            document.querySelectorAll('.auth-link').forEach(link => link.classList.remove('hidden'));
        }
    };

    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('token');
            Toastify({
                text: "Вы вышли из системы.",
                duration: 3000,
                close: true,
                gravity: "top",
                position: "right",
                backgroundColor: "#FF6347",
            }).showToast();
            checkAuth();
            window.location.href = 'menu.html';
        });
    }

    if (menuToggle && menu) {
        // Обработчик для гамбургер-меню
        menuToggle.addEventListener('click', () => {
            menu.classList.toggle('active');
        });

        // Закрытие меню при выборе пункта
        menu.addEventListener('click', (e) => {
            if (e.target.tagName === 'A') {
                menu.classList.remove('active');
            }
        });
    }

    // Инициализация
    checkAuth();
});
