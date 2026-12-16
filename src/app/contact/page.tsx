import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { site, socials } from "@/content/site";
import { ContactForm } from "./ContactForm";
import subpage from "../subpage.module.css";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "[One line for search results: what's on this page.]",
};

export default function ContactPage() {
  return (
    <div className={`container ${subpage.page} ${styles.page}`}>
      <PageIntro
        label="Contact"
        titleStart="Let's "
        titleAccent="talk"
        intro="[A friendly line: what you're open to, and how quickly you usually reply.]"
      />

      {/* Source order is the mobile order: email card, form, résumé, socials. Desktop moves the form left. */}
      <div className={styles.layout}>
        <section aria-labelledby="email-card" className={styles.emailCard}>
          <h2 id="email-card" className={styles.sideTitle}>
            Prefer email?
          </h2>
          <a href={`mailto:${site.email}`} className={styles.emailLink}>
            {site.email}
          </a>
          <p className={styles.muted}>[Email is the best way to reach me. I read everything.]</p>
        </section>

        <section aria-label="Send a message" className={styles.formColumn}>
          <ContactForm />
        </section>

        <section aria-labelledby="resume" className={styles.resume}>
          <h2 id="resume" className={styles.sideTitle}>
            Résumé
          </h2>
          <a href={site.resume} className="button button-outline">
            Download résumé (PDF)
          </a>
        </section>

        <section aria-labelledby="elsewhere" className={styles.elsewhere}>
          <h2 id="elsewhere" className={styles.sideTitle}>
            Elsewhere
          </h2>
          <ul>
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} rel="me" className={styles.socialLink}>
                  {social.label}: {social.handle}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
