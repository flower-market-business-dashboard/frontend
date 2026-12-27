import { useEffect, type ReactNode } from "react";
import { cn } from "@/shared/lib";
import { cPinCode as styles } from "@/shared/styles";
import { BackspaceIcon } from "../icons";

interface PinDotsProps {
  length: number;
  filled: number;
  variant?: "default" | "error";
  /** Change this key to replay the shake animation. */
  shakeKey?: number;
}

export const PinDots = ({ length, filled, variant = "default", shakeKey }: PinDotsProps) => (
  <ul
    key={shakeKey}
    className={cn(
      styles.dots,
      variant === "error" && styles.error,
      Boolean(shakeKey) && styles.shake,
    )}
    aria-label={`${filled} of ${length} digits entered`}
  >
    {Array.from({ length }, (_, i) => (
      <li key={i} className={cn(styles.dot, i < filled && styles.filled)} />
    ))}
  </ul>
);

interface PinKeypadProps {
  onDigit: (digit: string) => void;
  onClear: () => void;
  onBackspace: () => void;
  disabled?: boolean;
}

const PinKey = ({
  children,
  ...props
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  "aria-label"?: string;
}) => (
  <button type="button" className={styles.key} {...props}>
    {children}
  </button>
);

const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export const PinKeypad = ({ onDigit, onClear, onBackspace, disabled }: PinKeypadProps) => {
  // Physical keyboard support: 0-9, Backspace, Escape / Delete = clear
  useEffect(() => {
    if (disabled) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (/^\d$/.test(event.key)) onDigit(event.key);
      else if (event.key === "Backspace") onBackspace();
      else if (event.key === "Escape" || event.key === "Delete") onClear();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [disabled, onDigit, onBackspace, onClear]);

  return (
    <div className={styles.keypad}>
      {DIGITS.map((d) => (
        <PinKey key={d} onClick={() => onDigit(d)} disabled={disabled}>
          {d}
        </PinKey>
      ))}
      <PinKey onClick={onClear} disabled={disabled} aria-label="Clear">
        C
      </PinKey>
      <PinKey onClick={() => onDigit("0")} disabled={disabled}>
        0
      </PinKey>
      <PinKey onClick={onBackspace} disabled={disabled} aria-label="Delete last digit">
        <BackspaceIcon />
      </PinKey>
    </div>
  );
};
