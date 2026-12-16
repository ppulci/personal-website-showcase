import Link from "next/link";
import { site } from "@/content/site";
import { SiteNav } from "./SiteNav";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.name}>
          {site.name}
        </Link>
        <SiteNav themeToggle={<ThemeToggle />} />
      </div>
    </header>
  );
}
