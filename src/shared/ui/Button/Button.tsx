import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib";
import { cButton as styles } from "@/shared/styles";
import { Spinner } from "../Spinner/Spinner";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  loading?: boolean;
  icon?: ReactNode;
}

export const Button = ({
  variant = "primary",
  fullWidth,
  loading,
  icon,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) => (
  <button
    type={type}
    className={cn(
      styles.button,
      variant === "secondary" && styles.secondary,
      fullWidth && styles.fullWidth,
      className,
    )}
    disabled={disabled || loading}
    aria-busy={loading || undefined}
    {...props}
  >
    {loading ? <Spinner size={14} /> : icon}
    {children}
  </button>
);
