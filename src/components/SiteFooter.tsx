import Link from "next/link";
import { site, socials } from "@/content/site";
import { FunFact } from "./FunFact";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <FunFact />
        <div className={styles.aside}>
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
          <p>{site.name} ©; designed and directed by me, built with Claude.</p>
        </div>
      </div>
    </footer>
  );
}
