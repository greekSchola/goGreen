import { isFormValid, validateRegistration } from "./validation.js";

export function setFieldState(field, errorMessage) {
  const formControl = field.closest(".form-control");
  const small = formControl?.querySelector("small");

  if (!formControl || !small) {
    return;
  }

  formControl.classList.remove("success", "error");

  if (errorMessage) {
    formControl.classList.add("error");
    small.textContent = errorMessage;
    field.setAttribute("aria-invalid", "true");
  } else {
    formControl.classList.add("success");
    small.textContent = "";
    field.setAttribute("aria-invalid", "false");
  }
}

export function collectFormValues(form) {
  const formData = new FormData(form);

  return {
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  };
}

export function handleSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const values = collectFormValues(form);
  const result = validateRegistration(values);
  const message = document.querySelector(".message");

  setFieldState(form.elements.username, result.username);
  setFieldState(form.elements.email, result.email);
  setFieldState(form.elements.password, result.password);
  setFieldState(form.elements.confirmPassword, result.confirmPassword);

  if (!message) {
    return;
  }

  message.classList.toggle("hidden", !isFormValid(result));
}

export function initLoginForm(doc = document) {
  const form = doc.querySelector("#form");
  if (form) {
    form.addEventListener("submit", handleSubmit);
  }
  return form;
}

initLoginForm();
