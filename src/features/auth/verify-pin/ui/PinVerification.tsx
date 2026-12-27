import { useCallback, useRef, useState } from "react";
import { employeesApi, isApiError } from "@/shared/api";
import { EXTERNAL_LINKS } from "@/shared/config";
import { cPinVerification as styles } from "@/shared/styles";
import { ExternalLink, PinDots, PinKeypad, Spinner } from "@/shared/ui";
import { attemptsLeftText, PIN_LENGTH } from "../model/constants";

interface PinVerificationProps {
  employeeId: string;
  /** Highest role: blocked owners are sent to Support, others to the director. */
  isOwner: boolean;
  initiallyBlocked?: boolean;
  onSuccess: () => void;
}

type Status =
  | { type: "idle" }
  | { type: "checking" }
  | { type: "invalid"; attemptsLeft: number }
  | { type: "blocked" }
  | { type: "error"; message: string };

export const PinVerification = ({
  employeeId,
  isOwner,
  initiallyBlocked,
  onSuccess,
}: PinVerificationProps) => {
  const [pin, setPinState] = useState("");
  const pinRef = useRef("");
  const setPin = useCallback((value: string) => {
    pinRef.current = value;
    setPinState(value);
  }, []);
  const [status, setStatus] = useState<Status>(
    initiallyBlocked ? { type: "blocked" } : { type: "idle" },
  );
  const [shakeKey, setShakeKey] = useState(0);
  const busy = useRef(false);

  const verify = useCallback(
    async (value: string) => {
      busy.current = true;
      setStatus({ type: "checking" });
      try {
        const result = await employeesApi.verifyPin({ employeeId, pin: value });
        if (result.status === "success") {
          onSuccess();
          return;
        }
        setPin("");
        setShakeKey((k) => k + 1);
        setStatus(
          result.status === "blocked"
            ? { type: "blocked" }
            : { type: "invalid", attemptsLeft: result.attemptsLeft },
        );
      } catch (error) {
        setPin("");
        setStatus({
          type: "error",
          message: isApiError(error) ? error.message : "Something went wrong. Please try again",
        });
      } finally {
        busy.current = false;
      }
    },
    [employeeId, onSuccess, setPin],
  );

  const addDigit = useCallback(
    (digit: string) => {
      const prev = pinRef.current;
      if (busy.current || prev.length >= PIN_LENGTH) return;
      const next = prev + digit;
      setPin(next);
      if (next.length === PIN_LENGTH) void verify(next);
    },
    [verify, setPin],
  );

  const backspace = useCallback(() => {
    if (!busy.current) setPin(pinRef.current.slice(0, -1));
  }, [setPin]);
  const clear = useCallback(() => {
    if (!busy.current) setPin("");
  }, [setPin]);

  if (status.type === "blocked") {
    return (
      <div className={styles.root}>
        <PinDots length={PIN_LENGTH} filled={PIN_LENGTH} variant="error" shakeKey={shakeKey} />
        <p className={styles.message} role="alert">
          {isOwner ? (
            <>
              Your access has been blocked.
              <br />
              Please contact <ExternalLink href={EXTERNAL_LINKS.support}>our Support</ExternalLink>
            </>
          ) : (
            <>
              Your access has been blocked. Please
              <br />
              contact the director to obtain new access.
            </>
          )}
        </p>
      </div>
    );
  }

  const showError = status.type === "invalid" && pin.length === 0;

  return (
    <div className={styles.root}>
      <PinDots
        length={PIN_LENGTH}
        filled={pin.length}
        variant={showError ? "error" : "default"}
        shakeKey={shakeKey}
      />
      <p className={styles.message} role={status.type === "invalid" ? "alert" : undefined}>
        {status.type === "invalid" && attemptsLeftText(status.attemptsLeft)}
        {status.type === "error" && status.message}
        {status.type === "checking" && (
          <span className={styles.status}>
            <Spinner size={12} label="Checking PIN" />
          </span>
        )}
      </p>
      <div className={styles.keypad}>
        <PinKeypad
          onDigit={addDigit}
          onBackspace={backspace}
          onClear={clear}
          disabled={status.type === "checking"}
        />
      </div>
    </div>
  );
};
