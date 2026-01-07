const projects = [
    {
        city: "Rostov-on-Don\nLCD Admiral",
        area: "81 m2",
        time: "3.5 months",
        cost: "Upon request",
        img: "img/slide_images/admiral.jpg"
    },
    {
        city: "Sochi\nThieves",
        area: "105 m2",
        time: "4 months",
        cost: "Upon request",
        img: "img/slide_images/thieves.jpg"
    },
    {
        city: "Rostov-on-Don\nPatriotic",
        area: "93 m2",
        time: "3 months",
        cost: "Upon request",
        img: "img/slide_images/patriotic.jpg"
    }
];

const cityEl = document.getElementById('info-city');
const areaEl = document.getElementById('info-area');
const timeEl = document.getElementById('info-time');
const costEl = document.getElementById('info-cost');
const imageEl = document.getElementById('slider-img');
const navItems = document.querySelectorAll('.nav-item');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let currentIndex = 0;

// Функция для вставки неразрывных пробелов (чтобы "81 m2" не билось)
const formatNoBreak = (text) => text.replace(/\s/g, '\u00A0');

const updateSlider = (index) => {
    const project = projects[index];
    
    // Обновляем текст
    cityEl.innerHTML = project.city.replace('\n', '<br>');
    areaEl.innerHTML = formatNoBreak(project.area);
    timeEl.innerHTML = formatNoBreak(project.time);
    costEl.innerHTML = formatNoBreak(project.cost);
    
    
    imageEl.src = project.img;

    
    navItems.forEach(item => item.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    navItems[index].classList.add('active');
    dots[index].classList.add('active');
    
    currentIndex = index;
};


nextBtn.addEventListener('click', () => {
    let index = (currentIndex + 1) % projects.length;
    updateSlider(index);
});

prevBtn.addEventListener('click', () => {
    let index = (currentIndex - 1 + projects.length) % projects.length;
    updateSlider(index);
});

navItems.forEach(item => {
    item.addEventListener('click', () => updateSlider(parseInt(item.dataset.index)));
});

dots.forEach(dot => {
    dot.addEventListener('click', () => updateSlider(parseInt(dot.dataset.index)));
});