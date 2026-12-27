import { useLocation, useNavigate, useSearchParams } from "react-router";
import { RequestResetForm, SetNewPasswordForm } from "@/features/auth/reset-password";
import { EXTERNAL_LINKS, ROUTES } from "@/shared/config";
import { cResetPasswordPage as styles } from "@/shared/styles";
import { AuthDescription, AuthTitle, ExternalLink } from "@/shared/ui";
import { AuthLayout } from "@/widgets/AuthLayout";

/**
 * /reset-password            -> step 1: request a reset link (email prefilled from Login)
 * /reset-password?token=...  -> step 2: set a new password (link from the email)
 */
export const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();
  const prefillEmail = (useLocation().state as { email?: string } | null)?.email;

  return (
    <AuthLayout>
      <div className={styles.stack}>
        <AuthTitle centered>Reset your password</AuthTitle>

        {token ? (
          <>
            <AuthDescription>
              Almost done. Enter your new password, and you're good to go
            </AuthDescription>
            <SetNewPasswordForm
              token={token}
              onSuccess={(email) =>
                navigate(ROUTES.login, { replace: true, state: { email, passwordReset: true } })
              }
            />
          </>
        ) : (
          <>
            <AuthDescription>
              Fear not. We'll email you instructions to reset your password. If you don't have
              access to your email anymore, you can try{" "}
              <ExternalLink href={EXTERNAL_LINKS.accountRecovery}>account recovery.</ExternalLink>
            </AuthDescription>
            <RequestResetForm defaultEmail={prefillEmail} />
          </>
        )}
      </div>
    </AuthLayout>
  );
};
