import { describe, expect, it } from "vitest";
import {
  doPasswordsMatch,
  isFormValid,
  isRequired,
  isStrongPassword,
  isValidEmail,
  normalize,
  validateRegistration,
} from "../src/js/validation.js";

describe("validation helpers", () => {
  it("normalizes empty and whitespace values", () => {
    expect(normalize(null)).toBe("");
    expect(normalize("   demo   ")).toBe("demo");
  });

  it("validates required values", () => {
    expect(isRequired("")).toBe(false);
    expect(isRequired("   ")).toBe(false);
    expect(isRequired("abc")).toBe(true);
  });

  it("validates email addresses", () => {
    expect(isValidEmail("person@example.com")).toBe(true);
    expect(isValidEmail("person.example.com")).toBe(false);
  });

  it("checks password strength", () => {
    expect(isStrongPassword("Weak1")).toBe(false);
    expect(isStrongPassword("StrongPass1")).toBe(true);
  });

  it("checks password equality", () => {
    expect(doPasswordsMatch("Abc12345", "Abc12345")).toBe(true);
    expect(doPasswordsMatch("Abc12345", "Abc123456")).toBe(false);
  });
});

describe("registration form validation", () => {
  it("returns errors for invalid payload", () => {
    const result = validateRegistration({
      username: "",
      email: "bad-email",
      password: "weak",
      confirmPassword: "weak-other",
    });

    expect(result.username).toBeTruthy();
    expect(result.email).toBeTruthy();
    expect(result.password).toBeTruthy();
    expect(result.confirmPassword).toBeTruthy();
    expect(isFormValid(result)).toBe(false);
  });

  it("accepts valid payload", () => {
    const result = validateRegistration({
      username: "clean-user",
      email: "clean.user@example.com",
      password: "SafePass123",
      confirmPassword: "SafePass123",
    });

    expect(result).toEqual({
      username: null,
      email: null,
      password: null,
      confirmPassword: null,
    });
    expect(isFormValid(result)).toBe(true);
  });
});
