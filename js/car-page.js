// car-page.js - сторінка одного авто (car.html?id=...)
const carDetail = document.getElementById("carDetail");

// id авто з адреси сторінки
const params = new URLSearchParams(window.location.search);
const carId = params.get("id");
const car = cars.find(item => item.id === carId);

if (!car) {
  carDetail.innerHTML = '<h2>Авто не знайдено</h2><p>Можливо, його вже продали. <a href="cars.html">Переглянути всі авто</a></p>';
} else {
  document.title = car.name + " - Na Komis";

  let description = car.description;
  if (description === "") {
    description = "Опис буде додано пізніше.";
  }

  // продане авто - напис замість кнопки запису
  let viewingButton = '<button class="btn btn-red open-modal" type="button" data-service="viewing">Записатися на перегляд</button>';
  if (car.sold) {
    viewingButton = '<p class="sold-label">Продано</p>';
  }

  carDetail.innerHTML = `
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
        <p class="car-date">Надійшов: <time datetime="${car.date}">${formatDate(car.date)}</time></p>
        <p class="car-price">Ціна: <strong>${formatNumber(car.price)} zł</strong></p>
        <ul class="car-specs">
          <li>Марка: ${car.brand}</li>
          <li>Модель: ${car.model}</li>
          <li>Тип кузова: ${car.type}</li>
          <li>Рік випуску: ${car.year}</li>
          <li>Пробіг: ${formatNumber(car.mileage)} км</li>
          <li>Двигун: ${car.engine}, ${car.fuel}</li>
          <li>Коробка передач: ${car.gearbox}</li>
          <li>VIN: ${car.vin}</li>
        </ul>
        ${viewingButton}
      </div>
    </div>
    <div class="white-box car-description">
      <h3>Опис</h3>
      <p>${description}</p>
    </div>
  `;

  // ===== Перемикання фото =====
  const galleryPhoto = document.getElementById("galleryPhoto");
  const prevPhoto = document.getElementById("prevPhoto");
  const nextPhoto = document.getElementById("nextPhoto");
  const photoCounter = document.getElementById("photoCounter");
  let currentPhoto = 0;

  function showPhoto() {
    if (car.photos.length === 0) {
      galleryPhoto.innerHTML = "<p>Фото буде додано пізніше</p>";
      return;
    }
    galleryPhoto.innerHTML = '<img src="' + car.photos[currentPhoto] + '" alt="' + car.name + '">';
    photoCounter.textContent = (currentPhoto + 1) + " / " + car.photos.length;
  }

  prevPhoto.addEventListener("click", () => {
    currentPhoto--;
    // з першого фото переходимо на останнє
    if (currentPhoto < 0) {
      currentPhoto = car.photos.length - 1;
    }
    showPhoto();
  });

  nextPhoto.addEventListener("click", () => {
    currentPhoto++;
    // з останнього фото переходимо на перше
    if (currentPhoto >= car.photos.length) {
      currentPhoto = 0;
    }
    showPhoto();
  });

  // якщо фото одне або немає - кнопки не потрібні
  if (car.photos.length < 2) {
    prevPhoto.classList.add("hidden");
    nextPhoto.classList.add("hidden");
    photoCounter.classList.add("hidden");
  }

  showPhoto();
}
