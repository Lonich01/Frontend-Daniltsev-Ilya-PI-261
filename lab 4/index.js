// Получаем элементы страницы
const usersListElement = document.getElementById('users-list');
const factElement = document.getElementById('fact');
const reloadUsersButton = document.getElementById('reload-users');
const newFactButton = document.getElementById('new-fact');

// Загружаем список пользователей из JSONPlaceholder
const fetchUsers = async () => {
    usersListElement.textContent = 'Загрузка пользователей...';

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        // Проверяем, успешно ли выполнен HTTP-запрос
        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const users = await response.json();
        renderUsers(users);
    } catch (error) {
        console.error('Не удалось загрузить пользователей:', error);
        usersListElement.textContent =
            'Не удалось загрузить список пользователей. Проверьте подключение к интернету и попробуйте ещё раз.';
        usersListElement.classList.add('status', 'error');
    }
};

// Выводим полученных пользователей на страницу
const renderUsers = (users) => {
    usersListElement.replaceChildren();
    usersListElement.classList.remove('status', 'error');

    users.forEach((user) => {
        const card = document.createElement('article');
        card.className = 'user-card';

        const name = document.createElement('h3');
        name.textContent = user.name;

        const email = document.createElement('p');
        email.textContent = `Email: ${user.email}`;

        const phone = document.createElement('p');
        const phoneLink = document.createElement('a');
        phoneLink.href = `tel:${user.phone.replace(/[^\d+]/g, '')}`;
        phoneLink.textContent = user.phone;
        phone.append('Телефон: ', phoneLink);

        const companyTitle = document.createElement('p');
        companyTitle.textContent = `Компания: ${user.company.name}`;

        card.append(name, email, phone, companyTitle);
        usersListElement.append(card);
    });
};

// Загружаем случайный факт о кошках из CatFact Ninja
const fetchCatFact = async () => {
    factElement.textContent = 'Загрузка интересного факта...';

    try {
        const response = await fetch('https://catfact.ninja/fact');

        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const data = await response.json();
        factElement.textContent = data.fact;
    } catch (error) {
        console.error('Не удалось загрузить факт:', error);
        factElement.textContent =
            'Не удалось получить факт. Проверьте подключение к интернету и попробуйте ещё раз.';
    }
};

// Обработчики нажатий на кнопки
reloadUsersButton.addEventListener('click', fetchUsers);
newFactButton.addEventListener('click', fetchCatFact);

// Первоначальная загрузка данных при открытии страницы
fetchUsers();
fetchCatFact();
