import { useEffect, useState } from 'react';
import { rideService } from '../../services/rideService';
import type { Ride, RideDifficulty } from '../../types/apiTypes';

const DIFFICULTIES: RideDifficulty[] = ['EASY', 'INTERMEDIATE', 'ADVANCED'];

const DIFFICULTY_LABELS: Record<RideDifficulty, string> = {
  EASY: 'Лёгкий',
  INTERMEDIATE: 'Средний',
  ADVANCED: 'Продвинутый',
};

export function AdminRidesPage() {
  const [rides, setRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    distanceKm: 0,
    difficulty: 'EASY' as RideDifficulty,
    maxRiders: 10,
    imageUrl: '',
    signupCount: 0,
  });

  useEffect(() => {
    loadRides();
  }, []);

  async function loadRides() {
    try {
      setLoading(true);
      const data = await rideService.getAll();
      setRides(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setFormData({
      title: '',
      description: '',
      date: '',
      location: '',
      distanceKm: 0,
      difficulty: 'EASY',
      maxRiders: 10,
      imageUrl: '',
      signupCount: 0,
    });
    setEditingId(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setError(null);
      setSuccess(false);

      if (editingId) {
        await rideService.update(editingId, formData);
      } else {
        await rideService.create(formData);
      }

      setSuccess(true);
      setShowForm(false);
      resetForm();
      await loadRides();
    } catch (err: any) {
      setError(err.message || 'Ошибка при сохранении');
    }
  }

  function handleEdit(ride: Ride) {
    setFormData({
      title: ride.title,
      description: ride.description || '',
      date: ride.date,
      location: ride.location,
      distanceKm: ride.distanceKm,
      difficulty: ride.difficulty,
      maxRiders: ride.maxRiders,
      imageUrl: ride.imageUrl || '',
      signupCount: ride.signupCount,
    });
    setEditingId(ride.id);
    setShowForm(true);
  }

  async function handleDelete(id: number) {
    if (!confirm('Удалить поездку?')) return;
    try {
      await rideService.delete(id);
      await loadRides();
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">Админка: Поездки</h1>
        <button
          onClick={() => {
            resetForm();
            setShowForm(!showForm);
          }}
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg"
        >
          {showForm ? 'Отмена' : '+ Добавить поездку'}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 rounded-xl p-6 border border-gray-800 mb-8 space-y-4"
        >
          <h2 className="text-white font-semibold mb-4">
            {editingId ? 'Редактировать поездку' : 'Новая поездка'}
          </h2>

          <div>
            <label className="block text-gray-400 text-sm mb-1">Название *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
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
              <label className="block text-gray-400 text-sm mb-1">Дата *</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Место *</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Дистанция (км) *</label>
              <input
                type="number"
                value={formData.distanceKm}
                onChange={(e) => setFormData({ ...formData, distanceKm: parseInt(e.target.value) })}
                required
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Сложность *</label>
              <select
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as RideDifficulty })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>{DIFFICULTY_LABELS[d]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Макс. участников *</label>
              <input
                type="number"
                value={formData.maxRiders}
                onChange={(e) => setFormData({ ...formData, maxRiders: parseInt(e.target.value) })}
                required
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">URL изображения</label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
            />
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
            {editingId ? 'Сохранить изменения' : 'Добавить поездку'}
          </button>
        </form>
      )}

      {loading && <div className="text-white text-center py-8">Загрузка...</div>}

      <div className="space-y-3">
        {rides.map((ride) => (
          <div
            key={ride.id}
            className="bg-gray-900 rounded-xl p-4 border border-gray-800 flex items-center justify-between"
          >
            <div className="flex-1">
              <h3 className="text-white font-semibold">{ride.title}</h3>
              <p className="text-gray-400 text-sm">
                {new Date(ride.date).toLocaleDateString('ru-RU')} • {ride.location} • {ride.distanceKm} км • {DIFFICULTY_LABELS[ride.difficulty]}
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Участники: {ride.signupCount}/{ride.maxRiders}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(ride)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
              >
                Изменить
              </button>
              <button
                onClick={() => handleDelete(ride.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
              >
                Удалить
              </button>
            </div>
          </div>
        ))}

        {rides.length === 0 && !loading && (
          <div className="text-gray-400 text-center py-8">Поездок пока нет</div>
        )}
      </div>
    </div>
  );
}