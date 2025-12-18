import React from 'react';
import { Scan, Sparkles, LayoutDashboard, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-20 reveal">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Всього 3 кроки до повного контролю</h2>
          <p className="text-gray-600 text-lg">Ніякої бюрократії. Тільки технології.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
           {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-1 bg-gradient-to-r from-gray-200 via-blue-200 to-gray-200 z-0"></div>

          {/* Step 1 */}
          <div className="relative z-10 flex flex-col items-center text-center group reveal delay-100">
            <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-xl shadow-blue-900/5 border-4 border-white mb-8 group-hover:scale-110 group-hover:border-blue-50 transition-all duration-300 relative">
              <Scan className="w-12 h-12 text-blue-600 transition-transform group-hover:rotate-12" />
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg">1</div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">Скануйте техпаспорт</h3>
            <p className="text-gray-600 max-w-xs leading-relaxed">bookvin миттєво розпізнає ваше авто і підтягне всю заводську інформацію.</p>
          </div>

          {/* Step 2 */}
          <div className="relative z-10 flex flex-col items-center text-center group reveal delay-200">
            <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-xl shadow-blue-900/5 border-4 border-white mb-8 group-hover:scale-110 group-hover:border-blue-50 transition-all duration-300 relative">
              <Sparkles className="w-12 h-12 text-indigo-600 transition-transform group-hover:scale-125" />
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg">2</div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">Отримайте AI-аналіз</h3>
            <p className="text-gray-600 max-w-xs leading-relaxed">Штучний інтелект проаналізує дані і сформує персональний план обслуговування.</p>
          </div>

          {/* Step 3 */}
          <div className="relative z-10 flex flex-col items-center text-center group reveal delay-300">
            <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-xl shadow-blue-900/5 border-4 border-white mb-8 group-hover:scale-110 group-hover:border-blue-50 transition-all duration-300 relative">
              <LayoutDashboard className="w-12 h-12 text-purple-600 transition-transform group-hover:-translate-y-1" />
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg">3</div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">Керуйте легко</h3>
            <p className="text-gray-600 max-w-xs leading-relaxed">Отримуйте розумні нагадування, ведіть облік та записуйтесь на СТО в кілька кліків.</p>
          </div>
        </div>
      </div>
    </section>
  );
};