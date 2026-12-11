const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
//запис
const btns = document.querySelectorAll(".open-modal");
const closebtn = document.getElementById("closeModal");
//форма
function loadform(service) {
  fetch("modal-form.html")
    .then(response => {
      if (!response.ok) {
        throw new Error("Помилка завантаження форми");
      }
      return response.text();
    })
    .then(html => {
      modalBody.innerHTML = html;
      const form = modalBody.querySelector("#requestForm");
      window.initializeModalForm(form);
      if (service) {
        form.querySelector("#service").value = service;
      }
    })
    .catch(error => {
      console.error(error);
      modalBody.innerHTML = "<p>Не вдалося завантажити форму. Зателефонуйте нам: +48883955890</p>";
    });
}
function openmodal(service) {
  modal.classList.add("active");
  loadform(service);
}
function closemodal() {
  modal.classList.remove("active");
}
btns.forEach(button => {
  button.addEventListener("click", () => {
    openmodal(button.dataset.service);
  });
});
closebtn.addEventListener("click", closemodal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closemodal();
  }
});
//менюшка на тф
const burger = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (burger) {
  burger.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}
//фільтри
const dropdown = document.querySelector(".dropdown");
const menuButton = document.getElementById("filterbtn");
const menu = document.querySelector(".dropdown-menu");
function closemenu() {
  menu.classList.remove("active");
  menuButton.classList.remove("open");
}
if (menuButton) {
  //зверта менюшку
  menuButton.addEventListener("click", () => {
    menu.classList.toggle("active");
    menuButton.classList.toggle("open");
  });
  document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) {
      closemenu();
    }
  });
}
//анімка один раз
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2
  }
);
const animatedElements = document.querySelectorAll(".reveal");
animatedElements.forEach(element => {
  observer.observe(element);
});
