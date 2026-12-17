import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useProjectsStore } from '../store/projectsStore';
import styles from './NavBar.module.css';

function linkClass({ isActive }: { isActive: boolean }): string {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export function NavBar() {
  const list = useProjectsStore((state) => state.list);
  const loadList = useProjectsStore((state) => state.loadList);
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    void loadList();
  }, [loadList]);

  return (
    <nav className={styles.nav}>
      <NavLink to="/" end className={linkClass}>
        Главная
      </NavLink>

      {(list.status === 'idle' || list.status === 'loading') && (
        <span className={styles.note}>Загрузка проектов...</span>
      )}
      {list.status === 'error' && (
        <button type="button" className={styles.button} onClick={() => void loadList()}>
          Проекты не загрузились. Повторить
        </button>
      )}
      {list.status === 'success' &&
        list.data.map((project) => (
          <NavLink key={project.slug} to={`/projects/${project.slug}`} className={linkClass}>
            {project.title}
          </NavLink>
        ))}

      {token ? (
        <>
          <NavLink to="/bonus" className={linkClass}>
            Бонус
          </NavLink>
          <button type="button" className={styles.button} onClick={logout}>
            Выйти{user ? ` (${user.display_name})` : ''}
          </button>
        </>
      ) : (
        <NavLink to="/login" className={linkClass}>
          Войти
        </NavLink>
      )}
    </nav>
  );
}