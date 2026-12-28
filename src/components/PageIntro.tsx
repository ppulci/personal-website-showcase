import styles from "./PageIntro.module.css";

type Props = {
  label: string;
  /** Headline text before the italic accent word. */
  titleStart: string;
  /** The one italic, accent-colored word or phrase. */
  titleAccent: string;
  titleEnd?: string;
  intro: string;
  /** Shows the intro as a small italic aside instead of a lead paragraph. */
  introAside?: boolean;
};

/** Every page opens with a mono label, a serif headline with one italic accent, and a line of intro. */
export function PageIntro({ label, titleStart, titleAccent, titleEnd, intro, introAside = false }: Props) {
  return (
    <div className={styles.intro}>
      <p className={styles.label}>{label}</p>
      <h1 className={styles.title}>
        {titleStart}
        <em>{titleAccent}</em>
        {titleEnd}
      </h1>
      <p className={introAside ? styles.aside : "lead"}>{intro}</p>
    </div>
  );
}
