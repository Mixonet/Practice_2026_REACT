import axios from 'axios';
import type { ErrorState } from '../types';

const envUrl: string | undefined = import.meta.env.VITE_API_URL;

export const API_URL: string = envUrl ?? 'http://127.0.0.1:8000';
export const TOKEN_KEY = 'merion_token';

export const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Request-interceptor: к каждому запросу прикладываем токен, если он есть
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Что делать, если сервер ответил 401 (назначается в authStore)
let unauthorizedHandler: (() => void) | null = null;

export function setUnauthorizedHandler(handler: () => void): void {
  unauthorizedHandler = handler;
}

// Response-interceptor: при ошибке 401 (токен истёк или неверный) выходим из аккаунта
api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const url = error.config?.url ?? '';
      const isLoginRequest = url.includes('/api/auth/login');
      if (error.response?.status === 401 && !isLoginRequest) {
        unauthorizedHandler?.();
      }
    }
    return Promise.reject(error);
  },
);

interface ApiErrorBody {
  detail?: unknown;
}

// Объясняющий-Ошибку
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    if (!error.response) {
      return 'Сервер недоступен. Проверьте, запущен ли бэкенд.';
    }
    const detail = error.response.data?.detail;
    if (typeof detail === 'string') {
      return detail;
    }
    if (error.response.status === 422) {
      return 'Данные заполнены неверно.';
    }
    return `Ошибка сервера (код ${error.response.status}).`;
  }
  return 'Неизвестная ошибка.';
}

export function toErrorState(error: unknown): ErrorState {
  const code = axios.isAxiosError(error) ? (error.response?.status ?? null) : null;
  return { status: 'error', error: getErrorMessage(error), code };
}

// Бэкенд отдаёт пути вида /static/images/bg1.png, добавляем к ним адрес сервера
export function assetUrl(path: string): string {
  return path.startsWith('http') ? path : `${API_URL}${path}`;
}