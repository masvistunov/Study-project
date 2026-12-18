import { api } from './api';
import type { Post, CreatePostInput } from '../types/apiTypes';

export const postService = {
  getAll: () => api.get<Post[]>('/posts'),

  create: (data: CreatePostInput) => api.post<Post>('/posts', data),

  like: (id: number) => api.post<Post>(`/posts/${id}/like`),
};