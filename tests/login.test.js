// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { collectFormValues, handleSubmit, initLoginForm } from "../src/js/login.js";

function setupDom() {
  document.body.innerHTML = `
    <main class="container">
      <form id="form">
        <div class="form-control">
          <label for="username">Username</label>
          <input id="username" name="username" />
          <small></small>
        </div>
        <div class="form-control">
          <label for="email">Email</label>
          <input id="email" name="email" />
          <small></small>
        </div>
        <div class="form-control">
          <label for="password">Password</label>
          <input id="password" name="password" />
          <small></small>
        </div>
        <div class="form-control">
          <label for="confirmPassword">Confirm Password</label>
          <input id="confirmPassword" name="confirmPassword" />
          <small></small>
        </div>
      </form>
      <div class="message hidden"></div>
    </main>
  `;
  return document.querySelector("#form");
}

describe("login form integration", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  it("collects form values from named fields", () => {
    const form = setupDom();
    form.elements.username.value = "tester";
    form.elements.email.value = "tester@example.com";
    form.elements.password.value = "StrongPass1";
    form.elements.confirmPassword.value = "StrongPass1";

    expect(collectFormValues(form)).toEqual({
      username: "tester",
      email: "tester@example.com",
      password: "StrongPass1",
      confirmPassword: "StrongPass1",
    });
  });

  it("shows success message for valid submission", () => {
    const form = setupDom();
    form.elements.username.value = "tester";
    form.elements.email.value = "tester@example.com";
    form.elements.password.value = "StrongPass1";
    form.elements.confirmPassword.value = "StrongPass1";

    const event = {
      preventDefault() {},
      currentTarget: form,
    };

    handleSubmit(event);

    expect(document.querySelector(".message").classList.contains("hidden")).toBe(false);
  });

  it("keeps success hidden and marks errors for invalid submission", () => {
    const form = setupDom();
    form.elements.username.value = "";
    form.elements.email.value = "invalid";
    form.elements.password.value = "weak";
    form.elements.confirmPassword.value = "other";

    const event = {
      preventDefault() {},
      currentTarget: form,
    };

    handleSubmit(event);

    const hasError = [...document.querySelectorAll(".form-control")].some((item) =>
      item.classList.contains("error"),
    );

    expect(hasError).toBe(true);
    expect(document.querySelector(".message").classList.contains("hidden")).toBe(true);
  });

  it("attaches submit listener when form exists", () => {
    const form = setupDom();
    const originalAdd = form.addEventListener;
    let invoked = false;

    form.addEventListener = (name, callback, options) => {
      if (name === "submit" && typeof callback === "function") {
        invoked = true;
      }
      return originalAdd.call(form, name, callback, options);
    };

    initLoginForm(document);
    expect(invoked).toBe(true);
  });
});
