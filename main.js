// Данные для галереи проектов
const projectData = [
    {
        city: "Rostov-on-Don<br>LCD Admiral",
        area: "81 m²",
        time: "3.5 months",
        cost: "Upon request",
        image: "img/photo/slide1.jpg"
    },
    {
        city: "Sochi<br>Thieves",
        area: "105 m²",
        time: "4 months",
        cost: "Upon request",
        image: "img/photo/slide2.jpg"
    },
    {
        city: "Rostov-on-Don<br>Patriotic",
        area: "93 m²",
        time: "3 months",
        cost: "Upon request",
        image: "img/photo/slide3.jpg"
    }
];

let activeSlidePosition = 0;

// Получение ссылок на элементы интерфейса
const cityField = document.getElementById("city");
const areaField = document.getElementById("area");
const timeField = document.getElementById("time");
const costField = document.getElementById("cost");
const imageField = document.getElementById("photo");
const dotElements = document.querySelectorAll(".slider-dots_item");
const tabElements = document.querySelectorAll(".pr__tab");

// Функция для отображения выбранного слайда
function displayProjectSlide(position) {
    // Циклическая обработка границ
    if (position >= projectData.length) {
        position = 0;
    }
    if (position < 0) {
        position = projectData.length - 1;
    }
    activeSlidePosition = position;

    // Заполнение полей информацией о проекте
    const currentProject = projectData[activeSlidePosition];
    cityField.innerHTML = currentProject.city;
    areaField.innerHTML = currentProject.area;
    timeField.textContent = currentProject.time;
    costField.textContent = currentProject.cost;
    imageField.src = currentProject.image;

    // Установка активного состояния для точек и вкладок
    dotElements.forEach((element, position) => {
        element.classList.toggle("active", position === activeSlidePosition);
    });
    tabElements.forEach((element, position) => {
        element.classList.toggle("active-title", position === activeSlidePosition);
    });
}

// Настройка обработчиков кликов
const leftArrow = document.querySelector(".slider-arrow-left");
const rightArrow = document.querySelector(".slider-arrow-right");

leftArrow.addEventListener("click", function() {
    displayProjectSlide(activeSlidePosition - 1);
});

rightArrow.addEventListener("click", function() {
    displayProjectSlide(activeSlidePosition + 1);
});

dotElements.forEach(function(dotElement) {
    dotElement.addEventListener("click", function() {
        const targetPosition = parseInt(dotElement.dataset.index);
        displayProjectSlide(targetPosition);
    });
});

tabElements.forEach(function(tabElement) {
    tabElement.addEventListener("click", function() {
        const targetPosition = parseInt(tabElement.dataset.index);
        displayProjectSlide(targetPosition);
    });
});

// Инициализация первого слайда
displayProjectSlide(0);
