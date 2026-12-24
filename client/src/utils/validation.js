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
  pharmacyName(value) {
    return value.trim() ? "" : "Enter the pharmacy name.";
  },
  registrationNumber(value) {
    return value.trim() ? "" : "Enter the pharmacy registration number.";
  },
  pharmacyEmail(value) {
    if (!value.trim()) return "Enter the pharmacy email address.";
    if (!EMAIL_PATTERN.test(value.trim())) {
      return "Enter a valid pharmacy email address.";
    }
    return "";
  },
  pharmacyPhone(value) {
    if (!value.trim()) return "Enter the pharmacy contact number.";
    if (!PHONE_PATTERN.test(value.trim())) {
      return "Enter a valid contact number.";
    }
    return "";
  },
  address(value) {
    return value.trim() ? "" : "Enter the pharmacy address.";
  },
  city(value) {
    return value.trim() ? "" : "Enter the city.";
  },
  latitude(value) {
    const trimmed = String(value).trim();
    if (!trimmed) return "Enter latitude.";
    const parsed = Number(trimmed);
    if (Number.isNaN(parsed) || parsed < -90 || parsed > 90) {
      return "Latitude must be between -90 and 90.";
    }
    return "";
  },
  longitude(value) {
    const trimmed = String(value).trim();
    if (!trimmed) return "Enter longitude.";
    const parsed = Number(trimmed);
    if (Number.isNaN(parsed) || parsed < -180 || parsed > 180) {
      return "Longitude must be between -180 and 180.";
    }
    return "";
  },
};
