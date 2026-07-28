const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

export function normalize(value) {
  return String(value ?? "").trim();
}

export function isRequired(value) {
  return normalize(value).length > 0;
}

export function isValidEmail(value) {
  return EMAIL_REGEX.test(normalize(value));
}

export function isStrongPassword(value) {
  const normalized = normalize(value);
  const hasMinLength = normalized.length >= 8;
  const hasUpper = /[A-Z]/u.test(normalized);
  const hasLower = /[a-z]/u.test(normalized);
  const hasDigit = /\d/u.test(normalized);

  return hasMinLength && hasUpper && hasLower && hasDigit;
}

export function doPasswordsMatch(password, confirmPassword) {
  return normalize(password) === normalize(confirmPassword);
}

export function validateRegistration(input) {
  const data = {
    username: normalize(input.username),
    email: normalize(input.email),
    password: normalize(input.password),
    confirmPassword: normalize(input.confirmPassword),
  };

  return {
    username: isRequired(data.username) ? null : "Username is required.",
    email: !isRequired(data.email)
      ? "Email is required."
      : isValidEmail(data.email)
        ? null
        : "Please enter a valid email address.",
    password: !isRequired(data.password)
      ? "Password is required."
      : isStrongPassword(data.password)
        ? null
        : "Password must be at least 8 chars and include upper, lower, and number.",
    confirmPassword: !isRequired(data.confirmPassword)
      ? "Confirm password is required."
      : doPasswordsMatch(data.password, data.confirmPassword)
        ? null
        : "Passwords do not match.",
  };
}

export function isFormValid(validationResult) {
  return Object.values(validationResult).every((value) => value === null);
}
