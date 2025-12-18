import React from 'react';
import { AlertCircle, HelpCircle, DollarSign, TrendingDown } from 'lucide-react';
import { PainPoint } from '../types';

const points: PainPoint[] = [
  {
    title: 'Тривога через невідомість',
    description: '"Що це за стук? Це серйозно? Скільки коштуватиме ремонт?" — думки, які псують будь-яку поїздку.',
    iconName: 'HelpCircle'
  },
  {
    title: 'Недовіра до автосервісів',
    description: '"Мені точно не нав\'язують зайві послуги? Ця ціна справедлива?" — сумніви, які змушують почуватися обманутим.',
    iconName: 'AlertCircle'
  },
  {
    title: 'Втрата часу та грошей',
    description: 'Збереження паперових чеків, забуті дати ТО і, на СТО авто не обслуговують, а тільки ремонтують, і як результат, — несподівані та дорогі поломки.',
    iconName: 'DollarSign'
  },
  {
    title: 'Втрату вартості авто',
    description: 'При продажу авто без прозорої сервісної історії ви просто даруєте покупцю до 20% його реальної вартості.',
    iconName: 'TrendingDown'
  }
];

export const PainPoints: React.FC = () => {
  const getIcon = (name: string) => {
    const className = "w-7 h-7";
    switch(name) {
      case 'HelpCircle': return <HelpCircle className={`${className} text-orange-500`} />;
      case 'AlertCircle': return <AlertCircle className={`${className} text-red-500`} />;
      case 'DollarSign': return <DollarSign className={`${className} text-green-600`} />;
      case 'TrendingDown': return <TrendingDown className={`${className} text-purple-500`} />;
      default: return null;
    }
  };

  const getBgColor = (name: string) => {
    switch(name) {
      case 'HelpCircle': return "bg-orange-100";
      case 'AlertCircle': return "bg-red-100";
      case 'DollarSign': return "bg-green-100";
      case 'TrendingDown': return "bg-purple-100";
      default: return "bg-gray-100";
    }
  };

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Знайоме відчуття?</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Володіння автомобілем має дарувати свободу, а не головний біль. 
            <br className="hidden md:block" />
            Але надто часто це перетворюється на <span className="text-red-500 font-semibold decoration-red-200 underline decoration-wavy">постійний стрес</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((point, idx) => (
            <div 
              key={idx} 
              className={`group p-8 rounded-3xl border border-gray-100 bg-white shadow-sm hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-2 reveal delay-${(idx + 1) * 100}`}
            >
              <div className={`mb-6 w-16 h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-3 ${getBgColor(point.iconName)}`}>
                {getIcon(point.iconName)}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">{point.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};