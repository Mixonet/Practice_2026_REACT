import { Link } from 'react-router-dom';
import { assetUrl } from '../api/client';
import { PageShell } from '../components/PageShell';
import { Widget } from '../components/Widget';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <PageShell title="Страница не найдена">
      <Widget>
        <img src={assetUrl('/static/images/404.png')} alt="Ошибка 404" className={styles.image} />
        <h1 className={styles.title}>
          Ысь! Ходють тут всякие, ать низзя! Страница не найдена!
        </h1>
        <Link to="/" className={styles.link}>
          Вернуться на главную
        </Link>
      </Widget>
    </PageShell>
  );
}