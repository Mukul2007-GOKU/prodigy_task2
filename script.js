let timer;
let isRunning = false;
let seconds = 0;
let minutes = 0;
let hours = 0;

const display = document.getElementById('display');
const startStopBtn = document.getElementById('startStopBtn');
const resetBtn = document.getElementById('resetBtn');
const timestampBtn = document.getElementById('timestampBtn');
const timestampsList = document.getElementById('timestamps');

function formatTime(unit) {
    return unit < 10 ? '0' + unit : unit;
}

function updateDisplay() {
    seconds++;
    if (seconds === 60) {
        seconds = 0;
        minutes++;
        if (minutes === 60) {
            minutes = 0;
            hours++;
        }
    }
    display.textContent = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
}

function startStop() {
    if (isRunning) {
        clearInterval(timer);
        startStopBtn.textContent = 'Start';
        startStopBtn.classList.remove('running');
    } else {
        updateDisplay();
        timer = setInterval(updateDisplay, 1000);
        startStopBtn.textContent = 'Stop';
        startStopBtn.classList.add('running');
    }
    isRunning = !isRunning;
}

function recordTimestamp() {
    if (isRunning) {
        const timestampTime = display.textContent;
        const listItem = document.createElement('li');
        listItem.textContent = `Timestamp ${timestampsList.children.length + 1}: ${timestampTime}`;
        timestampsList.appendChild(listItem);
    }
}

function reset() {
    clearInterval(timer);
    isRunning = false;
    seconds = 0;
    minutes = 0;
    hours = 0;
    display.textContent = '00:00:00';
    startStopBtn.textContent = 'Start';
    startStopBtn.classList.remove('running');
    timestampsList.innerHTML = ''; // Clear timestamps list
}

startStopBtn.addEventListener('click', startStop);
resetBtn.addEventListener('click', reset);
timestampBtn.addEventListener('click', recordTimestamp);

// Initialize display content
display.textContent = `${formatTime(hours)}:${formatTime(minutes)}:${formatTime(seconds)}`;
