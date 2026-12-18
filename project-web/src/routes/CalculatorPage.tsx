import { useState } from 'react';

const API_BASE = 'http://localhost:8080/api/v1';

export function CalculatorPage() {
  const [input, setInput] = useState({
    price: '850000',
    years: '3',
    insuranceYearly: '30000',
    monthlyMileage: '1000',
    fuelConsumption: '5.5',
    fuelPrice: '65',
    maintenanceYearly: '50000',
    gearCost: '100000',
  });
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/calculator/ownership`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          price: parseFloat(input.price),
          years: parseInt(input.years),
          insuranceYearly: parseFloat(input.insuranceYearly),
          monthlyMileage: parseInt(input.monthlyMileage),
          fuelConsumption: parseFloat(input.fuelConsumption),
          fuelPrice: parseFloat(input.fuelPrice),
          maintenanceYearly: parseFloat(input.maintenanceYearly),
          gearCost: parseFloat(input.gearCost),
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      alert('Ошибка: ' + err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-white mb-2">
        Калькулятор стоимости владения
      </h1>
      <p className="text-gray-400 mb-8">
        Рассчитайте реальные расходы на содержание мотоцикла
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <form
          onSubmit={handleCalculate}
          className="bg-gray-900 rounded-xl p-6 border border-gray-800 space-y-4"
        >
          <h2 className="text-white font-semibold mb-4">Параметры</h2>

          <div>
            <label className="block text-gray-400 text-sm mb-1">
              Цена мотоцикла (руб)
            </label>
            <input
              type="number"
              value={input.price}
              onChange={(e) => setInput({ ...input, price: e.target.value })}
              required
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">
                Срок владения (лет)
              </label>
              <input
                type="number"
                value={input.years}
                onChange={(e) => setInput({ ...input, years: e.target.value })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">
                Страховка в год (руб)
              </label>
              <input
                type="number"
                value={input.insuranceYearly}
                onChange={(e) => setInput({ ...input, insuranceYearly: e.target.value })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">
                Пробег в месяц (км)
              </label>
              <input
                type="number"
                value={input.monthlyMileage}
                onChange={(e) => setInput({ ...input, monthlyMileage: e.target.value })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">
                Расход (л/100км)
              </label>
              <input
                type="number"
                step="0.1"
                value={input.fuelConsumption}
                onChange={(e) => setInput({ ...input, fuelConsumption: e.target.value })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-1">
                Цена топлива (руб/л)
              </label>
              <input
                type="number"
                step="0.01"
                value={input.fuelPrice}
                onChange={(e) => setInput({ ...input, fuelPrice: e.target.value })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">
                ТО в год (руб)
              </label>
              <input
                type="number"
                value={input.maintenanceYearly}
                onChange={(e) => setInput({ ...input, maintenanceYearly: e.target.value })}
                className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-1">
              Экипировка (руб)
            </label>
            <input
              type="number"
              value={input.gearCost}
              onChange={(e) => setInput({ ...input, gearCost: e.target.value })}
              className="w-full bg-gray-800 text-white rounded px-4 py-2 border border-gray-700"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            {loading ? 'Расчет...' : 'Рассчитать'}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
            <h2 className="text-white font-bold text-xl mb-4">Результат</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-300 border-b border-gray-800 pb-2">
                <span>Амортизация/мес:</span>
                <span className="text-white font-semibold">
                  {result.monthlyPurchaseCost?.toLocaleString('ru-RU')} руб
                </span>
              </div>
              <div className="flex justify-between text-gray-300 border-b border-gray-800 pb-2">
                <span>Топливо/мес:</span>
                <span className="text-white font-semibold">
                  {result.monthlyFuelCost?.toLocaleString('ru-RU')} руб
                </span>
              </div>
              <div className="flex justify-between text-gray-300 border-b border-gray-800 pb-2">
                <span>Страховка/мес:</span>
                <span className="text-white font-semibold">
                  {result.monthlyInsuranceCost?.toLocaleString('ru-RU')} руб
                </span>
              </div>
              <div className="flex justify-between text-gray-300 border-b border-gray-800 pb-2">
                <span>ТО/мес:</span>
                <span className="text-white font-semibold">
                  {result.monthlyMaintenanceCost?.toLocaleString('ru-RU')} руб
                </span>
              </div>
              <div className="flex justify-between text-gray-300 border-b border-gray-800 pb-2">
                <span>Экипировка/мес:</span>
                <span className="text-white font-semibold">
                  {result.monthlyGearCost?.toLocaleString('ru-RU')} руб
                </span>
              </div>
              <div className="pt-4 space-y-3">
                <div className="flex justify-between text-white font-bold text-lg">
                  <span>Итого в месяц:</span>
                  <span className="text-orange-500">
                    {result.totalMonthlyCost?.toLocaleString('ru-RU')} руб
                  </span>
                </div>
                <div className="flex justify-between text-white font-bold text-lg">
                  <span>Итого в год:</span>
                  <span className="text-orange-500">
                    {result.totalYearlyCost?.toLocaleString('ru-RU')} руб
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}