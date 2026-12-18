import { useEffect, useState } from 'react';

const API_BASE = 'http://localhost:8080/api/v1';

interface MarketplaceListing {
  id: number;
  title: string;
  description: string;
  price: number;
  imageUrl?: string;
  sellerName: string;
  sellerEmail: string;
  postedDate: string;
  isBoosted: boolean;
  isFeatured: boolean;
  status: string;
}

export function MarketplacePage() {
  const [listings, setListings] = useState<MarketplaceListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    sellerName: '',
    sellerEmail: '',
  });

  useEffect(() => {
    loadListings();
  }, []);

  async function loadListings() {
    try {
      const res = await fetch(`${API_BASE}/marketplace`);
      const data = await res.json();
      setListings(data);
    } catch (err) {
      console.error('Ошибка загрузки:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await fetch(`${API_BASE}/marketplace`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
        }),
      });
      setFormData({ title: '', description: '', price: '', sellerName: '', sellerEmail: '' });
      setShowForm(false);
      await loadListings();
    } catch (err) {
      alert('Ошибка: ' + err);
    }
  }

  async function handleBoost(id: number) {
    try {
      await fetch(`${API_BASE}/marketplace/${id}/boost`, { method: 'POST' });
      await loadListings();
      alert('Объявление поднято в топ!');
    } catch (err) {
      alert('Ошибка: ' + err);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-white">🏪 Барахолка</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg"
        >
          {showForm ? 'Отмена' : '+ Разместить объявление'}
        </button>
      </div>

      {/* Форма добавления */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 rounded-xl p-6 border border-gray-800 mb-8 space-y-4"
        >
          <h2 className="text-white font-semibold mb-4">Новое объявление</h2>
          <input
            type="text"
            placeholder="Название *"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
          />
          <textarea
            placeholder="Описание"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="number"
              placeholder="Цена (₽) *"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
              className="bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
            />
            <input
              type="text"
              placeholder="Имя продавца *"
              value={formData.sellerName}
              onChange={(e) => setFormData({ ...formData, sellerName: e.target.value })}
              required
              className="bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
            />
            <input
              type="email"
              placeholder="Email *"
              value={formData.sellerEmail}
              onChange={(e) => setFormData({ ...formData, sellerEmail: e.target.value })}
              required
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
      )}

      {/* Список объявлений */}
      {loading && <div className="text-white text-center py-8">Загрузка...</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <div
            key={listing.id}
            className={`bg-gray-900 rounded-xl overflow-hidden border ${
              listing.isBoosted ? 'border-yellow-600' : 'border-gray-800'
            }`}
          >
            {listing.imageUrl ? (
              <img
                src={listing.imageUrl}
                alt={listing.title}
                className="w-full h-48 object-cover"
              />
            ) : (
              <div className="w-full h-48 bg-gray-800 flex items-center justify-center text-gray-600">
                🏍️
              </div>
            )}
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-white font-bold text-lg">{listing.title}</h3>
                {listing.isBoosted && (
                  <span className="bg-yellow-600 text-white text-xs px-2 py-1 rounded">
                    ⭐ TOP
                  </span>
                )}
              </div>
              <p className="text-gray-400 text-sm mb-3 line-clamp-2">{listing.description}</p>
              <div className="text-orange-500 font-bold text-xl mb-3">
                {listing.price?.toLocaleString('ru-RU')} ₽
              </div>
              <div className="text-gray-500 text-sm mb-3">
                📞 {listing.sellerName}
                <br />
                ✉️ {listing.sellerEmail}
              </div>
              <div className="text-gray-600 text-xs mb-3">
                📅 {new Date(listing.postedDate).toLocaleDateString('ru-RU')}
              </div>
              {!listing.isBoosted && (
                <button
                  onClick={() => handleBoost(listing.id)}
                  className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-2 rounded text-sm"
                >
                  ⭐ Поднять в топ (199₽)
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {!loading && listings.length === 0 && (
        <div className="text-gray-400 text-center py-12">
          Объявлений пока нет. Будьте первым!
        </div>
      )}
    </div>
  );
}