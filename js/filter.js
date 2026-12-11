const search = document.getElementById("search");
const type = document.getElementById("type");
const fuel = document.getElementById("fuel");
const gearbox = document.getElementById("gearbox");
const price1 = document.getElementById("price1");
const price2 = document.getElementById("price2");
const year1 = document.getElementById("year1");
const year2 = document.getElementById("year2");
const km = document.getElementById("km");
const reset = document.getElementById("reset");
const empty = document.getElementById("empty");
const cards = document.querySelectorAll(".car-card");
const fields = document.querySelectorAll(".filter input, .filter select");
function filter() {
  const text = search.value.trim().toLowerCase();
  let count = 0;
  cards.forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    const price = Number(card.dataset.price);
    const year = Number(card.dataset.year);
    const mileage = Number(card.dataset.mileage);
    let show = true;
    //пошук
    if (text !== "" && !name.includes(text)) {
      show = false;
    }
    if (type.value !== "all" && card.dataset.type !== type.value) {
      show = false;
    }
    if (fuel.value !== "all" && card.dataset.fuel !== fuel.value) {
      show = false;
    }
    if (gearbox.value !== "all" && card.dataset.gearbox !== gearbox.value) {
      show = false;
    }
    //0 нічого не шука
    if (Number(price1.value) > 0 && price < Number(price1.value)) {
      show = false;
    }
    if (Number(price2.value) > 0 && price > Number(price2.value)) {
      show = false;
    }
    if (Number(year1.value) > 0 && year < Number(year1.value)) {
      show = false;
    }
    if (Number(year2.value) > 0 && year > Number(year2.value)) {
      show = false;
    }
    if (Number(km.value) > 0 && mileage > Number(km.value)) {
      show = false;
    }
    if (show) {
      card.classList.remove("hidden");
      count++;
    } else {
      card.classList.add("hidden");
    }
  });
  //нічо не підходить
  if (count === 0) {
    empty.classList.remove("hidden");
  } else {
    empty.classList.add("hidden");
  }
}
fields.forEach(field => {
  field.addEventListener("input", filter);
});
reset.addEventListener("click", () => {
  fields.forEach(field => {
    if (field.tagName === "SELECT") {
      field.value = "all";
    } else {
      field.value = "";
    }
  });
  filter();
});
