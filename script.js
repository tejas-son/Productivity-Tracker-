
let timer;
let timeLeft;
let sessionType = 'work'; // 'work', 'shortBreak', 'longBreak'

const durations = {
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
};

function startTimer() {
    clearInterval(timer);
    timeLeft = durations[sessionType];
    updateDisplay();
    timer = setInterval(() => {
        timeLeft--;
        updateDisplay();
        if (timeLeft <= 0) {
            clearInterval(timer);
            alert(sessionType === 'work' ? 'Time for a break!' : 'Break over! Back to work!');
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
}

function resetTimer() {
    clearInterval(timer);
    timeLeft = durations[sessionType];
    updateDisplay();
}

function switchSession(type) {
    sessionType = type;
    resetTimer();
}

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('timer').textContent =
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

document.getElementById('startBtn').onclick = startTimer;
document.getElementById('pauseBtn').onclick = pauseTimer;
document.getElementById('resetBtn').onclick = resetTimer;
document.getElementById('workBtn').onclick = () => switchSession('work');
document.getElementById('shortBreakBtn').onclick = () => switchSession('shortBreak');
document.getElementById('longBreakBtn').onclick = () => switchSession('longBreak');

resetTimer();
