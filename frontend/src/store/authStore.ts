import { create } from 'zustand';
import { setUnauthorizedHandler, TOKEN_KEY } from '../api/client';
import { fetchMe, loginRequest } from '../api/endpoints';
import type { LoginRequest, User } from '../types';

interface AuthState {
  token: string | null;
  user: User | null;
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => void;
  loadUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  token: localStorage.getItem(TOKEN_KEY),
  user: null,

  login: async (credentials) => {
    const { access_token } = await loginRequest(credentials);
    localStorage.setItem(TOKEN_KEY, access_token);
    try {
      const user = await fetchMe();
      set({ token: access_token, user });
    } catch (error: unknown) {
      localStorage.removeItem(TOKEN_KEY);
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    set({ token: null, user: null });
  },

  // Вызывается при открытии сайта: если токен сохранён, узнаем, чей он
  loadUser: async () => {
    if (!get().token) {
      return;
    }
    try {
      const user = await fetchMe();
      set({ user });
    } catch {
      // Если токен истёк, response-interceptor сам вызовет logout
    }
  },
}));

// Связываем interceptor с хранилищем: при 401 очищаем токен
setUnauthorizedHandler(() => {
  useAuthStore.getState().logout();
});