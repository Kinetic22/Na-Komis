// filter.js - фільтр і пошук авто на сторінці "Автомобілі"
const filterSearch = document.getElementById("filterSearch");
const filterType = document.getElementById("filterType");
const filterFuel = document.getElementById("filterFuel");
const filterGearbox = document.getElementById("filterGearbox");
const filterPriceFrom = document.getElementById("filterPriceFrom");
const filterPrice = document.getElementById("filterPrice");
const filterYearFrom = document.getElementById("filterYearFrom");
const filterYearTo = document.getElementById("filterYearTo");
const filterMileage = document.getElementById("filterMileage");
const filterReset = document.getElementById("filterReset");
const filterEmpty = document.getElementById("filterEmpty");
const carCards = document.querySelectorAll(".car-card");

// всі поля фільтра, щоб не писати обробник для кожного окремо
const filterFields = document.querySelectorAll(".filter input, .filter select");

function filterCars() {
  const search = filterSearch.value.trim().toLowerCase();
  const type = filterType.value;
  const fuel = filterFuel.value;
  const gearbox = filterGearbox.value;
  const priceFrom = Number(filterPriceFrom.value);
  const priceTo = Number(filterPrice.value);
  const yearFrom = Number(filterYearFrom.value);
  const yearTo = Number(filterYearTo.value);
  const maxMileage = Number(filterMileage.value);
  let shown = 0;

  carCards.forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    const price = Number(card.dataset.price);
    const year = Number(card.dataset.year);
    const mileage = Number(card.dataset.mileage);
    let show = true;

    // пошук за назвою (марка теж є в назві)
    if (search !== "" && !name.includes(search)) {
      show = false;
    }
    if (type !== "all" && card.dataset.type !== type) {
      show = false;
    }
    if (fuel !== "all" && card.dataset.fuel !== fuel) {
      show = false;
    }
    if (gearbox !== "all" && card.dataset.gearbox !== gearbox) {
      show = false;
    }
    // порожнє поле = 0, тоді ця умова не перевіряється
    if (priceFrom > 0 && price < priceFrom) {
      show = false;
    }
    if (priceTo > 0 && price > priceTo) {
      show = false;
    }
    if (yearFrom > 0 && year < yearFrom) {
      show = false;
    }
    if (yearTo > 0 && year > yearTo) {
      show = false;
    }
    if (maxMileage > 0 && mileage > maxMileage) {
      show = false;
    }

    if (show) {
      card.classList.remove("hidden");
      shown++;
    } else {
      card.classList.add("hidden");
    }
  });

  // якщо нічого не підходить - показуємо напис
  if (shown === 0) {
    filterEmpty.classList.remove("hidden");
  } else {
    filterEmpty.classList.add("hidden");
  }
}

filterFields.forEach(field => {
  field.addEventListener("input", filterCars);
});

filterReset.addEventListener("click", () => {
  filterFields.forEach(field => {
    if (field.tagName === "SELECT") {
      field.value = "all";
    } else {
      field.value = "";
    }
  });
  filterCars();
});
