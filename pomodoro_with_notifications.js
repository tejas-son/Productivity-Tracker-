
// Pomodoro Timer with Sound Effects and Notifications

let timer;
let timeLeft = 1500; // default 25 minutes
let sessionType = 'work'; // 'work', 'shortBreak', 'longBreak'
let isRunning = false;

// Audio elements
const startSound = new Audio('start.mp3');
const endSound = new Audio('end.mp3');

// Request notification permission on page load
if (Notification.permission !== 'granted') {
    Notification.requestPermission();
}

// Update timer display
function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('timer').textContent =
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Start timer
function startTimer() {
    if (!isRunning) {
        isRunning = true;
        startSound.play();
        timer = setInterval(() => {
            timeLeft--;
            updateDisplay();
            if (timeLeft <= 0) {
                clearInterval(timer);
                isRunning = false;
                endSound.play();
                notifySessionEnd();
            }
        }, 1000);
    }
}

// Pause timer
function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}

// Reset timer
function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    setSession(sessionType);
}

// Set session type
function setSession(type) {
    sessionType = type;
    switch (type) {
        case 'work':
            timeLeft = 1500;
            break;
        case 'shortBreak':
            timeLeft = 300;
            break;
        case 'longBreak':
            timeLeft = 900;
            break;
    }
    updateDisplay();
}

// Notify user when session ends
function notifySessionEnd() {
    if (Notification.permission === 'granted') {
        new Notification('Pomodoro Timer', {
            body: `Your ${sessionType} session has ended.`,
            icon: 'icon.png'
        });
    }
}

// Initialize display
document.addEventListener('DOMContentLoaded', () => {
    updateDisplay();
});
