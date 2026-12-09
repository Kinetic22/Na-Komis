// modal.js - логіка форми "Запит на послугу"
console.log("JavaScript підключено успішно");

function initializeModalForm(form) {
  if (!form) return;

  // отримання елементів форми
  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const service = document.getElementById("service");
  const message = document.getElementById("message");
  const submitButton = form.querySelector(".submit-button");
  const clearButton = form.querySelector(".clear-button");
  const inputFields = form.querySelectorAll(".form-group input, .form-group select, .form-group textarea");
  const buttons = [submitButton, clearButton];

  // прибрати червону рамку з усіх полів
  function clearErrors() {
    inputFields.forEach(field => {
      field.classList.remove("field-error");
    });
  }

  // перевірка всіх полів, повертає список помилок
  function validateForm() {
    const errors = [];
    clearErrors();

    if (firstName.value.trim() === "") {
      errors.push("Введіть ім'я");
      firstName.classList.add("field-error");
    }
    if (lastName.value.trim() === "") {
      errors.push("Введіть прізвище");
      lastName.classList.add("field-error");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
    if (!emailPattern.test(email.value.trim())) {
      errors.push("Введіть коректну пошту, наприклад name@gmail.com");
      email.classList.add("field-error");
    }

    // + код країни і номер, пробіли можна (+48 - 11 цифр, +380 - 12 цифр)
    const phoneValue = phone.value.replace(/\s/g, "");
    const phonePattern = /^\+\d{11,12}$/;
    if (!phonePattern.test(phoneValue)) {
      errors.push("Введіть телефон у форматі +48 123 456 789");
      phone.classList.add("field-error");
    }

    if (service.value === "") {
      errors.push("Оберіть послугу");
      service.classList.add("field-error");
    }
    if (message.value.trim() === "") {
      errors.push("Напишіть зміст запиту");
      message.classList.add("field-error");
    }

    return errors;
  }

  // очищення форми
  clearButton.addEventListener("click", () => {
    console.log("Виконується очищення форми");
    form.reset();
    clearErrors();
  });

  // надсилання форми
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const errors = validateForm();

    if (errors.length === 0) {
      alert("Дякуємо, " + firstName.value.trim() + "! Ваш запит прийнято. Ми зв'яжемося з вами найближчим часом.");
      form.reset();
    } else {
      alert("Виправте, будь ласка, дані у формі:\n- " + errors.join("\n- "));
    }
  });

  // рамка поля при фокусі
  inputFields.forEach(field => {
    field.addEventListener("focus", () => {
      field.classList.add("field-focus");
    });
    field.addEventListener("blur", () => {
      field.classList.remove("field-focus");
    });
  });

  // наведення на кнопки
  buttons.forEach(button => {
    button.addEventListener("mouseover", () => {
      button.classList.add("btn-hover");
    });
    button.addEventListener("mouseout", () => {
      button.classList.remove("btn-hover");
    });
  });
}

// щоб main.js міг викликати функцію
window.initializeModalForm = initializeModalForm;

// якщо форма відкрита як окрема сторінка (перевірка модуля 1)
const pageForm = document.getElementById("requestForm");
if (pageForm) {
  initializeModalForm(pageForm);
}
