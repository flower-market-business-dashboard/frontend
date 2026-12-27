import { useLocation, useNavigate, useSearchParams } from "react-router";
import { GoogleLoginButton, LoginForm } from "@/features/auth/login";
import { EXTERNAL_LINKS, ROUTES } from "@/shared/config";
import { cLoginPage as styles } from "@/shared/styles";
import { Alert, AuthTitle, BrandTitle, Divider, ExternalLink } from "@/shared/ui";
import { AuthLayout } from "@/widgets/AuthLayout";

/** Navigation state other screens may pass to /login. */
export interface LoginPageState {
  email?: string;
  passwordReset?: boolean;
}

export const LoginPage = () => {
  const navigate = useNavigate();
  const state = (useLocation().state ?? {}) as LoginPageState;
  // Backend redirects here with ?error=google when Google sign-in fails or is cancelled.
  const [searchParams] = useSearchParams();
  const googleFailed = searchParams.get("error") === "google";

  const goNext = () => navigate(ROUTES.selectRole, { replace: true });

  return (
    <AuthLayout withFooter>
      <div className={styles.stack}>
        <BrandTitle />
        <div className={styles.formBlock}>
          <AuthTitle>Log in</AuthTitle>

          {googleFailed && (
            <Alert variant="error" title="Google sign-in failed">
              Please try again or log in with your email and password.
            </Alert>
          )}

          {state.passwordReset && (
            <Alert variant="success" title="Success!">
              Your password was reset. You can log in using your new password.
            </Alert>
          )}

          <LoginForm
            defaultEmail={state.email}
            onSuccess={goNext}
            onForgotPassword={(email) => navigate(ROUTES.resetPassword, { state: { email } })}
          />

          {/* After a password reset the design shows only the email/password form */}
          {!state.passwordReset && (
            <>
              <Divider>or</Divider>
              <GoogleLoginButton />
              <p className={styles.signup}>
                Don't have an account?
                <ExternalLink href={EXTERNAL_LINKS.signUp}>Sign up</ExternalLink>
              </p>
            </>
          )}
        </div>
      </div>
    </AuthLayout>
  );
};
