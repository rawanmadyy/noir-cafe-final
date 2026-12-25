// 1. Mobile navigation
const menuToggle = document.getElementById('menu-toggle');
const navigation = document.getElementById('navigation');
menuToggle.addEventListener('click', function () {
    const open = navigation.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open);
});

// 2. Change the color theme and remember the choice
const themeToggle = document.getElementById('theme-toggle');
function setTheme(theme) {
    const light = theme === 'light';
    document.body.classList.toggle('light', light);
    themeToggle.textContent = light ? '☀' : '☾';
    themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
}
try {
    setTheme(localStorage.getItem('noir-theme') || 'dark');
} catch (error) {
    setTheme('dark');
}
themeToggle.addEventListener('click', function () {
    const theme = document.body.classList.contains('light') ? 'dark' : 'light';
    setTheme(theme);
    try {
        localStorage.setItem('noir-theme', theme);
    } catch (error) {}
});

// 3. Filter the menu by category
const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('.menu-item');
filters.forEach(function (button) {
    button.addEventListener('click', function () {
        filters.forEach(function (filter) {
            filter.classList.remove('selected');
            filter.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('selected');
        button.setAttribute('aria-pressed', 'true');
        items.forEach(function (item) {
            item.hidden = button.dataset.filter !== 'all' &&
                item.dataset.category !== button.dataset.filter;
        });
    });
});

// 4. Enlarge gallery photos
const dialog = document.getElementById('image-dialog');
if (dialog) {
    const largeImage = document.getElementById('large-image');
    const caption = document.getElementById('image-caption');
    document.querySelectorAll('.gallery-card').forEach(function (card) {
        card.addEventListener('click', function () {
            largeImage.src = card.dataset.image;
            largeImage.alt = card.querySelector('img').alt;
            caption.textContent = card.dataset.caption;
            dialog.showModal();
        });
    });
    document.getElementById('close-image').addEventListener('click', function () {
        dialog.close();
    });
    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) dialog.close();
    });
}

// 5. Validate the reservation form without sending or storing it
const form = document.getElementById('reservation-form');
if (form) {
    const dateInput = document.getElementById('date');
    const now = new Date();
    const today = now.getFullYear() + '-' +
        String(now.getMonth() + 1).padStart(2, '0') + '-' +
        String(now.getDate()).padStart(2, '0');
    dateInput.min = today;

    function showError(id, message) {
        document.getElementById(id + '-error').textContent = message;
        document.getElementById(id).setAttribute('aria-invalid', message !== '');
    }
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const date = dateInput.value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const nameError = name === '' ? 'Please enter a name.' : '';
        const emailError = !emailPattern.test(email) ? 'Please enter a valid email address.' : '';
        const dateError = !date || date < today ? 'Choose today or a future date.' : '';
        const timeError = !time ? 'Please choose a time.' : '';
        const guestsError = !guests ? 'Please choose the number of guests.' : '';

        showError('name', nameError);
        showError('email', emailError);
        showError('date', dateError);
        showError('time', timeError);
        showError('guests', guestsError);

        const success = document.getElementById('success');
        if (!nameError && !emailError && !dateError && !timeError && !guestsError) {
            success.textContent = 'Success! Your demo reservation is valid. No real booking has been made.';
            form.reset();
        } else {
            success.textContent = '';
        }
    });
}
