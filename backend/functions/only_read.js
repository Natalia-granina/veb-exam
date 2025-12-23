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
    `;

    list.appendChild(row);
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


