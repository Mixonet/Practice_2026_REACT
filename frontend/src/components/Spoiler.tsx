import { useState } from 'react';
import styles from './Spoiler.module.css';

interface SpoilerProps {
  title: string;
  text: string;
}

export function Spoiler({ title, text }: SpoilerProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.spoiler}>
      <button
        type="button"
        className={styles.header}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span>{title}</span>
        <span>{open ? '−' : '+'}</span>
      </button>
      {open && <p className={styles.text}>{text}</p>}
    </div>
  );
}