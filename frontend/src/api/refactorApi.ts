import axios from 'axios';
import type { RefactorJob } from '../types/refactor';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

export const refactorApi = {
  runPipeline: async (data: { title: string; language: string; mode: string; code: string }): Promise<RefactorJob> => {
    const response = await api.post('/refactor', data);
    return response.data;
  },
  getHistory: async (): Promise<RefactorJob[]> => {
    const response = await api.get('/jobs');
    return response.data;
  },
  getJob: async (id: string): Promise<RefactorJob> => {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
  },
  getHealth: async () => {
    const response = await api.get('/health');
    return response.data;
  }
};
