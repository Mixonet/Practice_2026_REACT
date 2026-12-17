import { assetUrl } from '../api/client';
import { fetchProfile } from '../api/endpoints';
import { ErrorMessage } from '../components/ErrorMessage';
import { Loader } from '../components/Loader';
import { PageShell } from '../components/PageShell';
import { Widget } from '../components/Widget';
import { useRequest } from '../hooks/useRequest';
import styles from './HomePage.module.css';

const PAGE_TITLE = 'Миша-Мерион-Миксон';

export function HomePage() {
  const { state, reload } = useRequest(fetchProfile);

  if (state.status === 'error') {
    return (
      <PageShell title={PAGE_TITLE}>
        <Widget>
          <ErrorMessage message={state.error} onRetry={reload} />
        </Widget>
      </PageShell>
    );
  }

  if (state.status !== 'success') {
    return (
      <PageShell title={PAGE_TITLE}>
        <Widget>
          <Loader />
        </Widget>
      </PageShell>
    );
  }

  const profile = state.data;

  return (
    <PageShell title={PAGE_TITLE} background={profile.background} banner={profile.banner}>
      <Widget>
        <img src={assetUrl(profile.avatar)} alt="Это я" className={styles.avatar} />
        <h1 className={styles.title}>{profile.title}</h1>
      </Widget>
      <Widget>
        <h1 className={styles.title}>О себе</h1>
        {profile.about.map((paragraph) => (
          <p key={paragraph} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}
      </Widget>
    </PageShell>
  );
}