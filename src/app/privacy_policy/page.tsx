import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/content/site";
import subpage from "../subpage.module.css";
import styles from "./privacy.module.css";

// Linked from the footer on every page.
// Keep this in step with what the site does: the contact form (contact/actions.ts, lib/mail.ts),
// browser storage (lib/theme.ts), hosting, and any analytics added later.

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What this site collects through its contact form, why, and how to have it deleted.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className={`container ${subpage.page}`}>
      <PageIntro
        label="Privacy policy"
        titleStart="What I collect, and "
        titleAccent="why"
        intro="The only information I ask for is what you type into the contact form. I use it to reply to you."
      />
      <p className="mono-meta">Effective [Date]</p>

      <div className={`prose ${styles.sections}`}>
        <section>
          <h2>Who runs this site</h2>
          <p>
            I&apos;m {site.name}, and this is my personal website. For anything about your information, use the{" "}
            <Link href="/contact">contact form</Link>.
          </p>
        </section>

        <section>
          <h2>What the contact form collects</h2>
          <p>
            Your name, your email address, and your message. I use them to read your message and reply, because you
            asked me to get in touch. You don&apos;t have to use the form, but I can&apos;t reply without an email
            address.
          </p>
        </section>

        <section>
          <h2>Who else handles it</h2>
          <p>
            [Email provider] delivers form messages to my inbox. Vercel hosts this site and processes technical
            details of each visit, such as your IP address, to serve the pages. These companies may process
            information in the United States or other countries. I don&apos;t sell your information or use it for
            advertising.
          </p>
        </section>

        <section>
          <h2>Cookies and tracking</h2>
          <p>
            This site sets no cookies and has no analytics, ads, or third-party trackers. Because nothing here tracks
            you across other websites, the site doesn&apos;t respond differently to &ldquo;Do Not Track&rdquo; signals.
            If you use the light and dark switch, your choice is saved in your own browser and isn&apos;t sent to me.
          </p>
        </section>

        <section>
          <h2>How long I keep it</h2>
          <p>I keep contact messages for [retention period], then delete them.</p>
        </section>

        <section>
          <h2>Your choices</h2>
          <p>
            Use the contact form to ask to see, correct, or delete the information you sent, or to object to how I use it. Depending on
            where you live, you may have other legal rights, including the right to complain to your local data
            protection authority.
          </p>
        </section>

        <section>
          <h2>Changes</h2>
          <p>If this policy changes, I&apos;ll post the new version here and update the date at the top.</p>
        </section>
      </div>
    </div>
  );
}
