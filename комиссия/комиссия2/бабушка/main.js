const grandmaModule = require('./grandma-module.js');

const rl = grandmaModule.initReadline();
const REQUIRED_POKA = 3;

console.log('ЧЕГО СКАЗАТЬ-ТО ХОТЕЛ, МИЛОК?!');

function talkLoop() {
    grandmaModule.askQuestion('> ', (input) => {
        const isPoka = grandmaModule.checkPoka(input);
        const isLoud = grandmaModule.isUpperCase(input);
        
        if (isPoka && isLoud) {
            grandmaModule.incrementPokaCount();
            
            const count = grandmaModule.getPokaCount();
            
            if (count >= REQUIRED_POKA) {
                console.log(grandmaModule.getGoodbyeMessage());
                grandmaModule.closeReadline();
                return;
            } else {
                console.log(grandmaModule.getLoudResponse());
                talkLoop();
            }
        } else {
            grandmaModule.resetPokaCount();
            
            if (isLoud) {
                console.log(grandmaModule.getLoudResponse());
            } else {
                console.log(grandmaModule.getQuietResponse());
            }
            
            talkLoop();
        }
    });
}

talkLoop();
