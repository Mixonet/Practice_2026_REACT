// Интерфейсы повторяют Pydantic-схемы из backend/app/schemas.py

// Соответствует схеме Link (названо иначе, чтобы не путать с компонентом Link из роутера)
export interface ProjectLink {
  title: string;
  url: string;
}

export interface Profile {
  title: string;
  avatar: string;
  about: string[];
  background: string;
  banner: string;
}

export interface ProjectShort {
  slug: string;
  title: string;
  image: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  since_year: number;
  image: string;
  background: string;
  banner: string;
  links: ProjectLink[];
}

export interface Interview {
  id: number;
  title: string;
  text: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface Token {
  access_token: string;
  token_type: string;
}

export interface User {
  username: string;
  display_name: string;
}

// Состояние любого запроса: дискриминированный union по полю status
export interface ErrorState {
  status: 'error';
  error: string;
  code: number | null;
}

export type RequestState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | ErrorState
  | { status: 'success'; data: T };