// Поиск элементов
const button = document.querySelector('[data-modal-button');
const modal = document.querySelector('[data-modal]');
const buttonClose = document.querySelector('[data-modal-close');
// console.log(button);

// Клик по кнопке корзины и открываем окно
button.addEventListener('click', function () {
    // console.log("click!!");
    modal.classList.remove('hidden');
});

// Клик по кнопке закрытия в окне и закрывается окно
buttonClose.addEventListener('click', function () {
    // console.log('Click on close btn!!!');
    modal.classList.add('hidden');
});

// Клик по свободному пространству окна и закрывается окно
modal.addEventListener('click', function () {
    // console.log('click on meee!!!');
    modal.classList.add('hidden');
});

// Решение проблемы с закрытием окна при нажатии на его текст или пустое пространство внутри окна
modal.querySelector('.modal-window').addEventListener('click', function (event) {
    // console.log(event);
    event.stopPropagation();
});
