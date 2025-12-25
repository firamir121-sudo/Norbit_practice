// public/js/login.js

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const alreadyLoggedInDiv = document.getElementById('already-logged-in');

    const checkAuth = () => {
        const token = localStorage.getItem('token');
        if (token) {
            // Показываем сообщение и скрываем форму
            alreadyLoggedInDiv.classList.remove('hidden');
            loginForm.classList.add('hidden');
        }
    };

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const username = loginForm.username.value.trim();
        const password = loginForm.password.value.trim();

        if (!username || !password) {
            alert('Пожалуйста, заполните все поля.');
            return;
        }

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
            });

            const data = await response.json();

            if (response.ok) {
                alert('Вход успешен!');
                localStorage.setItem('token', data.token);
                window.location.href = 'index.html'; // Перенаправление на главную страницу
            } else {
                alert(`Ошибка: ${data.message}`);
            }
        } catch (error) {
            console.error('Ошибка при входе:', error);
            alert('Произошла ошибка при входе.');
        }
    });

    // Проверка аутентификации при загрузке страницы
    checkAuth();
});
