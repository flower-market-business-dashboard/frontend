import { useState, type FormEvent } from "react";
import { authApi, isApiError } from "@/shared/api";
import { ROUTES } from "@/shared/config";
import { cResetForms as styles } from "@/shared/styles";
import { Alert, Button, PasswordField, TextLink } from "@/shared/ui";
import {
  getNewPasswordState,
  PASSWORD_MISMATCH_ERROR,
  PASSWORD_RULES_HINT,
} from "../model/validate";

interface SetNewPasswordFormProps {
  token: string;
  onSuccess: (email: string) => void;
}

export const SetNewPasswordForm = ({ token, onSuccess }: SetNewPasswordFormProps) => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [touched, setTouched] = useState({ password: false, confirm: false });
  const [submitting, setSubmitting] = useState(false);
  const [tokenInvalid, setTokenInvalid] = useState(false);
  const [serverError, setServerError] = useState<string>();

  const { passwordValid, confirmMatches, canSubmit } = getNewPasswordState(password, confirm);

  const showRulesError = touched.password && !passwordValid;
  const confirmError =
    touched.confirm && passwordValid && !confirmMatches ? PASSWORD_MISMATCH_ERROR : undefined;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setTouched({ password: true, confirm: true });
    if (!canSubmit) return;

    setSubmitting(true);
    setServerError(undefined);
    try {
      const { email } = await authApi.resetPassword({ token, password });
      onSuccess(email);
    } catch (error) {
      if (isApiError(error, "RESET_TOKEN_INVALID")) setTokenInvalid(true);
      else
        setServerError(
          isApiError(error) ? error.message : "Something went wrong. Please try again",
        );
    } finally {
      setSubmitting(false);
    }
  };

  if (tokenInvalid) {
    return (
      <div className={styles.form}>
        <Alert variant="error" title="Link expired">
          This password reset link is invalid or has already been used.
        </Alert>
        <TextLink to={ROUTES.resetPassword} size="medium">
          Request a new link
        </TextLink>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <PasswordField
        label="New password"
        name="new-password"
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onBlur={() => setTouched((t) => ({ ...t, password: true }))}
        hint={PASSWORD_RULES_HINT}
        hintInvalid={showRulesError}
        success={passwordValid}
      />
      <PasswordField
        label="Confirm new password"
        name="confirm-password"
        autoComplete="new-password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        onBlur={() => setTouched((t) => ({ ...t, confirm: true }))}
        error={confirmError}
        success={passwordValid && confirmMatches}
      />
      {serverError && <Alert variant="error">{serverError}</Alert>}
      <Button
        type="submit"
        fullWidth
        loading={submitting}
        disabled={Boolean(confirmError) || showRulesError}
      >
        Reset Password
      </Button>
    </form>
  );
};
