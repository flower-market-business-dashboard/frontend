import { useState } from "react";
import { authApi } from "@/shared/api";
import { cAuthForm as styles } from "@/shared/styles";
import { Button, GoogleIcon } from "@/shared/ui";

/**
 * Sign in / sign up with Google. Full-page redirect handled by the backend:
 * /api/auth/google -> Google -> /api/auth/google/callback -> /select-role (cookies set).
 */
export const GoogleLoginButton = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  const handleClick = async () => {
    setLoading(true);
    setError(undefined);
    try {
      const { enabled } = await authApi.googleStatus();
      if (enabled) {
        window.location.assign(authApi.googleSignInUrl);
        return; // keep the spinner while the browser leaves
      }
      setError("Google sign-in isn't available yet");
    } catch {
      setError("Can't reach the server. Please try again");
    }
    setLoading(false);
  };

  return (
    <div className={styles.form}>
      <Button
        variant="secondary"
        fullWidth
        loading={loading}
        icon={<GoogleIcon />}
        onClick={handleClick}
      >
        Continue with Google
      </Button>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
