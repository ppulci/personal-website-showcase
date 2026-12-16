import styles from "./FilterPills.module.css";

type Props<T extends string> = {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
};

/**
 * One-at-a-time filter. Each pill is a toggle button with aria-pressed, so the active
 * state is announced and shown by fill, not by color alone.
 */
export function FilterPills<T extends string>({ label, options, value, onChange }: Props<T>) {
  return (
    <div role="group" aria-label={label} className={styles.pills}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={styles.pill}
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
