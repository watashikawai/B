const colorPicker = document.getElementById('colorPick');
const button = document.querySelector('button');

button.addEventListener('click', () => {
    document.body.style.backgroundColor = colorPicker.value;
});