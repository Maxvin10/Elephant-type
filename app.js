
const words = ['hello', 'world', 'typing', 'test', 'speed', 'practice', 'keyboard', 'english', 'learn', 'faster'];

let wordindex = 0;  
let typedWords = [];       
let startTime = null;      
let errorcnt = 0;        

const inputField = document.getElementById('inputField');
const wordsDisplay = document.getElementById('wordsDisplay');
const wordCountDisplay = document.getElementById('wordCount');
const wpmDisplay = document.getElementById('wpm');
const errorsDisplay = document.getElementById('errors');
const resetBtn = document.getElementById('resetBtn');

function updateDisplay() {
    const wordElements = wordsDisplay.querySelectorAll('.word');
    
    wordElements.forEach((word, index) => {
        word.classList.remove('current', 'correct', 'wrong');
        
        if (index < wordindex) {
            if (typedWords[index] === words[index]) {
                word.classList.add('correct');
            } else {
                word.classList.add('wrong');
            }
        } else if (index === wordindex) {
            word.classList.add('current');
        }
    });
}

inputField.addEventListener('input', (e) => {
    if (startTime === null) {
        startTime = Date.now();
    }
    const typed = e.target.value;
    
    if (typed.includes(' ')) {
        const word = typed.trim();
        
        if (word) {
            typedWords.push(word);
            if (word !== words[wordindex]) {
                errorcnt++;
            }
            wordindex++;
            inputField.value = '';
            
            if (wordindex >= words.length) {
                endTest();
                return;
            }
        }
        
        updateDisplay();
    }
});

function endTest() {
    const endTime = Date.now();
    const timeSeconds = (endTime - startTime) / 1000;
    const timeMinutes = timeSeconds / 60;
    
    // WPM uchun
    const wpm = Math.round((wordindex / timeMinutes));
    
    inputField.disabled = true;
    if(errorcnt >= 10){
        alert("Juda ko'p xatolar mavjud! Iltimos, qayta urinib ko'ring.");
        wpm = 0;
    }
    
    wordCountDisplay.textContent = `${wordindex}/${words.length}`;
    wpmDisplay.textContent = wpm;
    errorsDisplay.textContent = errorcnt;
    if(wpmDisplay.textContent > 50){
        alert("Tabriklaymiz! Siz record o'rnatdingiz!");
    }
}

// restart
resetBtn.addEventListener('click', () => {
    wordindex = 0;
    typedWords = [];
    startTime = null;
    errorcnt = 0;
    
    inputField.value = '';
    inputField.disabled = false;
    inputField.focus();
    
    wordCountDisplay.textContent = '0/10';
    wpmDisplay.textContent = '0';
    errorsDisplay.textContent = '0';
    
    updateDisplay();
});

updateDisplay();
inputField.focus();
