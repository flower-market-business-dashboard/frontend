import { useId, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { cn } from "@/shared/lib";
import { cSidebar as styles } from "@/shared/styles";
import { ChevronDownIcon } from "@/shared/ui";
import type { NavItem } from "../model/navigation";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(styles.link, isActive && styles.active);

export const NavGroup = ({ item }: { item: NavItem }) => {
  const { pathname } = useLocation();
  // Collapsed by default; the group with the current page starts open.
  const [open, setOpen] = useState(() =>
    Boolean(item.children?.some((child) => pathname.startsWith(child.to))),
  );
  const listId = useId();
  const Icon = item.icon;

  if (!item.children) {
    return (
      <li>
        <NavLink to={item.to ?? "#"} end className={linkClass}>
          <Icon size={17} className={styles.icon} />
          {item.label}
        </NavLink>
      </li>
    );
  }

  return (
    <li>
      <button
        type="button"
        className={styles.groupToggle}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon size={17} className={styles.icon} />
        {item.label}
        <ChevronDownIcon size={14} className={cn(styles.toggleIcon, !open && styles.collapsed)} />
      </button>
      {open && (
        <ul id={listId} className={styles.subList}>
          {item.children.map((child) => (
            <li key={child.to}>
              <NavLink
                to={child.to}
                className={({ isActive }) => cn(styles.subLink, isActive && styles.subLinkActive)}
              >
                {child.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};
