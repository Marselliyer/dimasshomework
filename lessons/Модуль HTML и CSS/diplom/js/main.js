// Активация бургер меню
$(function () {
    const $burger = $('.menu_burger');
    const $menu = $('.header_menu');

    $burger.on('click', function (e) {
        e.stopPropagation();
        $burger.add($menu).toggleClass('active');
        const isOpen = $menu.hasClass('active');
        $burger.attr('aria-expanded', isOpen);
    });

    $menu.on('click', '.menu_list-item a', function () {
        $burger.add($menu).removeClass('active');
        $burger.attr('aria-expanded', 'false');
    });

    $(document).on('click', function (e) {
        if (!$menu.hasClass('active')) return;

        const $target = $(e.target);
        if ($target.closest('.header_menu').length) return;
        if ($target.closest('.menu_burger').length) return;

        $burger.add($menu).removeClass('active');
        $burger.attr('aria-expanded', 'false');
    });
});


// Появление тени при скролле у header
const headerInner = document.querySelector('.header');
window.addEventListener('scroll', () => {
    headerInner.classList.toggle('is-scrolled', window.scrollY > 20);
}, { passive: true });




const swiper2 = new Swiper(".application_inner-slider", {
    // slidesPerView: 'auto',
    loop: true,
    autoHeight: true,
     autoplay: {
    delay: 3000
  },
});

const toTopBtn = document.getElementById("toTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) { 
    toTopBtn.classList.add("show");
  } else {
    toTopBtn.classList.remove("show");
  }
});

toTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

$('.consultation_tab').click(function () {
    $('.consultation_tab').not(this).removeClass('active')
    $('.consultation_tab').not(this).find('.consultation_tab-hidden').slideUp(600);
    $(this).find('.consultation_tab-hidden').slideToggle(600);
    $(this).toggleClass('active')
});
document.querySelectorAll('.consultation_tab').forEach(tab => {
    tab.addEventListener('click', () => {
        tab.classList.toggle('is-active');
    });
});


const countDownDate = new Date();
countDownDate.setDate(countDownDate.getDate() + 27); // +27 дней
countDownDate.setHours(countDownDate.getHours() + 7); // +7 часов
countDownDate.setMinutes(countDownDate.getMinutes() + 40); // +40 минут

// Обновляем таймер каждую секунду
const timerInterval = setInterval(function() {
  const now = new Date().getTime();
  const distance = countDownDate.getTime() - now;

  if (distance < 0) {
    clearInterval(timerInterval);
    document.getElementById("timer").innerHTML = "Акция завершена";
    return;
  }

  // Вычисления времени
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Функция для добавления ведущего нуля (например, 7 -> 07)
  const pad = (num) => num.toString().padStart(2, '0');

  // Вывод на экран
  document.getElementById("days").innerText = pad(days);
  document.getElementById("hours").innerText = pad(hours);
  document.getElementById("minutes").innerText = pad(minutes);
  document.getElementById("seconds").innerText = pad(seconds);
}, 1000);

const slider = document.getElementById('risk-slider');
const percentValue = document.getElementById('percent-value');
const riskValue = document.getElementById('risk-value');
const gaugeProgress = document.getElementById('gauge-progress');
const sliderFill = document.getElementById('slider-fill');

// Длина дуги (вычисляется по формуле длины окружности для радиуса 160)
// 2 * PI * R / 2 (так как это полукруг) ≈ 502
const maxOffset = 502;

// Массив уровней риска
const riskLevels = [
  { max: 33, text: 'Низкий риск', color: '#5cb85c', bgColor: '#1e3324' },  // Зеленый
  { max: 66, text: 'Средний риск', color: '#f0ad4e', bgColor: '#3d2f1a' }, // Оранжевый
  { max: 100, text: 'Высокий риск', color: '#d9534f', bgColor: '#3d1e1e' } // Красный
];

function updateGauge() {
  const value = slider.value; // от 0 до 100
  
  // 1. Обновляем проценты (от 5% до 15%, например)
  const percent = Math.round(5 + (value / 100) * 10); 
  percentValue.textContent = `До ${percent}%`;

  // 2. Обновляем нижний ползунок (заливку)
  sliderFill.style.width = `${value}%`;

  // 3. Обновляем дугу (сдвигаем обводку)
  const offset = maxOffset - (value / 100) * maxOffset;
  gaugeProgress.style.strokeDashoffset = offset;

  // 4. Обновляем уровень риска и цвета
  let currentLevel = riskLevels[0];
  if (value > 33 && value <= 66) {
    currentLevel = riskLevels[1];
  } else if (value > 66) {
    currentLevel = riskLevels[2];
  }

  // Меняем текст и цвета у плашки риска
  riskValue.textContent = currentLevel.text;
  riskValue.style.color = currentLevel.color;
  riskValue.style.backgroundColor = currentLevel.bgColor;
  
  // Меняем цвет дуги и ползунка под цвет риска (опционально, для красоты)
  gaugeProgress.style.stroke = currentLevel.color;
  sliderFill.style.backgroundColor = currentLevel.color;
  // Для изменения цвета бегунка (thumb) в CSS нужно использовать переменные, 
  // но для простоты оставим его зеленым, как на картинке.
}

// Слушаем событие перетаскивания ползунка
slider.addEventListener('input', updateGauge);

// Инициализируем при загрузке
updateGauge();

document.addEventListener('DOMContentLoaded', () => {
  const langContainer = document.querySelector('.header_inner-lang');
  const langBtn = langContainer.querySelector('.header_lang-btn');
  const langMenu = langContainer.querySelector('.header_lang-menu');

  // 1. Открытие/закрытие меню по клику на кнопку
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langContainer.classList.toggle('open');
  });

  // 2. Закрытие меню при клике в любом другом месте
  document.addEventListener('click', (e) => {
    if (!langContainer.contains(e.target)) {
      langContainer.classList.remove('open');
    }
  });

  // 3. Обработка выбора языка из списка
  langMenu.addEventListener('click', (e) => {
    const item = e.target.closest('.header_lang-item');
    if (!item) return;

    // Получаем данные из выбранного пункта
    const newLangText = item.querySelector('.header_btn-lang').textContent;
    const newLangImg = item.querySelector('.header_lang-img').src;
    
    // Получаем текущие данные с кнопки (чтобы вернуть их в список)
    const oldLangText = langBtn.querySelector('.header_btn-lang').textContent;
    const oldLangImg = langBtn.querySelector('.header_lang-img').src;

    // Если выбран тот же язык — просто закрываем меню
    if (newLangText === oldLangText) {
      langContainer.classList.remove('open');
      return;
    }

    // Меняем данные на кнопке
    langBtn.querySelector('.header_btn-lang').textContent = newLangText;
    langBtn.querySelector('.header_lang-img').src = newLangImg;

    // Обновляем выбранный элемент в списке на старые данные
    item.querySelector('.header_btn-lang').textContent = oldLangText;
    item.querySelector('.header_lang-img').src = oldLangImg;

    // Закрываем меню
    langContainer.classList.remove('open');
  });
});