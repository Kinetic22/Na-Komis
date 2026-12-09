console.log("JavaScript підключено успішно");
function initializeModalForm(form) {
  if (!form) return;
  const firstName = document.getElementById("firstName");
  const surname = document.getElementById("lastName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const service = document.getElementById("service");
  const message = document.getElementById("message");
  const submitButton = form.querySelector(".submit-button");
  const clearButton = form.querySelector(".clear-button");
  const inputFields = form.querySelectorAll(".form-group input, .form-group select, .form-group textarea");
  const buttons = [submitButton, clearButton];
  function clearerrors() {
    inputFields.forEach(field => {
      field.classList.remove("field-error");
    });
  }
  //перевірка
  function validateForm() {
    const errors = [];
    clearerrors();
    if (firstName.value.trim() === "") {
      errors.push("Введіть ім'я");
      firstName.classList.add("field-error");
    }
    if (surname.value.trim() === "") {
      errors.push("Введіть прізвище");
      surname.classList.add("field-error");
    }
    const reg = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
    if (!reg.test(email.value.trim())) {
      errors.push("Введіть коректну пошту, наприклад name@gmail.com");
      email.classList.add("field-error");
    }
    const num = phone.value.replace(/\s/g, "");
    const reg2 = /^\+\d{11,12}$/;
    if (!reg2.test(num)) {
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
  clearButton.addEventListener("click", () => {
    console.log("Виконується очищення форми");
    form.reset();
    clearerrors();
  });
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
  inputFields.forEach(field => {
    field.addEventListener("focus", () => {
      field.classList.add("field-focus");
    });
    field.addEventListener("blur", () => {
      field.classList.remove("field-focus");
    });
  });
  //наведення на кнопки
  buttons.forEach(button => {
    button.addEventListener("mouseover", () => {
      button.classList.add("btn-hover");
    });
    button.addEventListener("mouseout", () => {
      button.classList.remove("btn-hover");
    });
  });
}
window.initializeModalForm = initializeModalForm;
const testform = document.getElementById("requestForm");
if (testform) {
  initializeModalForm(testform);
}