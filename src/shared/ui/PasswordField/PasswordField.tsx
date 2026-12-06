import { forwardRef, useState } from "react";
import { EyeIcon, EyeOffIcon } from "../icons";
import { TextField, type TextFieldProps } from "../TextField/TextField";
import styles from "./PasswordField.module.css";

export const PasswordField = forwardRef<
  HTMLInputElement,
  Omit<TextFieldProps, "type" | "trailing">
>((props, ref) => {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      ref={ref}
      type={visible ? "text" : "password"}
      trailing={
        <button
          type="button"
          className={styles.toggle}
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeIcon /> : <EyeOffIcon />}
        </button>
      }
      {...props}
    />
  );
});

PasswordField.displayName = "PasswordField";
