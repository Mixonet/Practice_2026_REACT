import { api } from './client';
import type {
  Interview,
  LoginRequest,
  Profile,
  Project,
  ProjectShort,
  Token,
  User,
} from '../types';

export async function fetchProfile(): Promise<Profile> {
  const { data } = await api.get<Profile>('/api/profile');
  return data;
}

export async function fetchProjects(): Promise<ProjectShort[]> {
  const { data } = await api.get<ProjectShort[]>('/api/projects');
  return data;
}

export async function fetchProject(slug: string): Promise<Project> {
  const { data } = await api.get<Project>(`/api/projects/${encodeURIComponent(slug)}`);
  return data;
}

export async function loginRequest(credentials: LoginRequest): Promise<Token> {
  const { data } = await api.post<Token>('/api/auth/login', credentials);
  return data;
}

export async function fetchMe(): Promise<User> {
  const { data } = await api.get<User>('/api/auth/me');
  return data;
}

export async function fetchInterviews(): Promise<Interview[]> {
  const { data } = await api.get<Interview[]>('/api/bonus/interviews');
  return data;
}