import { useEffect, useState } from 'react';
import { postService } from '../services/postService';
import { authService } from '../services/authService';
import type { Post } from '../types/apiTypes';

export function CommunityPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const user = authService.getCurrentUser();

  const [formData, setFormData] = useState({
    authorName: user?.email || '',
    content: '',
    bike: '',
    location: '',
  });

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    try {
      const data = await postService.getAll();
      setPosts(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    try {
      const newPost = await postService.create({
        authorName: formData.authorName || 'Аноним',
        content: formData.content,
        bike: formData.bike || undefined,
        location: formData.location || undefined,
      });
      setPosts([newPost, ...posts]);
      setFormData({ ...formData, content: '', bike: '', location: '' });
    } catch (err: any) {
      alert('Ошибка: ' + err.message);
    }
  }

  async function handleLike(id: number) {
    try {
      const updated = await postService.like(id);
      setPosts(posts.map((p) => (p.id === id ? updated : p)));
    } catch (err: any) {
      alert('Ошибка: ' + err.message);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-3xl font-bold text-white mb-6">💬 Сообщество</h1>

      {/* Форма создания поста */}
      <form onSubmit={handleCreate} className="bg-gray-900 rounded-xl p-6 border border-gray-800 mb-8">
        <h2 className="text-white font-semibold mb-4">Поделиться историей</h2>
        <textarea
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          placeholder="Расскажите о своей поездке, мотоцикле или впечатлении..."
          required
          rows={3}
          className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700 mb-3"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
          <input
            type="text"
            value={formData.bike}
            onChange={(e) => setFormData({ ...formData, bike: e.target.value })}
            placeholder="Ваш мотоцикл"
            className="bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
          />
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="Локация"
            className="bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
          />
        </div>
        <button
          type="submit"
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg"
        >
          Опубликовать
        </button>
      </form>

      {loading && <div className="text-white text-center py-8">Загрузка...</div>}
      {error && <div className="bg-red-900/50 text-red-200 p-4 rounded mb-4">{error}</div>}

      {/* Лента постов */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-gray-900 rounded-xl p-5 border border-gray-800">
            <div className="flex items-center gap-3 mb-3">
              {post.authorAvatar ? (
                <img src={post.authorAvatar} alt="" className="w-10 h-10 rounded-full" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold">
                  {post.authorName.charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <div className="text-white font-semibold">{post.authorName}</div>
                <div className="text-gray-500 text-xs">
                  {new Date(post.createdAt).toLocaleDateString('ru-RU')}
                  {post.location && ` • ${post.location}`}
                </div>
              </div>
            </div>

            <p className="text-gray-200 mb-3">{post.content}</p>

            {post.bike && (
              <span className="inline-block bg-gray-800 text-orange-400 text-xs px-3 py-1 rounded-full mb-3">
                🏍️ {post.bike}
              </span>
            )}

            <div className="flex items-center gap-4 pt-3 border-t border-gray-800">
              <button
                onClick={() => handleLike(post.id)}
                className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition"
              >
                ❤️ {post.likes}
              </button>
            </div>
          </div>
        ))}

        {!loading && posts.length === 0 && (
          <div className="text-gray-400 text-center py-8">Пока нет постов. Будьте первым!</div>
        )}
      </div>
    </div>
  );
}