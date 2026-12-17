import type { ReactNode } from 'react';
import styles from './Widget.module.css';

interface WidgetProps {
  children: ReactNode;
}

export function Widget({ children }: WidgetProps) {
  return <section className={styles.widget}>{children}</section>;
}