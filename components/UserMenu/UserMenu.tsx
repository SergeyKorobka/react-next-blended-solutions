import Link from "next/link";
import { logoutAction } from "@/actions/auth";
import { getCurrentUser } from "@/services/users";
import styles from "./UserMenu.module.css";

export async function UserMenu() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className={styles.menu}>
        <Link className="button" href="/login">
          Увійти
        </Link>
        <Link className="button buttonPrimary" href="/register">
          Реєстрація
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.menu}>
      <span className={styles.email}>{user.email}</span>
      <form action={logoutAction}>
        <button className="button" type="submit">
          Вийти
        </button>
      </form>
    </div>
  );
}
