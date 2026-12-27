import { useState, type FormEvent } from "react";
import { sessionModel } from "@/entities/session";
import { authApi, isApiError } from "@/shared/api";
import { isValidEmail } from "@/shared/lib";
import { cAuthForm as styles } from "@/shared/styles";
import { Button, LinkButton, MailIcon, PasswordField, TextField } from "@/shared/ui";
import { validateLogin, type LoginErrors } from "../model/validate";

interface LoginFormProps {
  defaultEmail?: string;
  onSuccess: () => void;
  /** Receives whatever the user typed so the reset screen can prefill it. */
  onForgotPassword: (email: string) => void;
}

export const LoginForm = ({ defaultEmail = "", onSuccess, onForgotPassword }: LoginFormProps) => {
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const hasErrors = Boolean(errors.email || errors.password);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validation = validateLogin({ email, password });
    if (validation.email || validation.password) {
      setErrors(validation);
      return;
    }

    setSubmitting(true);
    try {
      const account = await authApi.login({ email, password });
      sessionModel.signIn(account);
      onSuccess();
    } catch (error) {
      if (isApiError(error, "ACCOUNT_NOT_FOUND")) {
        setErrors({ email: "We couldn't find an account with this email" });
      } else if (isApiError(error, "INVALID_PASSWORD")) {
        setErrors({ password: "Incorrect password" });
      } else if (isApiError(error, "VALIDATION_ERROR")) {
        setErrors({ email: error.message });
      } else {
        setErrors({
          password: isApiError(error) ? error.message : "Something went wrong. Please try again",
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <TextField
        label="Email"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="forexample@gmail.com"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setErrors((prev) => ({ ...prev, email: undefined }));
        }}
        onBlur={() => {
          if (email && !isValidEmail(email)) {
            setErrors((prev) => ({ ...prev, email: "Please enter a valid email address" }));
          }
        }}
        error={errors.email}
        trailing={<MailIcon />}
      />
      <PasswordField
        label="Password"
        name="password"
        autoComplete="current-password"
        placeholder="••••••"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
          setErrors((prev) => ({ ...prev, password: undefined }));
        }}
        error={errors.password}
      />
      <LinkButton
        size="small"
        className={styles.forgot}
        onClick={() => onForgotPassword(email.trim())}
      >
        Forgot password?
      </LinkButton>
      <Button
        type="submit"
        fullWidth
        loading={submitting}
        disabled={hasErrors}
        className={styles.submit}
      >
        Log in
      </Button>
    </form>
  );
};
