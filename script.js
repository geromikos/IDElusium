document.addEventListener('DOMContentLoaded', function() {
    const reviewsList = document.getElementById('reviews-list');
    const reviewForm = document.getElementById('reviewForm');
    const downloadCountElement = document.getElementById('downloadCount');


    // Загружаем счётчик скачиваний
    loadDownloadCount();

    // Загружаем сохранённые отзывы из localStorage
    loadReviews();


    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const review = document.getElementById('review').value;

        // Создаём объект отзыва
        const newReview = {
            id: Date.now(),
            name: name,
            review: review,
            date: new Date().toLocaleDateString('ru-RU')
        };

        // Добавляем отзыв в список
        addReviewToDOM(newReview);

        // Сохраняем в localStorage
        saveReview(newReview);

        // Очищаем форму
        reviewForm.reset();
    });

    function addReviewToDOM(review) {
        const reviewElement = document.createElement('div');
        reviewElement.className = 'review-item';
        reviewElement.innerHTML = `
            <strong>${review.name}</strong> (${review.date})<br>
            <p>${review.review}</p>
        `;
        reviewsList.appendChild(reviewElement);
    }

    function saveReview(review) {
        let reviews = JSON.parse(localStorage.getItem('gameReviews')) || [];
        reviews.push(review);
        localStorage.setItem('gameReviews', JSON.stringify(reviews));
    }

    function loadReviews() {
        const reviews = JSON.parse(localStorage.getItem('gameReviews')) || [];
        reviews.forEach(review => addReviewToDOM(review));
    }

    // Функции для работы со счётчиком скачиваний
    function loadDownloadCount() {
        const savedCount = localStorage.getItem('downloadCount');
        if (savedCount) {
            updateDownloadCount(parseInt(savedCount, 10));
        } else {
            // Начальное значение, если счётчик ещё не создан
            updateDownloadCount(1247);
        }
    }

    function updateDownloadCount(newCount) {
        downloadCountElement.textContent = formatNumber(newCount);
        localStorage.setItem('downloadCount', newCount.toString());
    }

    function incrementDownloadCount() {
        const currentCount = parseInt(localStorage.getItem('downloadCount') || '1247', 10);
        const newCount = currentCount + 1;
        updateDownloadCount(newCount);
    }

    // Форматирование числа с пробелами для тысяч (1 247)
    function formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    }

    // Обработчик для кнопки «Играть»
    document.getElementById('playButton').addEventListener('click', function(e) {
        e.preventDefault();

        // Увеличиваем счётчик скачиваний
        incrementDownloadCount();

        // Меняем текст кнопки на время загрузки
        const button = this;
        button.textContent = 'Начинаем загрузку...';
        button.classList.add('loading');

        // Открываем ссылку на Google Диск в новой вкладке
        window.open('https://drive.google.com/file/d/16mWGtZSE2ahUoGrGYV2wmsjJwLFDTDP8/view?usp=sharing');

        // Через 2 секунды возвращаем исходный текст
        setTimeout(() => {
            button.textContent = 'Играть';
            button.classList.remove('loading');
        }, 2000);
    });
});
