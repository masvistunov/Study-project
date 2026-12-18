import { useEffect, useState } from 'react';
import { videoService } from '../services/videoService';
import type { Video, VideoCategory } from '../types/apiTypes';

const CATEGORY_LABELS: Record<VideoCategory, string> = {
  MAINTENANCE: 'Обслуживание',
  REPAIR: 'Ремонт',
  ASSEMBLY: 'Сборка/Разборка',
  RIDING: 'Вождение',
  SAFETY: 'Безопасность',
};

export function VideosPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<VideoCategory | ''>('');
  const [selected, setSelected] = useState<Video | null>(null);

  useEffect(() => {
    loadVideos();
  }, []);

  async function loadVideos() {
    try {
      const data = await videoService.getPublished();
      setVideos(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const filtered = filter ? videos.filter((v) => v.category === filter) : videos;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-6">📹 Видеоуроки</h1>

      {/* Фильтр по категориям */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFilter('')}
          className={`px-4 py-2 rounded-lg text-sm ${
            filter === '' ? 'bg-orange-600 text-white' : 'bg-gray-800 text-gray-300'
          }`}
        >
          Все
        </button>
        {(Object.keys(CATEGORY_LABELS) as VideoCategory[]).map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`px-4 py-2 rounded-lg text-sm ${
              filter === c ? 'bg-orange-600 text-white' : 'bg-gray-800 text-gray-300'
            }`}
          >
            {CATEGORY_LABELS[c]}
          </button>
        ))}
      </div>

      {loading && <div className="text-white text-center py-12">Загрузка...</div>}
      {error && <div className="bg-red-900/50 text-red-200 p-4 rounded">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((video) => (
          <div
            key={video.id}
            onClick={() => setSelected(video)}
            className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-orange-600 cursor-pointer transition"
          >
            <div className="h-40 bg-gray-800 flex items-center justify-center relative">
              {video.embedUrl ? (
                <img
                  src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-gray-600 text-4xl">▶️</span>
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/10 transition">
                <span className="text-white text-4xl">▶️</span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="text-white font-semibold mb-2">{video.title}</h3>
              <div className="flex justify-between text-sm text-gray-400">
                <span>{CATEGORY_LABELS[video.category]}</span>
                {video.duration && (
                  <span>
                    {Math.floor(video.duration / 60)}:{String(video.duration % 60).padStart(2, '0')}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {!loading && filtered.length === 0 && (
        <div className="text-gray-400 text-center py-12">Видео пока нет</div>
      )}

      {/* Модальное окно с плеером */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-gray-900 rounded-xl max-w-4xl w-full p-6 border border-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-white text-xl font-bold">{selected.title}</h2>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-white text-2xl">
                ✕
              </button>
            </div>
            <div className="aspect-video">
              <iframe
                src={selected.embedUrl}
                title={selected.title}
                className="w-full h-full rounded-lg"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            {selected.description && (
              <p className="text-gray-300 mt-4">{selected.description}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}