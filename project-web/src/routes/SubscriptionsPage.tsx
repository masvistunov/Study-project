import { useState } from 'react';

const API_BASE = 'http://localhost:8080/api/v1';

interface Plan {
  tier: string;
  name: string;
  price: number;
  features: string[];
  color: string;
}

const plans: Plan[] = [
  {
    tier: 'FREE',
    name: 'Базовый',
    price: 0,
    features: [
      'Доступ к каталогу',
      'Просмотр видео',
      'Участие в поездках',
      '3 консультации в месяц',
    ],
    color: 'gray',
  },
  {
    tier: 'PRO',
    name: 'Профи',
    price: 999,
    features: [
      'Всё из Базового',
      'Безлимит консультаций',
      'Приоритет в очереди',
      'Скидка 10% у партнёров',
      'Без рекламы',
    ],
    color: 'orange',
  },
  {
    tier: 'MASTER',
    name: 'Мастер',
    price: 2999,
    features: [
      'Всё из Профи',
      'Персональный менеджер',
      'Аналитика и отчёты',
      'Обучающие материалы',
      'Скидка 20% у партнёров',
      'VIP-поддержка',
    ],
    color: 'purple',
  },
];

export function SubscriptionsPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [userId] = useState(1);

  async function handleSubscribe(tier: string) {
    try {
      const res = await fetch(`${API_BASE}/subscriptions/user/${userId}/tier/${tier}`, {
        method: 'POST',
      });
      const data = await res.json();
      setSelectedPlan(tier);
      alert(`Подписка ${tier} оформлена до ${data.endDate}!`);
    } catch (err) {
      alert('Ошибка: ' + err);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-3xl font-bold text-white mb-2 text-center">
        Тарифные планы
      </h1>
      <p className="text-gray-400 mb-12 text-center">
        Выберите подходящий тариф для максимального опыта
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.tier}
            className={`bg-gray-900 rounded-xl p-6 border-2 ${
              selectedPlan === plan.tier
                ? 'border-orange-600'
                : plan.color === 'orange'
                ? 'border-orange-600'
                : 'border-gray-800'
            } relative`}
          >
            {plan.tier === 'PRO' && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-600 text-white text-xs px-3 py-1 rounded-full">
                ПОПУЛЯРНЫЙ
              </div>
            )}

            <h2 className="text-white font-bold text-2xl mb-2">{plan.name}</h2>
            <div className="text-gray-400 text-sm mb-4">
              {plan.tier === 'FREE' ? 'Бесплатно' : `${plan.price} ₽/мес`}
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="text-gray-300 flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleSubscribe(plan.tier)}
              disabled={selectedPlan === plan.tier}
              className={`w-full py-3 rounded-lg font-semibold ${
                selectedPlan === plan.tier
                  ? 'bg-green-600 text-white'
                  : plan.color === 'orange'
                  ? 'bg-orange-600 hover:bg-orange-700 text-white'
                  : 'bg-gray-700 hover:bg-gray-600 text-white'
              } disabled:opacity-75`}
            >
              {selectedPlan === plan.tier ? '✓ Активно' : 'Выбрать'}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-gray-900 rounded-xl p-6 border border-gray-800">
        <h2 className="text-white font-bold text-xl mb-4">
          Часто задаваемые вопросы
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-orange-500 font-semibold mb-1">
              Можно ли отменить подписку?
            </h3>
            <p className="text-gray-400 text-sm">
              Да, вы можете отменить подписку в любой момент. Доступ сохранится до конца оплаченного периода.
            </p>
          </div>
          <div>
            <h3 className="text-orange-500 font-semibold mb-1">
              Как работает автопродление?
            </h3>
            <p className="text-gray-400 text-sm">
              Подписка автоматически продлевается каждый месяц. Вы получите уведомление за 3 дня до списания.
            </p>
          </div>
          <div>
            <h3 className="text-orange-500 font-semibold mb-1">
              Есть ли возврат средств?
            </h3>
            <p className="text-gray-400 text-sm">
              Возврат возможен в течение 7 дней после оплаты, если вы не использовали премиум-функции.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}