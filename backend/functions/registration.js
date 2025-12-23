import { db, ref, get } from './firebase_config.js';

const clientRef = ref(db, 'Users');

async function addDataToDataBase(Email, Password, Surname) {
    try {
        const snapshot = await get(clientRef);
        let maxNumber = 0;
        
        if (snapshot.exists()) {
            const data = snapshot.val();
            Object.keys(data).forEach((key) => {
                const num = parseInt(key);
                if (!isNaN(num) && num > maxNumber) {
                    maxNumber = num;
                }
            });
        }
        
        const newNumber = maxNumber + 1;
        const newClientRef = ref(db, `Users/${newNumber}`);
        
        await set(newClientRef, { 
            Email, 
            user_id: newNumber, 
            role: 2, 
            Password, 
            Surname 
        });
        
        return { success: true, id: newNumber };
        
    } catch (error) {
        console.error("Ошибка при добавлении данных:", error);
        return { success: false, error: error.message };
    }
}

function validatePasswords(password, confirmPassword) {
    if (password !== confirmPassword) {
        return {
            isValid: false,
            message: "Пароли не совпадают!"
        };
    }
    
    if (password.length < 6) {
        return {
            isValid: false,
            message: "Пароль должен содержать минимум 6 символов!"
        };
    }
    
    return { isValid: true };
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateSurn(name) {
    return /^[A-Za-zА-Яа-яЁё\s-]+$/.test(name);
}

async function registerUser(event) {
    event.preventDefault(); // Предотвращает отправку формы
    
    const password = document.getElementById('password').value;
    const email = document.getElementById('email').value.trim();
    const surname = document.getElementById('surname').value.trim();  
    const confirmPassword = document.getElementById('confirm_зassword').value;  
    if (!email || !password || !surname || !confirmPassword) {
        Swal.fire({
            icon: "error",
            title: "Ошибка...",
            text: "Пожалуйста, заполните все поля!"
        });
        return;
    }

    if (!validateEmail(email)) {
        Swal.fire({
            icon: "error",
            title: "Ошибка...",
            text: "Введите корректный email адрес!"
        });
        return;
    }

    if (!validateSurn(surname)) {
        Swal.fire({
            icon: "error",
            title: "Ошибка...",
            text: "Имя и фамилия должны содержать только буквы!"
        });
        return;
    }

    const passwordValidation = validatePasswords(password, confirmPassword);
    if (!passwordValidation.isValid) {
        Swal.fire({
            icon: "error",
            title: "Ошибка...",
            text: passwordValidation.message
        });
        return;
    }

    try {
        const snapshot = await get(clientRef);
        if (snapshot.exists()) {
            const users = snapshot.val();
            const userExists = Object.values(users).some(user => 
                user && user.email && user.email.toLowerCase() === email.toLowerCase()
            );
            
            if (userExists) {
                Swal.fire({
                    icon: "error",
                    title: "Ошибка...",
                    text: "Пользователь с таким email уже существует!"
                });
                return;
            }
        }

        const result = await addDataToDataBase(email, password, surname);
        
        if (result.success) {
            Swal.fire({
                icon: "success",
                title: "Успех!",
                text: "Регистрация прошла успешно!",
                timer: 1500,
                showConfirmButton: false
            }).then(() => {
                
                window.location.href = 'index.html';
            });
        } else {
            throw new Error(result.error);
        }
        
    } catch (error) {
        console.error("Ошибка регистрации:", error);
        Swal.fire({
            icon: "error",
            title: "Ошибка",
            text: "Произошла ошибка при регистрации. Пожалуйста, попробуйте позже."
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const registerButton = document.getElementById('registr_button');
    const loginForm = document.getElementById('registr_form');
    
    if (registerButton && loginForm) {
        loginForm.addEventListener('submit', registerUser);
        
        registerButton.addEventListener('click', function(event) {
            event.preventDefault();
            registerUser(event);
        });
    }
});

