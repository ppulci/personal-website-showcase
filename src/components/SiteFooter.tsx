import Link from "next/link";
import { socials } from "@/content/site";
import { FunFact } from "./FunFact";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <FunFact className={styles.fact} />
        <ul className={styles.links}>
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
