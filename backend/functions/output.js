import { db, ref, get } from './firebase_config.js';

const clientRef = ref(db,'Users');
const clientSnapshot = await get(clientRef);

const flyghtsRef = ref(db,'Flights');
const flyightsSnapshot = await get(flyghtsRef);

const reservRef = ref(db,'Reservations');
const reservSnapshot = await get(reservRef);


const worker_data = [];
const pass_data = [];

const fly_data = []
const reserv_data = []


if (clientSnapshot.exists()) {
    clientSnapshot.forEach((childSnapshot) => {
        const userData = childSnapshot.val(); // Получаем данные пользователя
        const userId = userData.user_id;      // Вот здесь реальное значение!

        if (userId === 2) {
            // Пассажир
            pass_data.push({
                key: childSnapshot.key,
                surname: userData.surname || 'Не указано',
                email: userData.email || 'Не указано'
            });
        } else if (userId === 3) {
            // Работник
            worker_data.push({
                key: childSnapshot.key,
                surname: userData.surname || 'Не указано',
                email: userData.email || 'Не указано'
            });
        }
    });
}


if (flyightsSnapshot.exists()) {
    flyightsSnapshot.forEach((childSnapshot) => {
        const data = childSnapshot.val(); // Получаем данные пользователя      // Вот здесь реальное значение!

            fly_data.push({
                key: childSnapshot.key,
                from: data.from,
                to: data.to,
                time:data.time,
                cost: data.cost
            });
    });
}

async function createFlyBlock(user) {
    const list = document.getElementById('flights_list'); 

    const row = document.createElement('tr');
    row.className = "odd:bg-white even:bg-gray-50 border-b dark:border-gray-700";

    row.innerHTML = `
        <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">
            ${user.from}
        </td>
        <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">
            ${user.to}
        </td>
        <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">
            ${user.time}
        </td>
        <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">
            ${user.cost}
        </td>
        <td class="px-6 py-4">
            <button class="edit-btn font-medium text-[#800020] dark:text-[#800020] hover:text-[#fa0240]">Редактировать</button>
        </td>
        <td class="px-6 py-4">
            <button class="delete-btn font-medium text-[#800020] dark:text-[#800020] hover:text-[#fa0240]">Удалить</button>
        </td>
    `;

    list.appendChild(row);

        const editBtn = row.querySelector('.edit-btn');
        const deleteBtn = row.querySelector('.delete-btn');

        editBtn.addEventListener('click', () => openEditModal(user));
        deleteBtn.addEventListener('click', () => deleteClient(user.key));
}

async function createPassengerBlock(user) {
    const list = document.getElementById('passangers_list'); 

    const row = document.createElement('tr');
    row.className = "odd:bg-white even:bg-gray-50 border-b dark:border-gray-700";

    row.innerHTML = `
        <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">
            ${user.surname}
        </td>
        <td class="px-6 py-4 text-gray-500 dark:text-gray-400">
            ${user.email}
        </td>
        <td class="px-6 py-4">
            <a href="#" class="font-medium text-[#800020] hover:text-[#fa0240]">Редактировать</a>
        </td>
        <td class="px-6 py-4">
            <a href="#" class="font-medium text-[#800020] hover:text-[#fa0240]">Удалить</a>
        </td>
    `;

    list.appendChild(row);
}

async function createWorkerBlock(user) {
    const list = document.getElementById('workers_list'); 

    const row = document.createElement('tr');
    row.className = "odd:bg-white even:bg-gray-50 border-b dark:border-gray-700";

    row.innerHTML = `
        <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">
            ${user.surname}
        </td>
        <td class="px-6 py-4 text-gray-500 dark:text-gray-400">
            ${user.email}
        </td>
        <td class="px-6 py-4">
            <a href="#" class="font-medium text-[#800020] hover:text-[#fa0240]">Редактировать</a>
        </td>
        <td class="px-6 py-4">
            <a href="#" class="font-medium text-[#800020] hover:text-[#fa0240]">Удалить</a>
        </td>
    `;

    list.appendChild(row);
}

async function renderUsers() {

    for (const user of pass_data) {
        await createPassengerBlock(user);
    }
    for (const user of worker_data) {
        await createWorkerBlock(user);
    }
    for (const fly of fly_data) {
        await createFlyBlock(fly);
    }
    for (const res of reserv_data) {
        await createReservBlock(res);
    }
}

renderUsers().catch(console.error);

function openEditModal(data) {
    currentClientKey = data.key;
    const modal = document.getElementById('editModal');
    
    // Заполняем поля текущими значениями
    document.getElementById('editSurname').value = data.Surname ;
    document.getElementById('editName').value = data.Name ;
    document.getElementById('editBirth').value = data.DateOfBirth ;
    document.getElementById('editReg').value = data.DateOfRegistration;
    
    modal.classList.remove('hidden');
}

// Закрытие модального окна
document.getElementById('cancelEdit')?.addEventListener('click', () => {
    document.getElementById('editModal').classList.add('hidden');
});

// Сохранение изменений
document.getElementById('saveChanges')?.addEventListener('click', async () => {
    try {
        const updates = {
            Surname: document.getElementById('editSurname').value,
            Name: document.getElementById('editName').value,
            DateOfBirth: document.getElementById('editBirth').value,
            DateOfRegistration: document.getElementById('editReg').value
        };

        await update(ref(db, `Client/${currentClientKey}`), updates);
        
        // Обновляем данные на странице без перезагрузки
        const clientBlock = document.querySelector(`tbody[data-key="${currentClientKey}"]`);
        if (clientBlock) {
            clientBlock.querySelector('.SurnameOne').textContent = updates.Surname;
            clientBlock.querySelector('.NameOne').textContent = updates.Name;
            clientBlock.querySelector('.DateofBirOne').textContent = updates.DateOfBirth;
            clientBlock.querySelector('.DateofRegOne').textContent = updates.DateOfRegistration;
        }
        
        document.getElementById('editModal').classList.add('hidden');
        alert('Данные успешно обновлены!');
    } catch(error) {
        console.error("Ошибка при обновлении данных:", error);
        alert('Произошла ошибка при обновлении данных');
    }
});

function saveFlight() {
            const from = document.getElementById('from').value;
            const to = document.getElementById('to').value;
            const time = document.getElementById('time').value;
            const price = document.getElementById('price').value;
            if (from && to && time && price) {

            }
        }

//

async function deleteClient(clientKey) {
    if (confirm('Вы уверены, что хотите удалить этого клиента?')) {
        try {
            const clientRef = ref(db, `Client/${clientKey}`);
            remove(clientRef);
            //await remove(ref(db, `Client/${clientKey}`));
            const clientBlock = document.querySelector(`tbody[data-key="${clientKey}"]`);
            if (clientBlock) {
                clientBlock.remove();
            }
            alert('Клиент успешно удален!');
        } catch(error) {
            console.error("Ошибка при удалении клиента:", error);
            alert('Произошла ошибка при удалении клиента');
        }
    }
}

// Загружаем клиентов при загрузке страницы
document.addEventListener('DOMContentLoaded', loadClients);
