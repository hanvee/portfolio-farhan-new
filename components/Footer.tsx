import { site } from "@/lib/content";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} {site.name}</span>
      <a href={`mailto:${site.email}`}>{site.email}</a>
    </footer>
  );
}
