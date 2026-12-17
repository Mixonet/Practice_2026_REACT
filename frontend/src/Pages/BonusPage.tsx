import { fetchInterviews } from '../api/endpoints';
import { ErrorMessage } from '../components/ErrorMessage';
import { Loader } from '../components/Loader';
import { PageShell } from '../components/PageShell';
import { Spoiler } from '../components/Spoiler';
import { Widget } from '../components/Widget';
import { useRequest } from '../hooks/useRequest';
import styles from './BonusPage.module.css';

export function BonusPage() {
  const { state, reload } = useRequest(fetchInterviews);

  return (
    <PageShell title="Бонус" background="/static/images/bg4.png">
      <Widget>
        <h1 className={styles.title}>Бонус</h1>
        <p className={styles.subtitle}>Небольшие интервью. Нажмите на заголовок, чтобы раскрыть.</p>

        {state.status === 'error' && <ErrorMessage message={state.error} onRetry={reload} />}
        {(state.status === 'idle' || state.status === 'loading') && (
          <Loader text="Загружаю интервью..." />
        )}
        {state.status === 'success' &&
          state.data.map((interview) => (
            <Spoiler key={interview.id} title={interview.title} text={interview.text} />
          ))}
      </Widget>
    </PageShell>
  );
}