import { api } from './api';
import type { ConsultationRequest, CreateConsultationInput, ConsultationStatus } from '../types/apiTypes';

export const consultationService = {
  getAll: (page = 0, size = 20) =>
    api.get(`/consultations?page=${page}&size=${size}`),

  getById: (id: number) => api.get<ConsultationRequest>(`/consultations/${id}`),

  getByEmail: (email: string) =>
    api.get<ConsultationRequest[]>(`/consultations/by-email?email=${encodeURIComponent(email)}`),

  create: (data: CreateConsultationInput) =>
    api.post<ConsultationRequest>('/consultations', data),

  updateStatus: (id: number, status: ConsultationStatus) =>
    api.patch<ConsultationRequest>(`/consultations/${id}/status?status=${status}`),

  delete: (id: number) => api.delete(`/consultations/${id}`),
};