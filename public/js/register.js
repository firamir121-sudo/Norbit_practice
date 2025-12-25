// public/js/register.js

document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');
    const alreadyLoggedInDiv = document.getElementById('already-logged-in');

    const checkAuth = () => {
        const token = localStorage.getItem('token');
        if (token) {
            // Показываем сообщение и скрываем форму
            alreadyLoggedInDiv.classList.remove('hidden');
            registerForm.classList.add('hidden');
        }
    };

    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = registerForm.email.value.trim();
        const username = registerForm.username.value.trim();
        const password = registerForm.password.value.trim();

        if (!email || !username || !password) {
            alert('Пожалуйста, заполните все поля.');
            return;
        }

        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, username, password }),
            });

            const data = await response.json();

            if (response.ok) {
                alert('Регистрация успешна! Теперь вы можете войти.');
                window.location.href = 'login.html';
            } else {
                alert(`Ошибка: ${data.message}`);
            }
        } catch (error) {
            console.error('Ошибка при регистрации:', error);
            alert('Произошла ошибка при регистрации.');
        }
    });

    // Проверка аутентификации при загрузке страницы
    checkAuth();
});
