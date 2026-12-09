// cars.js - картки авто з файлу cars-data.js
// на головній - 3 останні надходження, на сторінці "Автомобілі" - усі авто

// 218000 -> "218 000"
function formatNumber(number) {
  return number.toLocaleString("uk-UA");
}

// "2026-12-04" -> "4 грудня 2026 р."
function formatDate(date) {
  return new Date(date).toLocaleDateString("uk-UA", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// HTML однієї картки
function createCarCard(car, index) {
  const link = "car.html?id=" + car.id;

  // затримка появи, щоб картки в ряду з'являлись по черзі
  let delayClass = "";
  if (index % 3 === 1) {
    delayClass = " delay-2";
  } else if (index % 3 === 2) {
    delayClass = " delay-3";
  }

  // перше фото або сірий блок, якщо фото ще немає
  let photo = '<div class="car-photo"></div>';
  if (car.photos.length > 0) {
    photo = '<img class="car-photo" src="' + car.photos[0] + '" alt="' + car.name + '">';
  }

  // продане авто - напис замість кнопки запису
  let soldClass = "";
  let soldLabel = "";
  let viewingButton = '<button class="btn btn-red open-modal" type="button" data-service="viewing">Записатися на перегляд</button>';
  if (car.sold) {
    soldClass = " car-sold";
    soldLabel = '<p class="sold-label">Продано</p>';
    viewingButton = "";
  }

  return `
    <article class="car-card reveal reveal-down-to-up${delayClass}${soldClass}"
      data-brand="${car.brand}" data-model="${car.model}"
      data-type="${car.type}" data-fuel="${car.fuel}" data-gearbox="${car.gearbox}"
      data-price="${car.price}" data-year="${car.year}" data-mileage="${car.mileage}">
      <a href="${link}">${photo}</a>
      ${soldLabel}
      <h3><a href="${link}">${car.name}</a></h3>
      <p class="car-date">Надійшов: <time datetime="${car.date}">${formatDate(car.date)}</time></p>
      <ul class="car-specs">
        <li>Тип кузова: ${car.type}</li>
        <li>Рік випуску: ${car.year}</li>
        <li>Пробіг: ${formatNumber(car.mileage)} км</li>
        <li>Двигун: ${car.engine}, ${car.fuel}</li>
        <li>Коробка передач: ${car.gearbox}</li>
      </ul>
      <p class="car-price">Ціна: <strong>${formatNumber(car.price)} zł</strong></p>
      <div class="car-buttons">
        <a class="btn btn-outline" href="${link}">Детальніше</a>
        ${viewingButton}
      </div>
    </article>
  `;
}

// авто, які ще не продані
const availableCars = cars.filter(car => !car.sold);
const soldCars = cars.filter(car => car.sold);

// головна сторінка - 3 найновіші авто за датою (тільки в наявності)
const latestCars = document.getElementById("latestCars");
if (latestCars) {
  const sorted = availableCars.slice().sort((a, b) => b.date.localeCompare(a.date));
  let html = "";
  sorted.slice(0, 3).forEach((car, index) => {
    html += createCarCard(car, index);
  });
  latestCars.innerHTML = html;
}

// сторінка "Автомобілі" - спочатку авто в наявності, продані в кінці
const carsList = document.getElementById("carsList");
if (carsList) {
  let html = "";
  availableCars.concat(soldCars).forEach((car, index) => {
    html += createCarCard(car, index);
  });
  carsList.innerHTML = html;
  document.getElementById("carsCount").textContent = availableCars.length;
}
