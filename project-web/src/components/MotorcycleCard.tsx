import type { Motorcycle } from '../types/apiTypes';

interface MotorcycleCardProps {
  motorcycle: Motorcycle;
  onClick?: () => void;
}

export function MotorcycleCard({ motorcycle, onClick }: MotorcycleCardProps) {
  const difficultyColors = {
    BEGINNER: 'bg-green-500',
    INTERMEDIATE: 'bg-yellow-500',
    ADVANCED: 'bg-red-500',
  };

  const categoryLabels = {
    SPORT: 'Спорт',
    NAKED: 'Нейкед',
    TOURING: 'Турист',
    CRUISER: 'Круизер',
    ENDURO: 'Эндуро',
    SCOOTER: 'Скутер',
  };

  return (
    <div
      onClick={onClick}
      className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border border-gray-800"
    >
      {/* Изображение */}
      <div className="relative h-48 bg-gray-800">
        {motorcycle.image ? (
          <img
            src={motorcycle.image}
            alt={`${motorcycle.brand} ${motorcycle.model}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600">
            Нет фото
          </div>
        )}

        {/* Бейджи */}
        <div className="absolute top-2 left-2 flex gap-2">
          {motorcycle.isNew && (
            <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
              NEW
            </span>
          )}
          {motorcycle.isPopular && (
            <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
              🔥 Популярный
            </span>
          )}
        </div>

        {/* Сложность */}
        <div className={`absolute top-2 right-2 ${difficultyColors[motorcycle.difficulty]} text-white text-xs px-2 py-1 rounded-full`}>
          {motorcycle.difficulty === 'BEGINNER' && 'Для новичков'}
          {motorcycle.difficulty === 'INTERMEDIATE' && 'Средний'}
          {motorcycle.difficulty === 'ADVANCED' && 'Продвинутый'}
        </div>
      </div>

      {/* Контент */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-white font-bold text-lg">{motorcycle.brand}</h3>
            <p className="text-gray-400 text-sm">{motorcycle.model}</p>
          </div>
          <span className="text-gray-500 text-sm">{motorcycle.manufactureYear}</span>
        </div>

        <p className="text-gray-500 text-xs mb-3">{categoryLabels[motorcycle.category]}</p>

        {/* Характеристики */}
        <div className="grid grid-cols-3 gap-2 mb-3 text-xs">
          <div className="bg-gray-800 rounded p-2 text-center">
            <div className="text-gray-500">Двигатель</div>
            <div className="text-white font-semibold">{motorcycle.engineCapacity} см³</div>
          </div>
          <div className="bg-gray-800 rounded p-2 text-center">
            <div className="text-gray-500">Мощность</div>
            <div className="text-white font-semibold">{motorcycle.power} л.с.</div>
          </div>
          <div className="bg-gray-800 rounded p-2 text-center">
            <div className="text-gray-500">Вес</div>
            <div className="text-white font-semibold">{motorcycle.weight} кг</div>
          </div>
        </div>

        {/* Цена */}
        {motorcycle.priceUsedAvg && (
          <div className="border-t border-gray-800 pt-3">
            <div className="text-gray-500 text-xs">Средняя цена б/у</div>
            <div className="text-orange-500 font-bold text-lg">
              {motorcycle.priceUsedAvg.toLocaleString('ru-RU')} ₽
            </div>
          </div>
        )}
      </div>
    </div>
  );
}