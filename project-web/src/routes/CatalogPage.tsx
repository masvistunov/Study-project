import { useEffect, useState } from 'react';
import { motorcycleService } from '../services/motorcycleService';
import { MotorcycleCard } from '../components/MotorcycleCard';
import type { Motorcycle, MotorcycleCategory, Difficulty } from '../types/apiTypes';

export function CatalogPage() {
  const [motorcycles, setMotorcycles] = useState<Motorcycle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    category: undefined as MotorcycleCategory | undefined,
    difficulty: undefined as Difficulty | undefined,
    search: '',
  });

  useEffect(() => {
    loadMotorcycles();
  }, [filters]);

  async function loadMotorcycles() {
    try {
      setLoading(true);
      setError(null);
      const response = await motorcycleService.getAll(0, 20, filters);
      setMotorcycles(response.content);
    } catch (err: any) {
      setError(err.message || 'Не удалось загрузить каталог');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">Каталог мотоциклов</h1>

      {/* Фильтры */}
      <div className="bg-gray-900 rounded-xl p-4 mb-6 border border-gray-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Поиск по названию..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
          />

          <select
            value={filters.category || ''}
            onChange={(e) => setFilters({
              ...filters,
              category: (e.target.value as MotorcycleCategory) || undefined
            })}
            className="bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
          >
            <option value="">Все категории</option>
            <option value="SPORT">Спорт</option>
            <option value="NAKED">Нейкед</option>
            <option value="TOURING">Турист</option>
            <option value="CRUISER">Круизер</option>
            <option value="ENDURO">Эндуро</option>
            <option value="SCOOTER">Скутер</option>
          </select>

          <select
            value={filters.difficulty || ''}
            onChange={(e) => setFilters({
              ...filters,
              difficulty: (e.target.value as Difficulty) || undefined
            })}
            className="bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
          >
            <option value="">Любой уровень</option>
            <option value="BEGINNER">Для новичков</option>
            <option value="INTERMEDIATE">Средний</option>
            <option value="ADVANCED">Продвинутый</option>
          </select>
        </div>
      </div>

      {/* Состояния */}
      {loading && (
        <div className="text-center text-white py-12">Загрузка...</div>
      )}

      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-200 rounded-lg p-4 mb-6">
          {error}
        </div>
      )}

      {!loading && !error && motorcycles.length === 0 && (
        <div className="text-center text-gray-400 py-12">
          Мотоциклы не найдены
        </div>
      )}

      {/* Сетка карточек */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {motorcycles.map((moto) => (
          <MotorcycleCard
            key={moto.id}
            motorcycle={moto}
            onClick={() => console.log('Открыть:', moto.id)}
          />
        ))}
      </div>
    </div>
  );
}