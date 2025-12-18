import React from 'react';
import { Button } from './Button';
import { Briefcase } from 'lucide-react';

export const ForBusiness: React.FC = () => {
  return (
    <section className="py-20 bg-blue-600 text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/600?blur=5')] opacity-10 bg-cover bg-center"></div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-2 text-blue-200 mb-4 font-semibold uppercase tracking-wider text-sm">
              <Briefcase className="w-4 h-4" />
              <span>Для бізнесу</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ви власник або керівник СТО?</h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Отримуйте клієнтів, які вже знають, що їм потрібно. Приєднуйтесь до партнерської мережі bookvin. Отримуйте "гарячі" заявки з готовим AI-звітом про проблему, оптимізуйте завантаження та забудьте про втрати.
            </p>
            <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              🤝 Стати партнером bookvin
            </Button>
          </div>
          <div className="hidden md:block">
            {/* Visual element representing business connection */}
            <div className="w-64 h-64 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
              <div className="text-center">
                 <div className="text-5xl font-bold mb-2">+30%</div>
                 <div className="text-sm opacity-80">Завантаження СТО</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};