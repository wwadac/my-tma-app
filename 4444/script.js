// Ждем, когда Telegram загрузится
let tg = window.Telegram.WebApp;

// Сообщаем Telegram, что приложение готово
tg.ready();

// Функция для добавления символов на дисплей
function appendToDisplay(value) {
    const display = document.getElementById('display');
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
    // Даем тактильный отклик (вибрация), если поддерживается
    tg.HapticFeedback.impactOccurred('light');
}

// Функция очистки дисплея
function clearDisplay() {
    document.getElementById('display').value = '0';
    tg.HapticFeedback.impactOccurred('light');
}

// Функция удаления последнего символа
function backspace() {
    const display = document.getElementById('display');
    display.value = display.value.slice(0, -1);
    if (display.value === '') {
        display.value = '0';
    }
    tg.HapticFeedback.impactOccurred('light');
}

// Функция вычисления результата
function calculate() {
    try {
        const display = document.getElementById('display');
        // Заменяем × на * и ÷ на / для корректного вычисления
        let expression = display.value.replace(/×/g, '*').replace(/÷/g, '/');
        
        // Проверяем, что выражение не пустое и не содержит недопустимых символов
        if (expression && /^[0-9+\-*/().\s]+$/.test(expression)) {
            // Используем Function вместо eval для безопасности
            const result = new Function('return ' + expression)();
            display.value = Number.isFinite(result) ? result : 'Ошибка';
            
            // Вибрация при успешном вычислении
            tg.HapticFeedback.notificationOccurred('success');
            
            // Отправляем результат в Telegram (если нужно)
            // Например, можно отправить результат боту:
            // tg.sendData(display.value);
        } else {
            display.value = 'Ошибка';
            tg.HapticFeedback.notificationOccurred('error');
        }
    } catch (error) {
        document.getElementById('display').value = 'Ошибка';
        tg.HapticFeedback.notificationOccurred('error');
    }
}

// Расширяем главную кнопку Telegram (опционально)
tg.MainButton.setText('Отправить результат');
tg.MainButton.onClick(function() {
    const result = document.getElementById('display').value;
    if (result !== '0' && result !== 'Ошибка') {
        tg.sendData(result); // Отправляет результат боту
        tg.close();
    }
});

// Показываем главную кнопку
tg.MainButton.show();

// Обработка сворачивания/разворачивания приложения
tg.onEvent('viewportChanged', function() {
    console.log('Viewport changed');
});

console.log('Калькулятор запущен!');