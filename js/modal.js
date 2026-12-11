console.log("JavaScript підключено успішно");
function initializeModalForm(form) {
  if (!form) return;
  const firstName = document.getElementById("firstName");
  const surname = document.getElementById("surname");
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
    let ok = true;
    clearerrors();
    if (firstName.value.trim() === "") {
      firstName.classList.add("field-error");
      ok = false;
    }
    if (surname.value.trim() === "") {
      surname.classList.add("field-error");
      ok = false;
    }
    //пошта: має бути @ і крапка
    const mail = email.value.trim();
    if (!mail.includes("@") || !mail.includes(".")) {
      email.classList.add("field-error");
      ok = false;
    }
    const num = phone.value.split(" ").join("");
    if (num[0] !== "+" || isNaN(num.slice(1)) || (num.length !== 12 && num.length !== 13)) {
      phone.classList.add("field-error");
      ok = false;
    }
    if (service.value === "") {
      service.classList.add("field-error");
      ok = false;
    }
    if (message.value.trim() === "") {
      message.classList.add("field-error");
      ok = false;
    }
    return ok;
  }
  clearButton.addEventListener("click", () => {
    console.log("Виконується очищення форми");
    form.reset();
    clearerrors();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (validateForm()) {
      //замість анкети показуємо подяку
      form.outerHTML = '<p class="form-done">Дякуємо! Ваш запит прийнято. Ми зв\'яжемося з вами найближчим часом.</p>';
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
