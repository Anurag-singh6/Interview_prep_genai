export const validateEmail = (email) => {
  const value = email.trim();
  if (!value) return "Email is required.";
  if (value.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Enter a valid email address.";
  }
  return "";
};

export const validateUsername = (username) => {
  const value = username.trim();
  if (!value) return "Username is required.";
  if (!/^[a-zA-Z0-9_]{3,30}$/.test(value)) {
    return "Use 3–30 letters, numbers, or underscores.";
  }
  return "";
};

export const validatePassword = (password) => {
  if (!password) return "Password is required.";
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return "Password must include at least one letter and one number.";
  }
  return "";
};