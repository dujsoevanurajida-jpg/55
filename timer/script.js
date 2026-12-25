
let mode = "pomodoro";
let phase = "work";
let remaining = 25 * 60;
let freeTime = 0;
let timer = null;
let endTime = 0;
let freeStart = 0;
let running = false;
let cycles = 0;
const display = document.getElementById("display");
const phaseText = document.getElementById("phase");
const cyclesText = document.getElementById("cycles");
const workInput = document.getElementById("workTime");
const shortInput = document.getElementById("shortTime");
const longInput = document.getElementById("longTime");
const settings = document.getElementById("settings");
const skipButton = document.getElementById("skipButton");
const startButton = document.getElementById("startButton");
const pauseButton = document.getElementById("pauseButton");
const resetButton = document.getElementById("resetButton");
function getDuration() {
    if (phase === "work") {
        return Number(workInput.value) * 60;
    } else if (phase === "short") {
        return Number(shortInput.value) * 60;
    } else {
        return Number(longInput.value) * 60;
    }
}
function formatTime(seconds) {
    let minutes = Math.floor(seconds / 60);
    let secs = seconds % 60;
    return String(minutes).padStart(2, "0") + ":" +
           String(secs).padStart(2, "0");
}
function updateDisplay() {
    if (mode === "free") {
        display.textContent = formatTime(freeTime);
        phaseText.textContent = "Свободный таймер";
    } else {
        display.textContent = formatTime(remaining);
        if (phase === "work") {
            phaseText.textContent = "Работа";
        } else if (phase === "short") {
            phaseText.textContent = "Короткий перерыв";
        } else {
            phaseText.textContent = "Длинный перерыв";
        }
        cyclesText.textContent = "Завершено циклов: " + cycles;
    }
}
function startTimer() {
    if (running) {
        return;
    }
    running = true;

    if (mode === "free") {
        freeStart = Date.now() - freeTime * 1000;
    } else {
        endTime = Date.now() + remaining * 1000;
    }
    timer = setInterval(tick, 1000);
}
function tick() {
    if (mode === "free") {
        freeTime = Math.floor((Date.now() - freeStart) / 1000);
    } else {
        remaining = Math.ceil((endTime - Date.now()) / 1000);
        if (remaining <= 0) {
            remaining = 0;
            stopTimer();
            nextPhase(true);
            return;
        }
    }
    updateDisplay();
}
function stopTimer() {
    clearInterval(timer);
    timer = null;
    running = false;
}
function nextPhase(completed) {
    if (mode !== "pomodoro") {
        return;
    }
    if (phase === "work") {
        if (completed) {
            cycles++;
        }
        if (cycles > 0 && cycles % 4 === 0) {
            phase = "long";
        } else {
            phase = "short";
        }
    } else {
        phase = "work";
    }
    remaining = getDuration();
    updateDisplay();
}
function pauseTimer() {
    if (!running) {
        return;
    }
    if (mode === "free") {
        freeTime = Math.floor((Date.now() - freeStart) / 1000);
    } else {
        remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    }
    stopTimer();
    updateDisplay();
}
function resetTimer() {
    stopTimer();

    if (mode === "free") {
        freeTime = 0;
    } else {
        phase = "work";
        cycles = 0;
        remaining = getDuration();
    }
    updateDisplay();
}
function skipPhase() {
    if (mode !== "pomodoro") {
        return;
    }
    stopTimer();
    nextPhase(false);
}
function setPomodoro() {
    stopTimer();
    mode = "pomodoro";
    phase = "work";
    cycles = 0;
    remaining = getDuration();
    settings.style.display = "flex";
    skipButton.style.display = "inline-block";
    cyclesText.style.display = "block";
    updateDisplay();
}
function setFree() {
    stopTimer();
    mode = "free";
    freeTime = 0;
    settings.style.display = "none";
    skipButton.style.display = "none";
    cyclesText.style.display = "none";
    updateDisplay();
}
function checkSettings() {
    workInput.value = Math.max(1, Math.min(60, Number(workInput.value) || 1));
    shortInput.value = Math.max(1, Math.min(30, Number(shortInput.value) || 1));
    longInput.value = Math.max(1, Math.min(30, Number(longInput.value) || 1));
    if (!running && mode === "pomodoro") {
        remaining = getDuration();
        updateDisplay();
    }
}
startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);
skipButton.addEventListener("click", skipPhase);
document.getElementById("pomodoroBtn").addEventListener("click", setPomodoro);
document.getElementById("freeBtn").addEventListener("click", setFree);
workInput.addEventListener("change", checkSettings);
shortInput.addEventListener("change", checkSettings);
longInput.addEventListener("change", checkSettings);
updateDisplay();
