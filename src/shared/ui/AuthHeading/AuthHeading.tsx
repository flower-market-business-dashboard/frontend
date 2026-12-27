import type { ReactNode } from "react";
import { cn } from "@/shared/lib";
import { cAuthHeading as styles } from "@/shared/styles";

export const AuthTitle = ({ children, centered }: { children: ReactNode; centered?: boolean }) => (
  <h1 className={cn(styles.title, centered && styles.titleCentered)}>{children}</h1>
);

export const AuthDescription = ({ children }: { children: ReactNode }) => (
  <p className={styles.description}>{children}</p>
);
