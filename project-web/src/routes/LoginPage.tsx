import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'USER' | 'ADMIN'>('USER');
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) {
      setError('Введите email');
      return;
    }
    authService.login(email, role);
    navigate('/');
  }

  return (
    <div className="container mx-auto px-4 py-16 max-w-md">
      <div className="bg-gray-900 rounded-xl p-8 border border-gray-800">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">Вход в MotoHub</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              placeholder="admin@moto.ru"
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">Роль (для MVP)</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as 'USER' | 'ADMIN')}
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
            >
              <option value="USER">Пользователь</option>
              <option value="ADMIN">Администратор</option>
            </select>
            <p className="text-gray-500 text-xs mt-1">
              В реальном проекте роль определяется на бэкенде
            </p>
          </div>

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-200 rounded p-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded"
          >
            Войти
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-800">
          <p className="text-gray-500 text-xs text-center">
            Тестовые аккаунты:<br/>
            admin@moto.ru (ADMIN) / user@moto.ru (USER)
          </p>
        </div>
      </div>
    </div>
  );
}