const fs = require('fs');
const readline = require('readline');

// Глобальные переменные
let WORDS_DATA = [];
let CURRENT_WORD = '';
let CURRENT_HINT = '';
let GUESSED_LETTERS = [];
let WRONG_ATTEMPTS = 0;
let MAX_ATTEMPTS = 6;
let RL_INTERFACE = null;

// Инициализация интерфейса readline
function initReadline() {
    RL_INTERFACE = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    return RL_INTERFACE;
}

// Закрытие интерфейса
function closeReadline() {
    if (RL_INTERFACE) {
        RL_INTERFACE.close();
    }
}

// Загрузка слов из файла
function loadWords(filename) {
    const data = fs.readFileSync(filename, 'utf-8');
    const lines = data.split('\n');
    
    WORDS_DATA = [];
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line) {
            const parts = line.split('|');
            if (parts.length === 2) {
                WORDS_DATA.push({
                    word: parts[0].trim().toUpperCase(),
                    hint: parts[1].trim()
                });
            }
        }
    }
}

// Выбор случайного слова
function selectRandomWord() {
    const index = Math.floor(Math.random() * WORDS_DATA.length);
    CURRENT_WORD = WORDS_DATA[index].word;
    CURRENT_HINT = WORDS_DATA[index].hint;
}

// Инициализация игры
function initGame() {
    GUESSED_LETTERS = [];
    WRONG_ATTEMPTS = 0;
}

// Получить текущее состояние слова
function getWordState() {
    let result = '';
    for (let i = 0; i < CURRENT_WORD.length; i++) {
        const char = CURRENT_WORD[i];
        if (char === ' ') {
            result += '  ';
        } else {
            let found = false;
            for (let j = 0; j < GUESSED_LETTERS.length; j++) {
                if (GUESSED_LETTERS[j] === char) {
                    found = true;
                    break;
                }
            }
            result += found ? char + ' ' : '_ ';
        }
    }
    return result;
}

// Проверить букву
function checkLetter(letter) {
    const upperLetter = letter.toUpperCase();
    
    // Проверка, была ли буква уже названа
    for (let i = 0; i < GUESSED_LETTERS.length; i++) {
        if (GUESSED_LETTERS[i] === upperLetter) {
            return { status: 'already', message: 'Эта буква уже была названа!' };
        }
    }
    
    GUESSED_LETTERS.push(upperLetter);
    
    // Проверка наличия буквы в слове
    let found = false;
    for (let i = 0; i < CURRENT_WORD.length; i++) {
        if (CURRENT_WORD[i] === upperLetter) {
            found = true;
            break;
        }
    }
    
    if (!found) {
        WRONG_ATTEMPTS++;
        return { status: 'wrong', message: 'Неверно!' };
    }
    
    return { status: 'correct', message: 'Правильно!' };
}

// Загрузить стадию виселицы
function loadHangmanStage(stage) {
    const filename = `stage${stage}.txt`;
    try {
        return fs.readFileSync(filename, 'utf-8');
    } catch (err) {
        return 'Ошибка загрузки файла виселицы';
    }
}

// Проверить победу
function checkWin() {
    for (let i = 0; i < CURRENT_WORD.length; i++) {
        const char = CURRENT_WORD[i];
        if (char !== ' ') {
            let found = false;
            for (let j = 0; j < GUESSED_LETTERS.length; j++) {
                if (GUESSED_LETTERS[j] === char) {
                    found = true;
                    break;
                }
            }
            if (!found) return false;
        }
    }
    return true;
}

// Проверить проигрыш
function checkLoss() {
    return WRONG_ATTEMPTS >= MAX_ATTEMPTS;
}

// Получить подсказку
function getHint() {
    return CURRENT_HINT;
}

// Получить текущее слово
function getCurrentWord() {
    return CURRENT_WORD;
}

// НОВАЯ ФУНКЦИЯ: Получить количество ошибок
function getWrongAttempts() {
    return WRONG_ATTEMPTS;
}

// Задать вопрос пользователю
function askQuestion(question, callback) {
    RL_INTERFACE.question(question, callback);
}

module.exports = {
    initReadline,
    closeReadline,
    loadWords,
    selectRandomWord,
    initGame,
    getWordState,
    checkLetter,
    loadHangmanStage,
    checkWin,
    checkLoss,
    getHint,
    getCurrentWord,
    getWrongAttempts,  // ДОБАВЛЕНО!
    askQuestion
};
