import { useEffect, useState } from 'react';
import { videoService } from '../../services/videoService';
import type { Video, VideoCategory } from '../../types/apiTypes';

const CATEGORIES: VideoCategory[] = ['MAINTENANCE', 'REPAIR', 'ASSEMBLY', 'RIDING', 'SAFETY'];

const CATEGORY_LABELS: Record<VideoCategory, string> = {
  MAINTENANCE: 'Обслуживание',
  REPAIR: 'Ремонт',
  ASSEMBLY: 'Сборка/Разборка',
  RIDING: 'Вождение',
  SAFETY: 'Безопасность',
};

export function AdminVideosPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'MAINTENANCE' as VideoCategory,
    youtubeUrl: '',
    duration: 0,
    motorcycleIds: [] as number[],
    isPublished: true,
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    loadVideos();
  }, []);

  async function loadVideos() {
    try {
      const data = await videoService.getAll();
      setVideos(data.content || []);
    } catch (err: any) {
      setError(err.message);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);
      await videoService.create(formData);
      setSuccess(true);
      setFormData({
        title: '',
        description: '',
        category: 'MAINTENANCE',
        youtubeUrl: '',
        duration: 0,
        motorcycleIds: [],
        isPublished: true,
      });
      await loadVideos();
    } catch (err: any) {
      setError(err.message || 'Ошибка при создании видео');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Удалить видео?')) return;
    try {
      await videoService.delete(id);
      await loadVideos();
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">Админка: Видеоуроки</h1>

      {/* Форма добавления */}
      <div className="bg-gray-900 rounded-xl p-6 mb-8 border border-gray-800">
        <h2 className="text-xl font-semibold text-white mb-4">Добавить новое видео</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-1">Название *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              placeholder="Например: Замена масла на Honda CBR600RR"
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">Описание</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              placeholder="Краткое описание видео"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Категория *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as VideoCategory })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{CATEGORY_LABELS[cat]}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-1">Длительность (сек)</label>
              <input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 0 })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">YouTube URL *</label>
            <input
              type="url"
              value={formData.youtubeUrl}
              onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
              required
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              placeholder="https://www.youtube.com/watch?v=..."
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isPublished"
              checked={formData.isPublished}
              onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
              className="w-4 h-4"
            />
            <label htmlFor="isPublished" className="text-gray-300">Опубликовано</label>
          </div>

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-200 rounded p-3">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-900/50 border border-green-700 text-green-200 rounded p-3">
              ✅ Видео успешно добавлено!
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded disabled:opacity-50"
          >
            {loading ? 'Добавление...' : 'Добавить видео'}
          </button>
        </form>
      </div>

      {/* Список видео */}
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
        <h2 className="text-xl font-semibold text-white mb-4">
          Все видео ({videos.length})
        </h2>

        <div className="space-y-3">
          {videos.map((video) => (
            <div key={video.id} className="flex items-center justify-between bg-gray-800 rounded p-4">
              <div className="flex-1">
                <h3 className="text-white font-semibold">{video.title}</h3>
                <p className="text-gray-400 text-sm">
                  {CATEGORY_LABELS[video.category]} • {video.duration} сек
                  {video.isPublished ? ' • ✅ Опубликовано' : ' • ⏸ Черновик'}
                </p>
              </div>
              <button
                onClick={() => handleDelete(video.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
              >
                Удалить
              </button>
            </div>
          ))}

          {videos.length === 0 && (
            <p className="text-gray-500 text-center py-4">Видео пока нет</p>
          )}
        </div>
      </div>
    </div>
  );
}