import { useEmployee } from "@/entities/employee";
import { useActiveEmployeeId } from "@/entities/session";
import { LogoutButton } from "@/features/auth/logout";
import { ROUTES } from "@/shared/config";
import { TextLink } from "@/shared/ui";
import { NAVIGATION } from "../model/navigation";
import { NavGroup } from "./NavGroup";
import styles from "./Sidebar.module.css";

const CurrentEmployee = ({ id }: { id: string }) => {
  const employee = useEmployee(id);
  if (employee.status !== "success") return null;
  return (
    <div className={styles.employee}>
      <p className={styles.employeeName}>{employee.data.name}</p>
      <p className={styles.employeeRole}>{employee.data.role}</p>
    </div>
  );
};

export const Sidebar = () => {
  const employeeId = useActiveEmployeeId();

  return (
    <aside className={styles.sidebar}>
      <p className={styles.brand}>Stem Line</p>

      <nav className={styles.nav} aria-label="Main">
        {NAVIGATION.map((section) => (
          <div key={section.title} className={styles.section}>
            <p className={styles.sectionTitle}>{section.title}</p>
            <ul className={styles.list}>
              {section.items.map((item) => (
                <NavGroup key={item.label} item={item} />
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <footer className={styles.footer}>
        {employeeId && <CurrentEmployee id={employeeId} />}
        <TextLink to={ROUTES.selectRole} className={styles.footerLink}>
          Switch user
        </TextLink>
        <LogoutButton withIcon={false} className={styles.footerLink}>
          Sign out
        </LogoutButton>
      </footer>
    </aside>
  );
};
