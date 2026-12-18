import { api } from './api';
import type { Ride } from '../types/apiTypes';

export const rideService = {
  getAll: () => api.get<Ride[]>('/rides'),

  getById: (id: number) => api.get<Ride>(`/rides/${id}`),

  create: (data: any) => api.post<Ride>('/rides', data),

  update: (id: number, data: any) => api.put<Ride>(`/rides/${id}`, data),

  delete: (id: number) => api.delete(`/rides/${id}`),

  signup: (id: number) => api.post<Ride>(`/rides/${id}/signup`),
};