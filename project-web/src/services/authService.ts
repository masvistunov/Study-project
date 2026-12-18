import type { User } from '../types/apiTypes';

const API_BASE = 'http://localhost:8080/api/v1';

// В MVP без JWT просто храним email в localStorage
// В будущем заменим на полноценный JWT

export const authService = {
  // "Вход" — просто сохраняем email (для MVP)
  login: (email: string, role: 'USER' | 'ADMIN' = 'USER') => {
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userRole', role);
  },

  // "Выход"
  logout: () => {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
  },

  // Получить текущего пользователя
  getCurrentUser: (): { email: string; role: 'USER' | 'ADMIN' } | null => {
    const email = localStorage.getItem('userEmail');
    const role = localStorage.getItem('userRole') as 'USER' | 'ADMIN';
    if (!email) return null;
    return { email, role: role || 'USER' };
  },

  // Проверка — админ ли?
  isAdmin: (): boolean => {
    return authService.getCurrentUser()?.role === 'ADMIN';
  },

  // Проверка — залогинен ли?
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('userEmail');
  },
};