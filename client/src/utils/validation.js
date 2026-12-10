const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9\s()-]{9,18}$/;

export const PASSWORD_MIN_LENGTH = 8;

export const validators = {
  fullName(value) {
    return value.trim() ? "" : "Enter your full name.";
  },
  email(value) {
    if (!value.trim()) return "Enter your email address.";
    if (!EMAIL_PATTERN.test(value.trim())) {
      return "Enter a valid email address, like name@example.com.";
    }
    return "";
  },
  phone(value) {
    if (!value.trim()) return "Enter your phone number.";
    if (!PHONE_PATTERN.test(value.trim())) {
      return "Enter a valid phone number.";
    }
    return "";
  },
  loginPassword(value) {
    return value ? "" : "Enter your password.";
  },
  newPassword(value) {
    if (!value) return "Enter a password.";
    if (value.length < PASSWORD_MIN_LENGTH) {
      return `Use at least ${PASSWORD_MIN_LENGTH} characters.`;
    }
    return "";
  },
  confirmPassword(value, allValues) {
    if (!value) return "Confirm your password.";
    if (allValues && value !== allValues.password) {
      return "Passwords do not match.";
    }
    return "";
  },
};
