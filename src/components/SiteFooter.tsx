import Link from "next/link";
import { site, socials } from "@/content/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.signature}>
          <span className={styles.name}>{site.name}</span>
          <span className={styles.note}>Built by hand. {site.builtYear}.</span>
        </div>
        <ul className={styles.links}>
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          {socials.map((social) => (
            <li key={social.label}>
              <a href={social.href} rel="me">
                {social.label}
              </a>
            </li>
          ))}
          <li>
            <Link href="/privacy_policy">Privacy Policy</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
