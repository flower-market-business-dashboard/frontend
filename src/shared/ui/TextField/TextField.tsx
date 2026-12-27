import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/shared/lib";
import { cTextField as styles } from "@/shared/styles";
import { AlertCircleIcon, CheckCircleIcon } from "../icons";

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  /** Error text under the field. Turns the border red and shows the alert icon. */
  error?: string;
  /** Helper text under the field (hidden while `error` is shown). */
  hint?: string;
  /** Paints the hint red without replacing it (e.g. password rules not met). */
  hintInvalid?: boolean;
  /** Shows the green check icon. */
  success?: boolean;
  /** Icon / button at the right side of the input (used when no error/success). */
  trailing?: ReactNode;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      error,
      hint,
      hintInvalid,
      success,
      trailing,
      className,
      id,
      placeholder = " ",
      ...props
    },
    ref,
  ) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    const messageId = `${inputId}-message`;
    const message = error ?? hint;

    let trailingNode = trailing;
    if (error) trailingNode = <AlertCircleIcon />;
    else if (success) trailingNode = <CheckCircleIcon />;

    return (
      <div
        className={cn(
          styles.field,
          error && styles.invalid,
          success && !error && styles.success,
          className,
        )}
      >
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
        <div className={styles.control}>
          <input
            ref={ref}
            id={inputId}
            className={styles.input}
            placeholder={placeholder}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={message ? messageId : undefined}
            {...props}
          />
          {trailingNode && <span className={styles.trailing}>{trailingNode}</span>}
        </div>
        {message && (
          <p
            id={messageId}
            className={cn(styles.message, (error || hintInvalid) && styles.messageError)}
            role={error ? "alert" : undefined}
          >
            {message}
          </p>
        )}
      </div>
    );
  },
);

TextField.displayName = "TextField";
