import styles from './Loader.module.css';

interface LoaderProps {
  text?: string;
}

export function Loader({ text = 'Загрузка...' }: LoaderProps) {
  return (
    <div className={styles.loader} role="status">
      <div className={styles.spinner} />
      <p>{text}</p>
    </div>
  );
}