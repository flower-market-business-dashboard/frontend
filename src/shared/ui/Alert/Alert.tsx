import type { ReactNode } from "react";
import { cn } from "@/shared/lib";
import { cAlert as styles } from "@/shared/styles";
import { AlertCircleIcon, CheckIcon } from "../icons";

interface AlertProps {
  variant?: "success" | "error";
  title?: string;
  children?: ReactNode;
  footnote?: ReactNode;
  className?: string;
}

export const Alert = ({
  variant = "success",
  title,
  children,
  footnote,
  className,
}: AlertProps) => (
  <div className={cn(styles.alert, styles[variant], className)} role="status">
    <span className={styles.icon}>
      {variant === "success" ? <CheckIcon /> : <AlertCircleIcon />}
    </span>
    <div>
      {title && <p className={styles.title}>{title}</p>}
      {children && <p className={styles.body}>{children}</p>}
      {footnote && <p className={styles.footnote}>{footnote}</p>}
    </div>
  </div>
);
