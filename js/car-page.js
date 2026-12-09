//одна тачка
const box = document.getElementById("carDetail");
// idшка
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const car = cars.find(item => item.id === id);
if (!car) {
  box.innerHTML = '<h2>Авто не знайдено</h2><p>Можливо, його вже продали. <a href="cars.html">Переглянути всі авто</a></p>';
} else {
  document.title = car.name + " - Na Komis";
  let text = car.description;
  if (text === "") {
    text = "Опис буде додано пізніше.";
  }
  // продано
  let btn = '<button class="btn btn-red open-modal" type="button" data-service="viewing">Записатися на перегляд</button>';
  if (car.sold) {
    btn = '<p class="sold-label">Продано</p>';
  }
  box.innerHTML = `
    <p><a href="cars.html">Назад до списку авто</a></p>
    <div class="car-detail">
      <div class="gallery">
        <div class="gallery-photo" id="galleryPhoto"></div>
        <div class="gallery-controls">
          <button id="prevPhoto" class="btn btn-outline" type="button">Назад</button>
          <span id="photoCounter"></span>
          <button id="nextPhoto" class="btn btn-outline" type="button">Вперед</button>
        </div>
      </div>
      <div class="car-info">
        <h2>${car.name}</h2>
        <p class="car-date">Надійшов: <time datetime="${car.date}">${formatdate(car.date)}</time></p>
        <p class="car-price">Ціна: <strong>${format(car.price)} zł</strong></p>
        <ul>
          <li>Марка: ${car.brand}</li>
          <li>Модель: ${car.model}</li>
          <li>Тип кузова: ${car.type}</li>
          <li>Рік випуску: ${car.year}</li>
          <li>Пробіг: ${format(car.mileage)} км</li>
          <li>Двигун: ${car.engine}, ${car.fuel}</li>
          <li>Коробка передач: ${car.gearbox}</li>
          <li>VIN: ${car.vin}</li>
        </ul>
        ${btn}
      </div>
    </div>
    <div class="white-box">
      <h3>Опис</h3>
      <p>${text}</p>
    </div>
  `;
  //переключеніє
  const photo = document.getElementById("galleryPhoto");
  const prev = document.getElementById("prevPhoto");
  const next = document.getElementById("nextPhoto");
  const counter = document.getElementById("photoCounter");
  let index = 0;
  function showphoto() {
    photo.innerHTML = '<img src="' + car.photos[index] + '" alt="' + car.name + '">';
    counter.textContent = (index + 1) + " / " + car.photos.length;
  }
  prev.addEventListener("click", () => {
    index--;
    // ласт фотка
    if (index < 0) {
      index = car.photos.length - 1;
    }
    showphoto();
  });
  next.addEventListener("click", () => {
    index++;
    // з ласт на 1
    if (index >= car.photos.length) {
      index = 0;
    }
    showphoto();
  });
  showphoto();
}
