import { useEffect, useState } from 'react';
import { motorcycleService } from '../../services/motorcycleService';
import type { Motorcycle, MotorcycleCategory, Difficulty } from '../../types/apiTypes';

const CATEGORIES: MotorcycleCategory[] = ['SPORT', 'NAKED', 'TOURING', 'CRUISER', 'ENDURO', 'SCOOTER'];
const DIFFICULTIES: Difficulty[] = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'];

const CATEGORY_LABELS: Record<MotorcycleCategory, string> = {
  SPORT: 'Спорт',
  NAKED: 'Нейкед',
  TOURING: 'Турист',
  CRUISER: 'Круизер',
  ENDURO: 'Эндуро',
  SCOOTER: 'Скутер',
};

const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  BEGINNER: 'Для новичков',
  INTERMEDIATE: 'Средний',
  ADVANCED: 'Продвинутый',
};

export function AdminMotorcyclesPage() {
  const [motorcycles, setMotorcycles] = useState<Motorcycle[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    manufactureYear: 2024,
    category: 'SPORT' as MotorcycleCategory,
    engineCapacity: 600,
    power: 100,
    weight: 200,
    fuelConsumption: 6.0,
    difficulty: 'BEGINNER' as Difficulty,
    description: '',
    pros: '',
    cons: '',
    priceNew: 0,
    priceUsedAvg: 0,
    maintenanceCostYearly: 0,
    image: '',
    isPopular: false,
    isNew: false,
  });

  useEffect(() => {
    loadMotorcycles();
  }, []);

  async function loadMotorcycles() {
    try {
      setLoading(true);
      const response = await motorcycleService.getAll(0, 100);
      setMotorcycles(response.content || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setFormData({
      brand: '',
      model: '',
      manufactureYear: 2024,
      category: 'SPORT',
      engineCapacity: 600,
      power: 100,
      weight: 200,
      fuelConsumption: 6.0,
      difficulty: 'BEGINNER',
      description: '',
      pros: '',
      cons: '',
      priceNew: 0,
      priceUsedAvg: 0,
      maintenanceCostYearly: 0,
      image: '',
      isPopular: false,
      isNew: false,
    });
    setEditingId(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setError(null);
      setSuccess(false);

      if (editingId) {
        await motorcycleService.update(editingId, formData);
      } else {
        await motorcycleService.create(formData);
      }

      setSuccess(true);
      setShowForm(false);
      resetForm();
      await loadMotorcycles();
    } catch (err: any) {
      setError(err.message || 'Ошибка при сохранении');
    }
  }

  function handleEdit(moto: Motorcycle) {
    setFormData({
      brand: moto.brand,
      model: moto.model,
      manufactureYear: moto.manufactureYear,
      category: moto.category,
      engineCapacity: moto.engineCapacity,
      power: moto.power,
      weight: moto.weight,
      fuelConsumption: moto.fuelConsumption,
      difficulty: moto.difficulty,
      description: moto.description || '',
      pros: moto.pros || '',
      cons: moto.cons || '',
      priceNew: moto.priceNew || 0,
      priceUsedAvg: moto.priceUsedAvg || 0,
      maintenanceCostYearly: moto.maintenanceCostYearly || 0,
      image: moto.image || '',
      isPopular: moto.isPopular,
      isNew: moto.isNew,
    });
    setEditingId(moto.id);
    setShowForm(true);
  }

  async function handleDelete(id: number) {
    if (!confirm('Удалить мотоцикл?')) return;
    try {
      await motorcycleService.delete(id);
      await loadMotorcycles();
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">Админка: Каталог мотоциклов</h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(!showForm);
          }}
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg"
        >
          {showForm ? 'Отмена' : '+ Добавить мотоцикл'}
        </button>
      </div>

      {/* Форма добавления/редактирования */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 rounded-xl p-6 border border-gray-800 mb-8 space-y-4"
        >
          <h2 className="text-white font-semibold mb-4">
            {editingId ? 'Редактировать мотоцикл' : 'Новый мотоцикл'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Марка *</label>
              <input
                type="text"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                required
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Модель *</label>
              <input
                type="text"
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                required
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Год выпуска *</label>
              <input
                type="number"
                value={formData.manufactureYear}
                onChange={(e) => setFormData({ ...formData, manufactureYear: parseInt(e.target.value) })}
                required
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Категория *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as MotorcycleCategory })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Сложность *</label>
              <select
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as Difficulty })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>{DIFFICULTY_LABELS[d]}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Объем двигателя (см³) *</label>
              <input
                type="number"
                value={formData.engineCapacity}
                onChange={(e) => setFormData({ ...formData, engineCapacity: parseInt(e.target.value) })}
                required
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Мощность (л.с.) *</label>
              <input
                type="number"
                value={formData.power}
                onChange={(e) => setFormData({ ...formData, power: parseInt(e.target.value) })}
                required
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Вес (кг) *</label>
              <input
                type="number"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: parseInt(e.target.value) })}
                required
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Расход (л/100км) *</label>
              <input
                type="number"
                step="0.1"
                value={formData.fuelConsumption}
                onChange={(e) => setFormData({ ...formData, fuelConsumption: parseFloat(e.target.value) })}
                required
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Цена нового (руб)</label>
              <input
                type="number"
                value={formData.priceNew}
                onChange={(e) => setFormData({ ...formData, priceNew: parseFloat(e.target.value) })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Средняя цена б/у (руб)</label>
              <input
                type="number"
                value={formData.priceUsedAvg}
                onChange={(e) => setFormData({ ...formData, priceUsedAvg: parseFloat(e.target.value) })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">ТО в год (руб)</label>
              <input
                type="number"
                value={formData.maintenanceCostYearly}
                onChange={(e) => setFormData({ ...formData, maintenanceCostYearly: parseFloat(e.target.value) })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">URL изображения</label>
            <input
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">Описание</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Преимущества</label>
              <textarea
                value={formData.pros}
                onChange={(e) => setFormData({ ...formData, pros: e.target.value })}
                rows={2}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Недостатки</label>
              <textarea
                value={formData.cons}
                onChange={(e) => setFormData({ ...formData, cons: e.target.value })}
                rows={2}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-gray-300">
              <input
                type="checkbox"
                checked={formData.isPopular}
                onChange={(e) => setFormData({ ...formData, isPopular: e.target.checked })}
                className="w-4 h-4"
              />
              Популярный
            </label>
            <label className="flex items-center gap-2 text-gray-300">
              <input
                type="checkbox"
                checked={formData.isNew}
                onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                className="w-4 h-4"
              />
              Новинка
            </label>
          </div>

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-200 rounded p-3">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-900/50 border border-green-700 text-green-200 rounded p-3">
              Успешно сохранено!
            </div>
          )}

          <button
            type="submit"
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg"
          >
            {editingId ? 'Сохранить изменения' : 'Добавить мотоцикл'}
          </button>
        </form>
      )}

      {/* Список мотоциклов */}
      {loading && <div className="text-white text-center py-8">Загрузка...</div>}

      <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-800">
            <tr>
              <th className="text-left text-gray-400 text-sm px-4 py-3">Марка/Модель</th>
              <th className="text-left text-gray-400 text-sm px-4 py-3">Год</th>
              <th className="text-left text-gray-400 text-sm px-4 py-3">Категория</th>
              <th className="text-left text-gray-400 text-sm px-4 py-3">Двигатель</th>
              <th className="text-left text-gray-400 text-sm px-4 py-3">Цена б/у</th>
              <th className="text-left text-gray-400 text-sm px-4 py-3">Статус</th>
              <th className="text-right text-gray-400 text-sm px-4 py-3">Действия</th>
            </tr>
          </thead>
          <tbody>
            {motorcycles.map((moto) => (
              <tr key={moto.id} className="border-t border-gray-800 hover:bg-gray-800/50">
                <td className="px-4 py-3 text-white">
                  <div className="font-semibold">{moto.brand}</div>
                  <div className="text-gray-500 text-sm">{moto.model}</div>
                </td>
                <td className="px-4 py-3 text-gray-300">{moto.manufactureYear}</td>
                <td className="px-4 py-3 text-gray-300">{CATEGORY_LABELS[moto.category]}</td>
                <td className="px-4 py-3 text-gray-300">{moto.engineCapacity} см³</td>
                <td className="px-4 py-3 text-orange-500 font-semibold">
                  {moto.priceUsedAvg?.toLocaleString('ru-RU')} руб
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {moto.isPopular && (
                      <span className="bg-orange-600 text-white text-xs px-2 py-1 rounded">Популярный</span>
                    )}
                    {moto.isNew && (
                      <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">NEW</span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleEdit(moto)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm mr-2"
                  >
                    Изменить
                  </button>
                  <button
                    onClick={() => handleDelete(moto.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {motorcycles.length === 0 && !loading && (
          <div className="text-gray-400 text-center py-8">Мотоциклов пока нет</div>
        )}
      </div>
    </div>
  );
}