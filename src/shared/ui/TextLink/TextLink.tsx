import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { Link, type LinkProps } from "react-router";
import { cn } from "@/shared/lib";
import { cTextLink as styles } from "@/shared/styles";

type Size = "small" | "medium" | "inherit";

const classes = (size: Size, className?: string) =>
  cn(styles.link, size !== "inherit" && styles[size], className);

/** Internal navigation link (react-router). */
export const TextLink = ({
  size = "inherit",
  className,
  ...props
}: LinkProps & { size?: Size }) => <Link className={classes(size, className)} {...props} />;

/** External / placeholder link. */
export const ExternalLink = ({
  size = "inherit",
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { size?: Size }) => (
  <a className={classes(size, className)} {...props} />
);

/** Button that looks like a link (actions, not navigation). */
export const LinkButton = ({
  size = "inherit",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { size?: Size }) => (
  <button type={type} className={classes(size, className)} {...props} />
);
