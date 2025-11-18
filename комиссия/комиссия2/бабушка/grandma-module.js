const readline = require('readline');

// Глобальные переменные
let RL_INTERFACE = null;
let POKA_COUNT = 0;
let MIN_YEAR = 1930;
let MAX_YEAR = 1950;

// Инициализация readline
function initReadline() {
    RL_INTERFACE = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    return RL_INTERFACE;
}

// Закрытие readline
function closeReadline() {
    if (RL_INTERFACE) {
        RL_INTERFACE.close();
    }
}

// Проверка, является ли текст заглавным
function isUpperCase(text) {
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char >= 'А' && char <= 'Я') {
            return true;
        }
        if (char >= 'A' && char <= 'Z') {
            return true;
        }
        if (char >= 'а' && char <= 'я') {
            return false;
        }
        if (char >= 'a' && char <= 'z') {
            return false;
        }
    }
    return text === text.toUpperCase();
}

// Генерация случайного года
function getRandomYear() {
    return MIN_YEAR + Math.floor(Math.random() * (MAX_YEAR - MIN_YEAR + 1));
}

// Ответ бабушки на тихий голос
function getQuietResponse() {
    return 'Ась?! ГОВОРИ ГРОМЧЕ, ВНУЧЕК!';
}

// Ответ бабушки на крик
function getLoudResponse() {
    const year = getRandomYear();
    return `НЕТ, НИ РАЗУ С ${year} ГОДА!`;
}

// Прощание
function getGoodbyeMessage() {
    return 'ДО СВИДАНИЯ, МИЛЫЙ!';
}

// Проверка на "ПОКА!"
function checkPoka(text) {
    const trimmed = text.trim();
    return trimmed === 'ПОКА!' || trimmed === 'ПОКА';
}

// Увеличить счетчик "ПОКА"
function incrementPokaCount() {
    POKA_COUNT++;
}

// Сбросить счетчик "ПОКА"
function resetPokaCount() {
    POKA_COUNT = 0;
}

// Получить счетчик "ПОКА"
function getPokaCount() {
    return POKA_COUNT;
}

// Задать вопрос
function askQuestion(question, callback) {
    RL_INTERFACE.question(question, callback);
}

module.exports = {
    initReadline,
    closeReadline,
    isUpperCase,
    getQuietResponse,
    getLoudResponse,
    getGoodbyeMessage,
    checkPoka,
    incrementPokaCount,
    resetPokaCount,
    getPokaCount,
    askQuestion
};
