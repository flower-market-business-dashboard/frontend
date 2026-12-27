import { cSpinner as styles } from "@/shared/styles";

export const Spinner = ({ size = 16, label = "Loading" }: { size?: number; label?: string }) => (
  <svg
    className={styles.spinner}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    role="img"
    aria-label={label}
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
  >
    {Array.from({ length: 8 }, (_, i) => (
      <line
        key={i}
        x1="12"
        y1="3"
        x2="12"
        y2="7"
        opacity={(i + 1) / 8}
        transform={`rotate(${i * 45} 12 12)`}
      />
    ))}
  </svg>
);

export const FullScreenLoader = () => (
  <div className={styles.fullScreen}>
    <Spinner size={20} />
  </div>
);
