import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { assetUrl } from '../api/client';
import { ErrorMessage } from '../components/ErrorMessage';
import { Loader } from '../components/Loader';
import { PageShell } from '../components/PageShell';
import { Widget } from '../components/Widget';
import { useProjectsStore } from '../store/projectsStore';
import type { Project, RequestState } from '../types';
import { NotFoundPage } from './NotFoundPage';
import styles from './ProjectPage.module.css';

const IDLE: RequestState<Project> = { status: 'idle' };

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const stored = useProjectsStore((store) => (slug ? store.details[slug] : undefined));
  const loadProject = useProjectsStore((store) => store.loadProject);
  const state: RequestState<Project> = stored ?? IDLE;

  useEffect(() => {
    if (slug) {
      void loadProject(slug);
    }
  }, [slug, loadProject]);

  if (!slug) {
    return <NotFoundPage />;
  }

  if (state.status === 'error') {
    // Бэкенд ответил, что такого проекта нет: показываем страницу 404
    if (state.code === 404) {
      return <NotFoundPage />;
    }
    return (
      <PageShell title="Ошибка">
        <Widget>
          <ErrorMessage message={state.error} onRetry={() => void loadProject(slug)} />
        </Widget>
      </PageShell>
    );
  }

  if (state.status !== 'success') {
    return (
      <PageShell title="Загрузка...">
        <Widget>
          <Loader text="Загружаю проект..." />
        </Widget>
      </PageShell>
    );
  }

  const project = state.data;

  return (
    <PageShell title={project.title} background={project.background} banner={project.banner}>
      <Widget>
        <img src={assetUrl(project.image)} alt={project.title} className={styles.image} />
        <h1 className={styles.title}>{project.title}</h1>
        <p className={styles.label}>Описание:</p>
        <p className={styles.description}>{project.description}</p>
        <p className={styles.label}>Год основания: {project.since_year}</p>
        <ul className={styles.links}>
          {project.links.map((link) => (
            <li key={link.url}>
              <a href={link.url} target="_blank" rel="noopener noreferrer" className={styles.link}>
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      </Widget>
    </PageShell>
  );
}