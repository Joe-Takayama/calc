let runningTotal = 0;
let buffer = "0";
let previousOperator = null;

const screen = document.querySelector('.screen');

// 音の種類
const soundSelect = document.getElementById('sound-select'); // 数字・記号・＝ など
const soundCancel = document.getElementById('sound-cancel'); // C と ←

function playSelect() {
    if (!soundSelect) return;
    soundSelect.currentTime = 0;
    soundSelect.play();
}

function playCancel() {
    if (!soundCancel) return;
    soundCancel.currentTime = 0;
    soundCancel.play();
}

function buttonClick(value) {
    if (value === "C" || value === "←") {
        playCancel();
    } else {
        playSelect();
    }

    if (isNaN(value)) {
        handleSymbol(value);
    } else {
        handleNumber(value);
    }

    screen.innerText = buffer;
}

function handleSymbol(symbol) {
    switch (symbol) {
        case 'C':
            buffer = "0";
            runningTotal = 0;
            previousOperator = null;
            break;
        case '=':
            if (previousOperator == null) return;
            flushOperation(parseFloat(buffer));
            previousOperator = null;
            buffer = String(runningTotal);
            runningTotal = 0;
            break;
        case '←':
            if (buffer.length === 1) {
                buffer = '0';
            } else {
                buffer = buffer.substring(0, buffer.length - 1);
            }
            break;
        case '+':
        case '-':
        case '×':
        case '÷':
            handleMath(symbol);
            break;
    }
}

function handleMath(symbol) {
    const floatBuffer = parseFloat(buffer);

    if (runningTotal === 0 && previousOperator == null) {
        runningTotal = floatBuffer;
    } else {
        flushOperation(floatBuffer);
    }

    previousOperator = symbol;
    buffer = '0';
}

function flushOperation(number) {
    if (previousOperator == null) return;

    switch (previousOperator) {
        case '+':
            runningTotal += number;
            break;
        case '-':
            runningTotal -= number;
            break;
        case '×':
            runningTotal *= number;
            break;
        case '÷':
            runningTotal = number === 0 ? NaN : runningTotal / number;
            break;
    }
}

function handleNumber(numberString) {
    if (buffer === '0') {
        buffer = numberString;
    } else {
        buffer += numberString;
    }
}

function init() {
    document.querySelector('.calc-buttons').addEventListener('click', function(event) {
        const text = event.target.innerText;
        if (!text) return;
        buttonClick(text);
    });
}

init();
