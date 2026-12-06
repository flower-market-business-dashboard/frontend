import { isValidEmail } from "@/shared/lib";

export interface LoginErrors {
  email?: string;
  password?: string;
}

export const validateLogin = (values: { email: string; password: string }): LoginErrors => {
  const errors: LoginErrors = {};
  if (!isValidEmail(values.email)) errors.email = "Please enter a valid email address";
  if (!values.password) errors.password = "Please enter your password";
  return errors;
};
