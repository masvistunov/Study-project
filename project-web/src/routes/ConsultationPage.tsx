import { useState } from 'react';
import { consultationService } from '../services/consultationService';
import type { ConsultationTopic } from '../types/apiTypes';

const TOPIC_LABELS: Record<ConsultationTopic, string> = {
  SELECTION: 'Выбор мотоцикла',
  MAINTENANCE: 'Обслуживание',
  REPAIR: 'Ремонт',
  SAFETY: 'Безопасность',
  OTHER: 'Другое',
};

export function ConsultationPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'SELECTION' as ConsultationTopic,
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      await consultationService.create(formData);
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', topic: 'SELECTION', message: '' });
    } catch (err: any) {
      setError(err.message || 'Ошибка при отправке заявки');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-white mb-2">🎓 Заказ консультации</h1>
      <p className="text-gray-400 mb-8">
        Получите профессиональный совет по выбору, обслуживанию или ремонту мотоцикла
      </p>

      {success ? (
        <div className="bg-green-900/50 border border-green-700 text-green-200 rounded-xl p-8 text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-white mb-2">Заявка отправлена!</h2>
          <p className="text-gray-300 mb-6">
            Наш эксперт свяжется с вами в течение 24 часов по указанному email.
          </p>
          <button
            onClick={() => setSuccess(false)}
            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg"
          >
            Отправить ещё одну заявку
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-gray-900 rounded-xl p-6 border border-gray-800 space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-1">Имя *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Телефон</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
                placeholder="+7 (999) 123-45-67"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">Тема консультации *</label>
            <select
              value={formData.topic}
              onChange={(e) => setFormData({ ...formData, topic: e.target.value as ConsultationTopic })}
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
            >
              {(Object.keys(TOPIC_LABELS) as ConsultationTopic[]).map((t) => (
                <option key={t} value={t}>
                  {TOPIC_LABELS[t]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">Сообщение *</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              rows={5}
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              placeholder="Опишите ваш вопрос..."
            />
          </div>

          {error && <div className="bg-red-900/50 text-red-200 p-3 rounded">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            {loading ? 'Отправка...' : 'Отправить заявку'}
          </button>
        </form>
      )}
    </div>
  );
}
