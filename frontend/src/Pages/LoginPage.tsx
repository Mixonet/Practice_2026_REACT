import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { toErrorState } from '../api/client';
import { PageShell } from '../components/PageShell';
import { Widget } from '../components/Widget';
import { useAuthStore } from '../store/authStore';
import type { RequestState } from '../types';
import styles from './LoginPage.module.css';

interface LocationState {
  from?: string;
}

interface FormErrors {
  username?: string;
  password?: string;
}

// Правила совпадают с LoginRequest на бэкенде
function validate(username: string, password: string): FormErrors {
  const errors: FormErrors = {};
  const name = username.trim();

  if (name.length < 3) {
    errors.username = 'Логин должен быть не короче 3 символов';
  } else if (name.length > 30) {
    errors.username = 'Логин должен быть не длиннее 30 символов';
  }

  if (password.length < 4) {
    errors.password = 'Пароль должен быть не короче 4 символов';
  } else if (password.length > 100) {
    errors.password = 'Пароль должен быть не длиннее 100 символов';
  }

  return errors;
}

export function LoginPage() {
  const token = useAuthStore((state) => state.token);
  const login = useAuthStore((state) => state.login);
  const location = useLocation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submit, setSubmit] = useState<RequestState<null>>({ status: 'idle' });

  const from = (location.state as LocationState | null)?.from ?? '/bonus';

  // Уже вошли: отправляем туда, куда человек хотел попасть
  if (token) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    const found = validate(username, password);
    setErrors(found);
    if (found.username || found.password) {
      return;
    }

    setSubmit({ status: 'loading' });
    try {
      await login({ username: username.trim(), password });
    } catch (error: unknown) {
      setSubmit(toErrorState(error));
    }
  };

  const isLoading = submit.status === 'loading';

  return (
    <PageShell title="Вход" background="/static/images/bg1.png">
      <Widget>
        <h1 className={styles.title}>Вход</h1>
        <form className={styles.form} noValidate onSubmit={(event) => void handleSubmit(event)}>
          <label className={styles.field}>
            <span>Логин</span>
            <input
              type="text"
              className={styles.input}
              value={username}
              autoComplete="username"
              onChange={(event) => setUsername(event.target.value)}
            />
            {errors.username && <span className={styles.fieldError}>{errors.username}</span>}
          </label>

          <label className={styles.field}>
            <span>Пароль</span>
            <input
              type="password"
              className={styles.input}
              value={password}
              autoComplete="current-password"
              onChange={(event) => setPassword(event.target.value)}
            />
            {errors.password && <span className={styles.fieldError}>{errors.password}</span>}
          </label>

          {submit.status === 'error' && (
            <p className={styles.formError} role="alert">
              {submit.error}
            </p>
          )}

          <button type="submit" className={styles.button} disabled={isLoading}>
            {isLoading ? 'Вхожу...' : 'Войти'}
          </button>
        </form>
      </Widget>
    </PageShell>
  );
}