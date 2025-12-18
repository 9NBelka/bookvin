import React from 'react';
import { Gift, CheckCircle2 } from 'lucide-react';

export const OriginStory: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-slate-50 to-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-2xl shadow-slate-200/50 reveal">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            
            <div className="lg:w-1/2">
              <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-semibold text-xs uppercase tracking-wide mb-6">
                Наша історія
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Народжено в автосервісі, <br/>
                <span className="text-blue-600">а не в IT-офісі.</span>
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  Ми керуємо мережею автосервісів і втомилися бачити, як водії втрачають гроші через відсутність простого інструменту для контролю. 
                </p>
                <p>
                  <strong className="text-gray-900">bookvin — це наша відповідь на тисячі прохань від реальних клієнтів:</strong> "Нагадайте мені про ТО", "Де моя історія?", "Чи справедлива ця ціна?".
                </p>
                <p className="border-l-4 border-blue-600 pl-4 italic text-gray-800">
                  Наша філософія проста: базовий контроль над автомобілем — це не розкіш, а необхідність.
                </p>
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
               <div className="bg-gray-900 rounded-3xl p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-blue-600 rounded-full blur-3xl opacity-50"></div>
                  
                  <h3 className="text-2xl font-bold mb-6 relative z-10">Саме тому ми вирішили:</h3>
                  
                  <div className="space-y-6 relative z-10">
                    <div className="flex items-start">
                      <div className="bg-green-500/20 p-2 rounded-lg mr-4 mt-1">
                        <Gift className="w-6 h-6 text-green-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-2 text-green-400">Електронна сервісна книга — БЕЗКОШТОВНА</h4>
                        <p className="text-gray-400 text-sm">Кожен автовласник має право на зручний облік без щомісячних платежів.</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-blue-500/20 p-2 rounded-lg mr-4 mt-1">
                        <CheckCircle2 className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-2 text-blue-300">Чесна монетизація</h4>
                        <p className="text-gray-400 text-sm">Ви платите лише за розширені преміум-функції, такі як AI-діагностика, якщо вони вам дійсно потрібні.</p>
                      </div>
                    </div>
                  </div>
               </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};