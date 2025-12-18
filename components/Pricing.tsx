import React from 'react';
import { Check, X, Star } from 'lucide-react';
import { PricingTier } from '../types';
import { Button } from './Button';

const tiers: PricingTier[] = [
  {
    name: 'Free',
    subtitle: 'Ідеальний старт',
    price: '0 ₴',
    features: [
      { text: 'Гараж на 1 автомобіль', included: true },
      { text: 'Ручний ввід витрат та ТО', included: true },
      { text: '3 AI-діагностики на місяць', included: true },
      { text: 'Стандартні нагадування', included: true },
      { text: 'Хмарне резервне копіювання', included: true },
      { text: 'Сканер чеків (OCR)', included: false },
      { text: 'Аналіз по VIN', included: false },
    ]
  },
  {
    name: 'bookvin Pro',
    subtitle: 'Для тих, хто любить своє авто',
    price: '199 ₴',
    isPopular: true,
    features: [
      { text: 'Безлімітний гараж для всієї родини', included: true },
      { text: 'Автоматизація: сканер чеків (OCR)', included: true },
      { text: 'Повний AI-пакет: безлімітні чати', included: true },
      { text: 'Прогнози поломок', included: true },
      { text: 'Режим "Помічник при покупці"', included: true },
      { text: 'GPS-трекінг пробігу', included: true },
      { text: 'Експорт історії в PDF', included: true },
    ]
  }
];

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Інвестиція, яка окупається з першого попередженого ремонту</h2>
          <p className="text-gray-600 text-lg">Почніть безкоштовно. Розкрийте всю міць з PRO.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-center">
          {tiers.map((tier, idx) => (
            <div 
              key={idx} 
              className={`rounded-3xl p-8 relative flex flex-col transition-all duration-300 reveal delay-${idx * 200} ${
                tier.isPopular 
                  ? 'bg-gray-900 text-white shadow-2xl shadow-blue-900/20 scale-100 md:scale-110 z-10 border border-gray-800' 
                  : 'bg-white text-gray-900 border border-gray-200 hover:border-blue-200 hover:shadow-xl'
              }`}
            >
              {tier.isPopular && (
                <div className="absolute top-0 right-0 left-0 flex justify-center -mt-4 animate-bounce-slow">
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide shadow-lg flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" /> Рекомендовано
                  </span>
                </div>
              )}
              
              <div className="mb-8 pt-2">
                <h3 className="text-2xl font-bold">{tier.name}</h3>
                <p className={`text-sm mt-2 font-medium ${tier.isPopular ? 'text-blue-200' : 'text-gray-500'}`}>{tier.subtitle}</p>
                <div className="mt-6 flex items-baseline">
                  <span className="text-5xl font-extrabold tracking-tight">{tier.price}</span>
                  {tier.price !== '0 ₴' && <span className="text-lg opacity-70 ml-1 font-medium">/міс</span>}
                </div>
              </div>

              <div className="flex-1 space-y-5 mb-10">
                {tier.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start group">
                    <div className={`p-1 rounded-full mr-3 flex-shrink-0 transition-colors ${
                      feature.included 
                        ? (tier.isPopular ? 'bg-blue-600/30 text-blue-300' : 'bg-blue-100 text-blue-600') 
                        : 'bg-transparent text-gray-300'
                    }`}>
                       {feature.included ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                    </div>
                    <span className={`text-sm leading-tight transition-colors ${
                      !feature.included 
                        ? 'text-gray-400 decoration-slate-400 line-through opacity-60' 
                        : (tier.isPopular ? 'text-gray-200 group-hover:text-white' : 'text-gray-700 group-hover:text-gray-900')
                    }`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <Button 
                variant={tier.isPopular ? 'primary' : 'outline'}
                className={`w-full py-4 text-lg shadow-none ${tier.isPopular ? 'bg-blue-600 hover:bg-blue-500 border-transparent' : 'border-gray-200 hover:border-blue-500 hover:text-blue-600'}`}
              >
                {tier.isPopular ? '✨ Спробувати PRO 7 днів безкоштовно' : '🚀 Почати безкоштовно'}
              </Button>
              
              {tier.isPopular && <p className="text-center text-xs text-gray-500 mt-4">7 днів безкоштовно, скасуйте будь-коли</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};