import { useState, type FormEvent } from "react";
import { authApi, isApiError } from "@/shared/api";
import { ROUTES } from "@/shared/config";
import { isValidEmail, maskEmail } from "@/shared/lib";
import { cResetForms as styles } from "@/shared/styles";
import { Alert, Button, MailIcon, TextField, TextLink } from "@/shared/ui";

interface RequestResetFormProps {
  defaultEmail?: string;
}

export const RequestResetForm = ({ defaultEmail = "" }: RequestResetFormProps) => {
  const [email, setEmail] = useState(defaultEmail);
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }
    setSubmitting(true);
    try {
      await authApi.requestPasswordReset({ email });
      setSentTo(email.trim());
    } catch (err) {
      setError(isApiError(err) ? err.message : "Something went wrong. Please try again");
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
          setError(undefined);
        }}
        error={error}
        hint="We'll email you a password reset link."
        trailing={<MailIcon />}
      />

      <div className={styles.actions}>
        <Button type="submit" loading={submitting} disabled={Boolean(error)}>
          Reset Password
        </Button>
        <TextLink to={ROUTES.login} size="medium">
          Return to Login
        </TextLink>
      </div>

      {sentTo && (
        <Alert
          variant="success"
          title="Success!"
          footnote="If the email doesn't show up soon, check your spam folder"
        >
          We've sent an email to {maskEmail(sentTo)} with password reset instructions.
        </Alert>
      )}
    </form>
  );
};
