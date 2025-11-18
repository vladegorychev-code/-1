const gameModule = require('./game-module.js');

const rl = gameModule.initReadline();

gameModule.loadWords('words.txt');
gameModule.selectRandomWord();
gameModule.initGame();

console.log('\n=== ИГРА "ВИСЕЛИЦА НА ПОЛЕ ЧУДЕС" ===\n');
console.log('Подсказка: ' + gameModule.getHint());
console.log('\n' + gameModule.loadHangmanStage(0));

function gameLoop() {
    console.log('\n' + gameModule.getWordState());
    
    if (gameModule.checkWin()) {
        console.log('\n🎉 ПОЗДРАВЛЯЕМ! ВЫ УГАДАЛИ СЛОВО: ' + gameModule.getCurrentWord());
        gameModule.closeReadline();
        return;
    }
    
    if (gameModule.checkLoss()) {
        console.log('\n💀 ВЫ ПРОИГРАЛИ! СЛОВО БЫЛО: ' + gameModule.getCurrentWord());
        gameModule.closeReadline();
        return;
    }
    
    gameModule.askQuestion('\nВведите букву: ', (input) => {
        const result = gameModule.checkLetter(input);
        console.log(result.message);
        
        // ИСПРАВЛЕНО: Всегда показываем текущую стадию виселицы
        const wrongCount = gameModule.getWrongAttempts();
        const stage = wrongCount > 6 ? 6 : wrongCount;
        console.log('\n' + gameModule.loadHangmanStage(stage));
        
        gameLoop();
    });
}

gameLoop();
