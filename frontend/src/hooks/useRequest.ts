import { useCallback, useEffect, useState } from 'react';
import { toErrorState } from '../api/client';
import type { RequestState } from '../types';

interface UseRequestResult<T> {
  state: RequestState<T>;
  reload: () => void;
}

// request должен быть функцией, объявленной вне компонента (например, fetchProfile)
export function useRequest<T>(request: () => Promise<T>): UseRequestResult<T> {
  const [state, setState] = useState<RequestState<T>>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    request()
      .then((data) => {
        if (!cancelled) {
          setState({ status: 'success', data });
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setState(toErrorState(error));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [request, attempt]);

  const reload = useCallback(() => {
    setState({ status: 'loading' });
    setAttempt((value) => value + 1);
  }, []);

  return { state, reload };
}