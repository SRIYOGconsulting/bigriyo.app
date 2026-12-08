import { CountryOption, ValidationRule } from "@/types";

const minLength = 4;
const maxLength = 50;
const digit = /\d/;
const upperCase = /[A-Z]/;
const lowerCase = /[a-z]/;
const codeRegex = /^\d{6}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const specialChars = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;
const nameRegex = /^[a-zA-Z\u00C0-\u024F\u1E00-\u1EFF\s'\-]+$/;

export const countryCodes: Record<string, ValidationRule> = {
  Nepal: { dialCode: "977", numLength: 10, numPattern: /^(?:9[78]\d{8}|0?[1-9]\d{6,7})$/ },
  Afghanistan: { dialCode: "93", numLength: 9, numPattern: /^[2-7]\d{8}$/ },
  Albania: { dialCode: "355", numLength: 9, numPattern: /^(?:4[2-9]\d{6}|6[7-9]\d{7})$/ },
  Algeria: { dialCode: "213", numLength: 9, numPattern: /^[5-7]\d{8}$/ },
  Andorra: { dialCode: "376", numLength: 6, numPattern: /^[3-8]\d{5}$/ },
  Angola: { dialCode: "244", numLength: 9, numPattern: /^[29]\d{8}$/ },
  Argentina: { dialCode: "54", numLength: 11, numPattern: /^(?:9?\d{10})$/ },
  Armenia: { dialCode: "374", numLength: 8, numPattern: /^[1-9]\d{7}$/ },
  Australia: { dialCode: "61", numLength: 9, numPattern: /^[23478]\d{8}$/ },
  Austria: { dialCode: "43", numLength: 13, numPattern: /^[1-9]\d{3,12}$/ },
  Azerbaijan: { dialCode: "994", numLength: 9, numPattern: /^[1-9]\d{8}$/ },
  Bahrain: { dialCode: "973", numLength: 8, numPattern: /^[13679]\d{7}$/ },
  Bangladesh: { dialCode: "880", numLength: 10, numPattern: /^1[3-9]\d{8}$/ },
  Barbados: { dialCode: "1246", numLength: 7, numPattern: /^[2-9]\d{6}$/ },
  Belarus: { dialCode: "375", numLength: 9, numPattern: /^[1-9]\d{8}$/ },
  Belgium: { dialCode: "32", numLength: 9, numPattern: /^[1-9]\d{7,8}$/ },
  Belize: { dialCode: "501", numLength: 7, numPattern: /^[2-8]\d{6}$/ },
  Benin: { dialCode: "229", numLength: 8, numPattern: /^[2-9]\d{7}$/ }
};

export const isEmailInvalid = (email: string): string | null => {
  if (!emailRegex.test(email.trim())) return "Please enter a valid email address.";
  return null;
};

export const isCodeInvalid = (code: string): string | null => {
  if (!codeRegex.test(code.trim())) return "Please enter a 6-digit code.";
  return null;
};

export const isNameInvalid = (name: string): string | null => {
  const trimmed = name.trim();

  if (trimmed.length < minLength) return `Name must be at least ${minLength} characters.`;
  if (trimmed.length > maxLength) return `Name must not exceed ${maxLength} characters.`;
  if (!nameRegex.test(trimmed)) return "Name contains invalid characters.";
  return null;
};

export const isPasswordInvalid = (password: string): string | null => {
  if (password.length < 8) return "Password must be at least 8 characters long.";
  if (!upperCase.test(password)) return "Password must contain at least one uppercase letter.";
  if (!lowerCase.test(password)) return "Password must contain at least one lowercase letter.";
  if (!digit.test(password)) return "Password must contain at least one number.";
  if (!specialChars.test(password)) return "Password must contain at least one special character.";
  return null;
};

export const isPhoneNumberInvalid = (country: CountryOption, phone: string): string | null => {
  const countryName = country.replace(/\s*\(\+[\d-]+\)$/, "");
  const targetRule = countryCodes[countryName];
  if (!targetRule) return "Unsupported country selected.";

  let cleaned = phone.replace(/[\s\-\(\)]/g, "");
  if (cleaned.startsWith("+")) cleaned = cleaned.slice(1);

  let nationalNumber = cleaned.startsWith(targetRule.dialCode) ? cleaned.slice(targetRule.dialCode.length) : cleaned;
  nationalNumber =
    nationalNumber.startsWith("0") && nationalNumber.length > targetRule.numLength
      ? nationalNumber.slice(1)
      : nationalNumber;

  if (!/^\d+$/.test(nationalNumber)) return "Phone number must contain digits only.";
  if (nationalNumber.length !== targetRule.numLength) return `Invalid phone number length for ${country}.`;
  if (!targetRule.numPattern.test(nationalNumber)) return `Invalid phone number format for ${country}.`;
  return null;
};
