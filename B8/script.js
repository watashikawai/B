const clearBtn = document.getElementById('clear');
const failBtn = document.getElementById('fail');
const container = document.getElementById('message-container');

function createMessage(text, type) {
    const msg = document.createElement('div');
    msg.className = `message ${type}`;
    msg.textContent = text;

    msg.addEventListener('click', () => {
        fadeOutAndRemove(msg);
    });

    container.appendChild(msg);

    setTimeout(() => {
        fadeOutAndRemove(msg);
    }, 5000);
}

function fadeOutAndRemove(element) {
    element.style.opacity = '0';
    element.style.transform = 'translateX(20px)';
    setTimeout(() => {
        if (element.parentNode) {
            element.parentNode.removeChild(element);
        }
    }, 500);
}

clearBtn.addEventListener('click', () => {
    createMessage('성공하였습니다', 'success');
});

failBtn.addEventListener('click', () => {
    createMessage('실패하였습니다', 'fail');
});
