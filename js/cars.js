function format(number) {
  return number.toLocaleString("uk-UA");
}
function formatdate(date) {
  return new Date(date).toLocaleDateString("uk-UA", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
//картка
function card(car, index) {
  const link = "car.html?id=" + car.id;
  let delay = "";
  if (index % 3 === 1) {
    delay = " delay-2";
  } else if (index % 3 === 2) {
    delay = " delay-3";
  }
  // продано
  let extra = "";
  let label = "";
  let btn = '<button class="btn btn-red open-modal" type="button" data-service="viewing">Записатися на перегляд</button>';
  if (car.sold) {
    extra = " car-sold";
    label = '<p class="sold-label">Продано</p>';
    btn = "";
  }
  return `
    <article class="car-card reveal reveal-down-to-up${delay}${extra}"
      data-type="${car.type}" data-fuel="${car.fuel}" data-gearbox="${car.gearbox}"
      data-price="${car.price}" data-year="${car.year}" data-mileage="${car.mileage}">
      <a href="${link}"><img class="car-photo" src="${car.photos[0]}" alt="${car.name}"></a>
      <div class="car-body">
        ${label}
        <h3><a href="${link}">${car.name}</a></h3>
        <p class="car-date">Надійшов: <time datetime="${car.date}">${formatdate(car.date)}</time></p>
        <ul>
          <li>Тип кузова: ${car.type}</li>
          <li>Рік випуску: ${car.year}</li>
          <li>Пробіг: ${format(car.mileage)} км</li>
          <li>Двигун: ${car.engine}, ${car.fuel}</li>
          <li>Коробка передач: ${car.gearbox}</li>
        </ul>
        <p class="car-price">Ціна: <strong>${format(car.price)} zł</strong></p>
        <div class="car-buttons">
          <a class="btn btn-outline" href="${link}">Детальніше</a>
          ${btn}
        </div>
      </div>
    </article>
  `;
}
//не продано
const notsold = cars.filter(car => !car.sold);
const sold = cars.filter(car => car.sold);
//мейн пейд за датою додавання
const latest = document.getElementById("latest");
if (latest) {
  const sorted = notsold.sort((a, b) => {
    if (a.date < b.date) return 1;
    if (a.date > b.date) return -1;
    return 0;
  });
  let html = "";
  sorted.slice(0, 3).forEach((car, index) => {
    html += card(car, index);
  });
  latest.innerHTML = html;
}
//продано в кінці
const list = document.getElementById("carslist");
if (list) {
  let html = "";
  notsold.concat(sold).forEach((car, index) => {
    html += card(car, index);
  });
  list.innerHTML = html;
}
const total = document.getElementById("count");
if (total) {
  total.textContent = notsold.length;
}
