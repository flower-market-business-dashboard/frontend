import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const base = ({ size = 16, ...props }: IconProps): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  ...props,
});

export const MailIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <path d="m3.5 6 8.5 7 8.5-7M3.5 18.5l6.5-6M20.5 18.5l-6.5-6" />
  </svg>
);

export const EyeIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const EyeOffIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-2.6 3.5M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.8 9.8 0 0 0 5.4-1.6" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18" />
  </svg>
);

export const AlertCircleIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5M12 16.5h.01" />
  </svg>
);

export const CheckCircleIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8 12.5 2.6 2.5L16 9.5" />
  </svg>
);

export const CheckIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m3 13 5.5 5L21 5.5" />
  </svg>
);

export const ArrowLeftIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20 12H4M10 6l-6 6 6 6" />
  </svg>
);

export const ExitIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M10 4H5v16h5M14 12h7M18 8.5l3.5 3.5-3.5 3.5" />
  </svg>
);

export const SmileIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01" />
  </svg>
);

export const BackspaceIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M8.5 5H20a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H8.5L3 12l5.5-7Z" />
    <path d="m11 9.5 5 5M16 9.5l-5 5" />
  </svg>
);

export const GoogleIcon = ({ size = 16, ...props }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden {...props}>
    <path
      fill="#FFC107"
      d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5Z"
    />
    <path
      fill="#FF3D00"
      d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7Z"
    />
    <path
      fill="#4CAF50"
      d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44Z"
    />
    <path
      fill="#1976D2"
      d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5Z"
    />
  </svg>
);

export const ChevronDownIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const ChevronRightIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const ArrowUpIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 20V4M6 10l6-6 6 6" />
  </svg>
);

export const ArrowDownIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 4v16M6 14l6 6 6-6" />
  </svg>
);

export const ArrowRightIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

/** Bold diagonal arrow: card drill-down. */
export const ArrowUpRightIcon = (p: IconProps) => (
  <svg {...base({ strokeWidth: 3.6, strokeLinecap: "butt", strokeLinejoin: "miter", ...p })}>
    <path d="M5 19 18 6M7 5.5h11.5V17" />
  </svg>
);

/* Sidebar */

export const ChartLineIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M2 3v18h20M4 17l5-6 4 3.5L20.5 6M15.5 6h5v5" />
  </svg>
);

export const SalesIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M1.5 13.5h4v8h-4zM5.5 14.5c2-1.6 4.6-1.6 6.4 0h2.6a1.7 1.7 0 0 1 0 3.4H10M16 16.6l4.6-1.9c1.8-.7 2.6 1.4 1 2.3L15 20.6c-.6.3-1.2.4-1.9.4H5.5" />
    <circle cx="16" cy="5" r="2.8" />
    <circle cx="19.8" cy="8.6" r="2.8" />
  </svg>
);

export const TulipIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 17c-5 0-8-3.6-8-8V4.5c2.2 0 3.8 1 5 2.5M12 17c5 0 8-3.6 8-8V4.5c-2.2 0-3.8 1-5 2.5" />
    <path d="M12 17c-2.6-2-3.8-4.6-3.8-7.4S9.6 4 12 2c2.4 2 3.8 4.8 3.8 7.6S14.6 15 12 17ZM12 17v5M7.5 20c1.8 0 3.4.7 4.5 2 1.1-1.3 2.7-2 4.5-2" />
  </svg>
);

export const CoinsIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <ellipse cx="9" cy="6.5" rx="7.5" ry="3.5" />
    <path d="M1.5 6.5v4c0 1.7 2.6 3.2 6 3.5M16.5 6.5v2.3M7.5 13.5v4c0 1.9 3.4 3.5 7.5 3.5s7.5-1.6 7.5-3.5v-5" />
    <ellipse cx="15" cy="12.5" rx="7.5" ry="3.5" />
  </svg>
);

export const TeamIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12.5" r="3.5" />
    <path d="M6.5 21c.6-2.9 2.7-5 5.5-5s4.9 2.1 5.5 5M8 8.5A3 3 0 1 0 4.3 9.7C2.7 10.4 1.5 11.8 1 13.5M16 8.5a3 3 0 1 1 3.7 1.2c1.6.7 2.8 2.1 3.3 3.8" />
  </svg>
);

export const LayersIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m12 2 10 5.5L12 13 2 7.5 12 2ZM2 12l10 5.5L22 12M2 16.5 12 22l10-5.5" />
  </svg>
);

export const SettingsIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="3.5" />
    <path d="M9.7 2.5h4.6l.9 2.8 1.9 1.1 2.9-.6 2.3 4-2 2.2 2 2.2-2.3 4-2.9-.6-1.9 1.1-.9 2.8H9.7l-.9-2.8-1.9-1.1-2.9.6-2.3-4 2-2.2-2-2.2 2.3-4 2.9.6 1.9-1.1.9-2.8Z" />
  </svg>
);
