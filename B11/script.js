let min = 0;
let sec = 0;
let msec = 0;

let minDisplay = document.getElementById("min");
let secDisplay = document.getElementById("sec");
let msecDisplay = document.getElementById("msec");

let controlBtn = document.getElementById("control");
let resetBtn = document.getElementById("reset");

let timer = null;

function updateTime() {
    msec += 6;
    if (msec >= 1000) {
        msec = 0;
        sec += 1;
    }
    if (sec >= 60) {
        sec = 0;
        min += 1;
    }

    minDisplay.textContent = min < 10 ? "0" + min : min;
    secDisplay.textContent = sec < 10 ? "0" + sec : sec;
    if (msec < 10) {
        msecDisplay.textContent = "00" + msec;
    } else if (msec < 100) {
        msecDisplay.textContent = "0" + msec;
    } else {
        msecDisplay.textContent = msec;
    }
}

controlBtn.addEventListener("click", () => {
    if (controlBtn.textContent === "시작") {
        timer = setInterval(updateTime, 10);
        controlBtn.textContent = "중지";
    } else if (controlBtn.textContent === "중지") {
        clearInterval(timer);
        timer = null;
        controlBtn.textContent = "계속";
    } else if (controlBtn.textContent === "계속") {
        timer = setInterval(updateTime, 10);
        controlBtn.textContent = "중지";
    }
});

resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    min = 0;
    sec = 0;
    msec = 0;
    minDisplay.textContent = "00";
    secDisplay.textContent = "00";
    msecDisplay.textContent = "000";
    controlBtn.textContent = "시작";
});
