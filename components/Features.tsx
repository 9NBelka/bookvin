import React from 'react';
import { Book, Database, ShieldAlert, ScanLine } from 'lucide-react';
import { FeatureItem } from '../types';

const features: FeatureItem[] = [
  {
    title: 'Електронна Сервісна Книга',
    description: 'Незамінний помічник. Повна історія обслуговування, яка завжди під рукою. Підвищує залишкову вартість авто при продажу.',
    iconName: 'Book'
  },
  {
    title: 'Регламент від Виробника',
    description: 'Забудьте про здогадки. Додаток чітко скаже, коли міняти ГРМ, рідини та свічки саме для вашої моделі авто.',
    iconName: 'Database'
  },
  {
    title: 'Попередження Поломок',
    description: 'Аналізуючи дані тисяч подібних авто, система попередить про типові слабкі місця вашої моделі до того, як вони стануть проблемою.',
    iconName: 'ShieldAlert'
  },
  {
    title: 'Контроль Витрат (OCR)',
    description: 'Зберігайте чеки простим фотографуванням. Розумійте реальну вартість володіння кілометром пробігу.',
    iconName: 'ScanLine'
  }
];

export const Features: React.FC = () => {
  const getIcon = (name: string) => {
     switch(name) {
      case 'Book': return <Book className="w-6 h-6 text-white" />;
      case 'Database': return <Database className="w-6 h-6 text-white" />;
      case 'ShieldAlert': return <ShieldAlert className="w-6 h-6 text-white" />;
      case 'ScanLine': return <ScanLine className="w-6 h-6 text-white" />;
      default: return null;
    }
  };

  return (
    <section id="features" className="py-24 bg-gray-900 text-white relative overflow-hidden">
       {/* Background accent */}
       <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-full max-w-7xl opacity-40 pointer-events-none">
          <div className="absolute top-20 left-20 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[128px] animate-pulse" style={{ animationDuration: '4s' }}></div>
          <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-indigo-600 rounded-full blur-[128px] animate-pulse" style={{ animationDuration: '6s' }}></div>
       </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 reveal">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            Все найважливіше <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">для правильного догляду за авто.</span>
          </h2>
          <p className="text-xl text-gray-400">
            Функціонал, перевірений часом та тисячами водіїв. Жодних зайвих фіч — тільки те, що реально економить гроші.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className={`group relative overflow-hidden p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 reveal delay-${idx * 100}`}
            >
              {/* Hover Glow Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative flex flex-col sm:flex-row gap-6 items-start">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-900/50 group-hover:scale-110 transition-transform duration-300">
                    {getIcon(feature.iconName)}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-blue-200 transition-colors">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-lg">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};