let textInput = document.getElementById('text-input');
let alphabetKeys = document.querySelectorAll('.key:not(.delete-key)');
let deleteKey = document.querySelector('.delete-key');

alphabetKeys.forEach(key => {
    key.addEventListener('click', () => {
        textInput.value += key.textContent;
        textInput.focus();
    });
});

deleteKey.addEventListener('click', () => {
    textInput.value = textInput.value.slice(0, -1);
    textInput.focus();
});