const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9\s-]{9,15}$/;

export const PASSWORD_MIN_LENGTH = 8;

export const validators = {
  email(value) {
    if (!value.trim()) return "Enter your email address.";
    if (!EMAIL_PATTERN.test(value.trim())) return "Enter a valid email address, like name@example.com.";
    return "";
  },
  loginPassword(value) {
    return value ? "" : "Enter your password.";
  },
  newPassword(value) {
    if (!value) return "Enter a password.";
    if (value.length < PASSWORD_MIN_LENGTH) return `Use at least ${PASSWORD_MIN_LENGTH} characters.`;
    return "";
  },
  firstName(value) {
    return value.trim() ? "" : "Enter your first name.";
  },
  lastName(value) {
    return value.trim() ? "" : "Enter your last name.";
  },
  phone(value) {
    if (!value.trim()) return "Enter your phone number.";
    if (!PHONE_PATTERN.test(value.trim())) return "Enter a valid phone number, like +94 77 123 4567.";
    return "";
  },
};
