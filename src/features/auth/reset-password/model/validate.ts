import { isStrongPassword } from "@/shared/lib";

export const PASSWORD_RULES_HINT = "6 characters minimum, at least 1 uppercase letter and 1 number";
export const PASSWORD_MISMATCH_ERROR = "Password confirmation doesn't match Password";

export const getNewPasswordState = (password: string, confirm: string) => {
  const passwordValid = isStrongPassword(password);
  const confirmMatches = confirm.length > 0 && confirm === password;
  return { passwordValid, confirmMatches, canSubmit: passwordValid && confirmMatches };
};
