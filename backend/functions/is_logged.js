function updateUI() {
    const userData = JSON.parse(sessionStorage.getItem('user'));

    const authLink = document.getElementById('auth-link'); 
    const navList = document.querySelector('header ul');

    if (userData) {
        // Вощул — показываем "Выход"
        if (authLink) {
            authLink.innerHTML = `<a href="#" id="logout-btn" class="hover:underline me-4 md:me-6">Выход</a>`;

            // выход
            document.getElementById('logout-btn')?.addEventListener('click', (e) => {
                e.preventDefault();
                sessionStorage.removeItem('user');
                window.location.reload(); 
            });

            if (userData.role == 1 ) {
            navList.insertAdjacentHTML('beforeend', `
                <li><a href="data_table.html" id="db_data" class="hover:underline me-4 md:me-6">Данные БД</a></li>
                <li><a href="crud.html" id="crud_page" class="hover:underline me-4 md:me-6">CRUD</a></li>
            `);
        }
        }

        if (window.location.pathname.includes('autho.html') || window.location.pathname.includes('login.html')) {
            window.location.href = 'main_page.html';
        }
    } else {
        // Не вошёл
        if (authLink) {
            authLink.innerHTML = `<a href="autho.html" class="hover:underline me-4 md:me-6">Вход/Регистрация</a>`;
        }

        if (window.location.pathname.includes('data_table.html') || 
            window.location.pathname.includes('crud.html')) {
            window.location.href = 'index.html';
        }
    }
}

document.addEventListener('DOMContentLoaded', updateUI);