const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isValidEmail = (value: string) => EMAIL_RE.test(value.trim());

export const PASSWORD_MIN_LENGTH = 6;

/** 6 characters minimum, at least 1 uppercase letter and 1 number. */
export const isStrongPassword = (value: string) =>
  value.length >= PASSWORD_MIN_LENGTH && /[A-Z]/.test(value) && /\d/.test(value);
