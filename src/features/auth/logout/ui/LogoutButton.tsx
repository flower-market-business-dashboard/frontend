import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { sessionModel } from "@/entities/session";
import { authApi } from "@/shared/api";
import { ROUTES } from "@/shared/config";
import { cn } from "@/shared/lib";
import { cLogoutButton as styles } from "@/shared/styles";
import { ExitIcon } from "@/shared/ui";

interface LogoutButtonProps {
  children?: ReactNode;
  withIcon?: boolean;
  className?: string;
}

export const LogoutButton = ({
  children = "Exit",
  withIcon = true,
  className,
}: LogoutButtonProps) => {
  const navigate = useNavigate();

  const handleClick = async () => {
    await authApi.logout();
    sessionModel.signOut();
    void navigate(ROUTES.login, { replace: true });
  };

  return (
    <button type="button" className={cn(styles.button, className)} onClick={handleClick}>
      {withIcon && <ExitIcon />}
      {children}
    </button>
  );
};
