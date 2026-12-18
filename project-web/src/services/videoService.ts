import { api } from './api';
import type { Video, VideoCategory } from '../types/apiTypes';

export const videoService = {
  getAll: (page = 0, size = 20) =>
    api.get(`/videos?page=${page}&size=${size}`),

  getById: (id: number) => api.get<Video>(`/videos/${id}`),

  getByCategory: (category: VideoCategory) =>
    api.get<Video[]>(`/videos/category/${category}`),

  getByMotorcycle: (motorcycleId: number) =>
    api.get<Video[]>(`/videos/motorcycle/${motorcycleId}`),

  getPublished: () => api.get<Video[]>('/videos/published'),

  create: (data: any) => api.post<Video>('/videos', data),

  update: (id: number, data: any) => api.put<Video>(`/videos/${id}`, data),

  delete: (id: number) => api.delete(`/videos/${id}`),
};