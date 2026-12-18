import { api } from './api';
import type { Motorcycle, MotorcycleFilter, PaginatedResponse } from '../types/apiTypes';

export const motorcycleService = {
  getAll: (page = 0, size = 20, filters?: MotorcycleFilter) => {
    const params = new URLSearchParams({
      page: page.toString(),
      size: size.toString(),
      ...Object.entries(filters || {}).reduce((acc, [key, value]) => {
        if (value !== undefined && value !== null) {
          acc[key] = String(value);
        }
        return acc;
      }, {} as Record<string, string>)
    });
    return api.get<PaginatedResponse<Motorcycle>>(`/motorcycles?${params}`);
  },

  getById: (id: number) => api.get<Motorcycle>(`/motorcycles/${id}`),

  getPopular: () => api.get<Motorcycle[]>('/motorcycles/popular'),

  getNew: () => api.get<Motorcycle[]>('/motorcycles/new'),

  create: (data: Omit<Motorcycle, 'id' | 'createdAt' | 'updatedAt' | 'fullName'>) =>
    api.post<Motorcycle>('/motorcycles', data),

  update: (id: number, data: Partial<Motorcycle>) =>
    api.put<Motorcycle>(`/motorcycles/${id}`, data),

  delete: (id: number) => api.delete(`/motorcycles/${id}`),
};