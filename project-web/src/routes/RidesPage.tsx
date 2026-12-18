import { useEffect, useState } from 'react';
import { rideService } from '../services/rideService';
import type { Ride, RideDifficulty } from '../types/apiTypes';

const DIFFICULTY_LABELS: Record<RideDifficulty, string> = {
  EASY: 'Лёгкий',
  INTERMEDIATE: 'Средний',
  ADVANCED: 'Продвинутый',
};

const DIFFICULTY_COLORS: Record<RideDifficulty, string> = {
  EASY: 'bg-green-500',
  INTERMEDIATE: 'bg-yellow-500',
  ADVANCED: 'bg-red-500',
};

export function RidesPage() {
  const [rides, setRides] = useState<Ride[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<RideDifficulty | ''>('');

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

  async function handleSignup(id: number) {
    try {
      const updated = await rideService.signup(id);
      setRides(rides.map((r) => (r.id === id ? updated : r)));
    } catch (err: any) {
      alert('Ошибка записи: ' + err.message);
    }
  }

  const filtered = filter ? rides.filter((r) => r.difficulty === filter) : rides;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">🏍️ Поездки и события</h1>

      {/* Фильтр по сложности */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilter('')}
          className={`px-4 py-2 rounded-lg text-sm ${
            filter === '' ? 'bg-orange-600 text-white' : 'bg-gray-800 text-gray-300'
          }`}
        >
          Все
        </button>
        {(Object.keys(DIFFICULTY_LABELS) as RideDifficulty[]).map((d) => (
          <button
            key={d}
            onClick={() => setFilter(d)}
            className={`px-4 py-2 rounded-lg text-sm ${
              filter === d ? 'bg-orange-600 text-white' : 'bg-gray-800 text-gray-300'
            }`}
          >
            {DIFFICULTY_LABELS[d]}
          </button>
        ))}
      </div>

      {loading && <div className="text-white text-center py-12">Загрузка...</div>}
      {error && <div className="bg-red-900/50 text-red-200 p-4 rounded">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((ride) => {
          const isFull = ride.signupCount >= ride.maxRiders;
          return (
            <div
              key={ride.id}
              className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-orange-600 transition"
            >
              <div className="h-40 bg-gray-800 relative">
                {ride.imageUrl ? (
                  <img src={ride.imageUrl} alt={ride.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-600">🏍️</div>
                )}
                <span
                  className={`absolute top-2 right-2 ${DIFFICULTY_COLORS[ride.difficulty]} text-white text-xs px-2 py-1 rounded-full`}
                >
                  {DIFFICULTY_LABELS[ride.difficulty]}
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-white font-bold text-lg mb-1">{ride.title}</h3>
                <p className="text-gray-400 text-sm mb-3 line-clamp-2">{ride.description}</p>

                <div className="space-y-1 text-sm text-gray-300 mb-4">
                  <div>📅 {new Date(ride.date).toLocaleDateString('ru-RU')}</div>
                  <div>📍 {ride.location}</div>
                  <div>🛣️ {ride.distanceKm} км</div>
                  <div>
                    👥 {ride.signupCount}/{ride.maxRiders} участников
                  </div>
                </div>

                <button
                  onClick={() => handleSignup(ride.id)}
                  disabled={isFull}
                  className={`w-full py-2 rounded-lg font-semibold ${
                    isFull
                      ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                      : 'bg-orange-600 hover:bg-orange-700 text-white'
                  }`}
                >
                  {isFull ? 'Мест нет' : 'Записаться'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {!loading && filtered.length === 0 && (
        <div className="text-gray-400 text-center py-12">Поездок пока нет</div>
      )}
    </div>
  );
}