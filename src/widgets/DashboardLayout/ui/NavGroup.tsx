import { useId, useState } from "react";
import { NavLink } from "react-router";
import { cn } from "@/shared/lib";
import { ChevronDownIcon } from "@/shared/ui";
import type { NavItem } from "../model/navigation";
import styles from "./Sidebar.module.css";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(styles.link, isActive && styles.active);

export const NavGroup = ({ item }: { item: NavItem }) => {
  const [open, setOpen] = useState(true);
  const listId = useId();

  if (!item.children) {
    return (
      <li>
        <NavLink to={item.to ?? "#"} end className={linkClass}>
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
        {item.label}
        <ChevronDownIcon size={14} className={cn(styles.toggleIcon, !open && styles.collapsed)} />
      </button>
      {open && (
        <ul id={listId} className={styles.subList}>
          {item.children.map((child) => (
            <li key={child.to}>
              <NavLink
                to={child.to}
                className={({ isActive }) => cn(linkClass({ isActive }), styles.subLink)}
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
