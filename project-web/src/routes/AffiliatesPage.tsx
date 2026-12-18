import { useEffect, useState } from 'react';

const API_BASE = 'http://localhost:8080/api/v1';

interface AffiliateLink {
  id: number;
  productName: string;
  affiliateUrl: string;
  imageUrl?: string;
  price?: number;
  shopName: string;
  category: string;
  motorcycleId?: number;
}

const CATEGORY_LABELS: Record<string, string> = {
  PARTS: 'Запчасти',
  GEAR: 'Экипировка',
  ACCESSORIES: 'Аксессуары',
  OIL: 'Масла',
  TIRES: 'Шины',
};

export function AffiliatesPage() {
  const [links, setLinks] = useState<AffiliateLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('');

  useEffect(() => {
    loadLinks();
  }, []);

  async function loadLinks() {
    try {
      const url = filter
        ? `${API_BASE}/affiliates/category/${filter}`
        : `${API_BASE}/affiliates/category/GEAR`;
      const res = await fetch(url);
      const data = await res.json();
      setLinks(data);
    } catch (err) {
      console.error('Ошибка:', err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-white mb-2">
        🤝 Партнёрская программа
      </h1>
      <p className="text-gray-400 mb-8">
        Рекомендуемые товары от проверенных магазинов
      </p>

      {/* Фильтр по категориям */}
      <div className="flex flex-wrap gap-2 mb-6">
        {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-4 py-2 rounded-lg text-sm ${
              filter === key
                ? 'bg-orange-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading && <div className="text-white text-center py-8">Загрузка...</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {links.map((link) => (
          <div
            key={link.id}
            className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-orange-600 transition"
          >
            {link.imageUrl ? (
              <img
                src={link.imageUrl}
                alt={link.productName}
                className="w-full h-48 object-cover"
              />
            ) : (
              <div className="w-full h-48 bg-gray-800 flex items-center justify-center text-gray-600">
                📦
              </div>
            )}
            <div className="p-4">
              <h3 className="text-white font-semibold mb-2 line-clamp-2">
                {link.productName}
              </h3>
              <div className="text-gray-500 text-sm mb-2">
                {CATEGORY_LABELS[link.category] || link.category}
              </div>
              {link.price && (
                <div className="text-orange-500 font-bold text-lg mb-3">
                  {link.price.toLocaleString('ru-RU')} ₽
                </div>
              )}
              <div className="text-gray-400 text-sm mb-3">🏪 {link.shopName}</div>
              <a
                href={link.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-orange-600 hover:bg-orange-700 text-white text-center py-2 rounded-lg"
              >
                Перейти в магазин
              </a>
            </div>
          </div>
        ))}
      </div>

      {!loading && links.length === 0 && (
        <div className="text-gray-400 text-center py-12">
          Товаров пока нет. Выберите другую категорию.
        </div>
      )}
    </div>
  );
}