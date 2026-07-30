import { site } from "@/lib/content";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          © {new Date().getFullYear()} {site.name}. Built with passion and code.
        </p>
        <a href="#home" className={styles.top}>
          Back to top
        </a>
      </div>
    </footer>
  );
}
