import { create } from 'zustand';
import { toErrorState } from '../api/client';
import { fetchProject, fetchProjects } from '../api/endpoints';
import type { Project, ProjectShort, RequestState } from '../types';

interface ProjectsState {
  list: RequestState<ProjectShort[]>;
  details: Record<string, RequestState<Project> | undefined>;
  loadList: () => Promise<void>;
  loadProject: (slug: string) => Promise<void>;
}

export const useProjectsStore = create<ProjectsState>()((set, get) => ({
  list: { status: 'idle' },
  details: {},

  loadList: async () => {
    const current = get().list.status;
    if (current === 'loading' || current === 'success') {
      return;
    }
    set({ list: { status: 'loading' } });
    try {
      const data = await fetchProjects();
      set({ list: { status: 'success', data } });
    } catch (error: unknown) {
      set({ list: toErrorState(error) });
    }
  },

  loadProject: async (slug) => {
    const current = get().details[slug]?.status;
    if (current === 'loading' || current === 'success') {
      return;
    }
    const loading: RequestState<Project> = { status: 'loading' };
    set((state) => ({ details: { ...state.details, [slug]: loading } }));
    try {
      const data = await fetchProject(slug);
      const success: RequestState<Project> = { status: 'success', data };
      set((state) => ({ details: { ...state.details, [slug]: success } }));
    } catch (error: unknown) {
      const failed: RequestState<Project> = toErrorState(error);
      set((state) => ({ details: { ...state.details, [slug]: failed } }));
    }
  },
}));