// main.js - головна сторінка: модальне вікно, меню, анімації

// ===== Модальне вікно =====
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
// кнопки "Замовити консультацію" і "Записатися на перегляд"
const openModalButtons = document.querySelectorAll(".open-modal");
const closeModalButton = document.getElementById("closeModal");

// завантаження форми з modal-form.html
function loadForm(service) {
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
      // якщо кнопка "Записатися на перегляд" - одразу обираємо послугу
      if (service) {
        form.querySelector("#service").value = service;
      }
    })
    .catch(error => {
      console.error(error);
      modalBody.innerHTML = "<p>Не вдалося завантажити форму. Зателефонуйте нам: +48883955890</p>";
    });
}

function openModal(service) {
  modal.classList.add("active");
  loadForm(service);
}

function closeModal() {
  modal.classList.remove("active");
}

openModalButtons.forEach(button => {
  button.addEventListener("click", () => {
    openModal(button.dataset.service);
  });
});
closeModalButton.addEventListener("click", closeModal);

// клік по затемненню (а не по самому вікну)
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

// ===== Випадаюче меню =====
const dropdown = document.querySelector(".dropdown");
const menuButton = document.getElementById("menuButton");
const menu = document.querySelector(".dropdown-menu");
const menuItems = document.querySelectorAll(".dropdown-menu a");

// меню є не на кожній сторінці, тому спочатку перевіряємо
if (menuButton) {
  menuButton.addEventListener("click", () => {
    menu.classList.toggle("active");
  });

  // після вибору пункту меню закривається
  menuItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      console.log("Обрано пункт меню " + (index + 1) + ": " + item.textContent);
      menu.classList.remove("active");
    });
  });

  // клік за межами меню
  document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) {
      menu.classList.remove("active");
    }
  });
}

// ===== Поява блоків при прокручуванні =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        // анімація тільки один раз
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
