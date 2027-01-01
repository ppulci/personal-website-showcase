import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { about, hero, now, roles } from "@/content/home";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { formatDate, isoOrUndefined } from "@/lib/format";
import styles from "./page.module.css";

const nowColumns = [
  { label: "Working on", item: now.workingOn },
  { label: "Playing", item: now.playing },
  { label: "Reading", item: now.reading },
];

export default function HomePage() {
  const featured = projects.filter((project) => project.featured).slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroText}>
          <p className={styles.heroLabel}>
            {site.role} · {site.city}
          </p>
          <div className={styles.heroHeading}>
            <h1 className={styles.heroTitle}>
              {/* Keep hyphenated words on one line on narrow phones. */}
              {hero.headline.split(/(\S+-\S+)/).map((part, index) =>
                index % 2 ? (
                  <span key={index} className={styles.noBreak}>
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </h1>
            <p className={styles.heroAside}>{hero.aside}</p>
          </div>
          <p className="lead">{hero.intro}</p>
          <div className={styles.heroActions}>
            <Link href="/projects" className="button button-primary">
              See what I&apos;ve built
            </Link>
            <a href={site.resume} className={`link-strong ${styles.resumeLink}`}>
              Download résumé (PDF)
            </a>
          </div>
        </div>
        {hero.photo ? (
          <Image
            className={styles.photo}
            src={hero.photo.src}
            alt={hero.photo.alt}
            width={340}
            height={420}
            priority
          />
        ) : (
          <div className={`photo-placeholder ${styles.photo}`}>
            [Your photo here: a real one, not stock]
          </div>
        )}
      </section>

      {/* About */}
      <section aria-labelledby="about" className={`container section ${styles.about}`}>
        <h2 id="about" className={`h2 ${styles.aboutTitle}`}>
          A bit about me
        </h2>
        <div className={styles.aboutText}>
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Now: the one dark band on the page */}
      <section aria-labelledby="now" className={styles.band}>
        <div className={styles.bandInner}>
          <div className="section-head">
            <h2 id="now" className={`h2 ${styles.bandTitle}`}>
              Now
            </h2>
            <span className={styles.bandMeta}>
              Updated <time dateTime={isoOrUndefined(now.updated)}>{formatDate(now.updated)}</time>
            </span>
          </div>
          <div className={styles.bandColumns}>
            {nowColumns.map(({ label, item }) => (
              <div key={label} className={styles.bandColumn}>
                <h3 className={styles.bandLabel}>{label}</h3>
                <Image
                  className={styles.bandImage}
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  sizes="180px"
                />
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <Link href="/timeline" className={styles.bandLink}>
            See what&apos;s coming up next
          </Link>
        </div>
      </section>

      {/* Things I've built */}
      <section aria-labelledby="featured" className={`container section ${styles.stack}`}>
        <div className="section-head">
          <h2 id="featured" className="h2">
            Things I&apos;ve built
          </h2>
          <Link href="/projects" className={`link-strong ${styles.inlineLink}`}>
            All projects
          </Link>
        </div>
        <div className={styles.cards}>
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} headingLevel="h3" compact />
          ))}
        </div>
      </section>

      {/* Where I've worked */}
      <section aria-labelledby="experience" className={`container section ${styles.stack}`}>
        <h2 id="experience" className="h2">
          Where I&apos;ve worked
        </h2>
        <ul className={styles.roles}>
          {roles.map((role, index) => (
            <li key={`${role.company}-${index}`} className={styles.role}>
              <span className={styles.roleDates}>
                {formatDate(role.start)} to {role.end ? formatDate(role.end) : "Present"}
              </span>
              <div className={styles.roleDetails}>
                <h3 className={styles.roleCompany}>{role.company}</h3>
                <p className={styles.roleTitle}>{role.role}</p>
                <p className={styles.roleSummary}>{role.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
