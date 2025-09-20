import toast from "react-hot-toast";

export const nameValidation = (name: string) => {
  const nameRegex = /^[A-Za-z\s]+$/;

  if (
    !name ||
    !name.trim() ||
    name.length < 2 ||
    !nameRegex.test(name.trim())
  ) {
    toast.error(
      "Please enter a valid name (at least 2 letters, no special characters or numbers)"
    );
    return false;
  }
  return true;
};

export const phoneValidation = (phone: string) => {
  const phoneRegex = /^[0-9]{1,15}$/;

  if (!phone.trim() || !phoneRegex.test(phone)) {
    toast.error("Please enter a valid phone number (1-15 digits)");
    return false;
  }
  return true;
};

export const emailValidation = (email: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email.trim() || !emailRegex.test(email)) {
    toast.error("Please enter a valid email address");
    return false;
  }
  return true;
};

export const numberInputValidation = (
  value: string,
  fieldName: string = "number"
) => {
  if (!/^\d+$/.test(value.trim()) || Number(value) <= 0) {
    toast.error(`Please enter a valid ${fieldName}`);
    return false;
  }
  return true;
};

export const cleanNumber = (value: string): string => {
  return value.replace(/[^0-9]/g, ""); // removes all non-numeric characters
};

export const cleanPhone = (value: string): string => {
  return value.replace(/[^0-9+\-()\s]/g, ""); // allows digits, +, -, space, (, )
};
