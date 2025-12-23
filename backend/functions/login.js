import { db, ref, get } from './firebase_config.js'; //в жтой же папке

async function loginUser() {
    const button = document.getElementById('login_button'); 
    const originalText = button.innerHTML;
    button.disabled = true;
    button.innerHTML = 'Вход...';

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    // Сброс ошибок
    document.getElementById("error").innerHTML = '';
    document.getElementById("error_email").innerHTML = '';
    document.getElementById("error_password").innerHTML = '';

    if (!email && !password) {
        document.getElementById("error").innerHTML = '<p class="text-red-700">Введите адрес электронной почты и пароль!</p>';
        button.disabled = false;
        button.innerHTML = originalText;
        return;
    }
    if (!email) {
        document.getElementById("error_email").innerHTML = '<p class="text-red-700">Введите адрес электронной почты!</p>';
        button.disabled = false;
        button.innerHTML = originalText;
        return;
    }
    if (!password) {
        document.getElementById("error_password").innerHTML = '<p class="text-red-700">Введите пароль!</p>';
        button.disabled = false;
        button.innerHTML = originalText;
        return;
    }

    try {
        const snapshot = await get(ref(db, 'Users')); // db из импорта
        if (!snapshot.exists()) {
            throw new Error("Данные пользователей не найдены");
        }

        const users = snapshot.val();
        const filteredUsers = Object.values(users).filter(u => u && u.email && u.password);

        const user = filteredUsers.find(u => 
            u.email.toLowerCase() === email.toLowerCase() && 
            u.password === password
        );

        if (user) {
            // Сохраняем пользователя в sessionStorage
            sessionStorage.setItem('user', JSON.stringify(user));

            window.location.href = 'main_page.html'; //идём на главную после авторизации
        } else {
            document.getElementById("error").innerHTML = '<p class="text-red-700">Неверный email или пароль!</p>';
            button.disabled = false;
            button.innerHTML = originalText;
        }
    } catch (error) {
        console.error("Ошибка входа:", error);
        document.getElementById("error").innerHTML = '<p class="text-red-700">Ошибка сервера. Попробуйте позже.</p>';
        button.disabled = false;
        button.innerHTML = originalText;
    }


}

document.getElementById('login_button').addEventListener('click', loginUser);
