import React from 'react';
import { Button } from './Button';
import { Car, Instagram, Facebook, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Final CTA */}
        <div className="bg-blue-600 rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto -mt-32 mb-20 shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">Напишіть ідеальну історію свого автомобіля.</h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Приєднуйтесь до тисяч водіїв, які вже заощаджують час, гроші та нерви з bookvin.
          </p>
          <Button variant="secondary" size="lg">
            🚀 Створити свою сервісну книгу (безкоштовно)
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Car className="w-8 h-8 text-blue-500" />
              <span className="text-2xl font-bold">bookvin</span>
            </div>
            <p className="text-gray-400 text-sm">
              Ваш надійний партнер у світі обслуговування авто. Економте, керуйте та продавайте вигідно.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Продукт</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Можливості</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Ціни</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Для бізнесу</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Відгуки</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Компанія</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Про нас</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Блог</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Кар'єра</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Контакти</a></li>
            </ul>
          </div>

          <div>
             <h4 className="font-bold mb-4">Слідкуйте за нами</h4>
             <div className="flex space-x-4">
               <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors">
                 <Instagram className="w-5 h-5" />
               </a>
               <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors">
                 <Facebook className="w-5 h-5" />
               </a>
               <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors">
                 <Twitter className="w-5 h-5" />
               </a>
             </div>
          </div>
        </div>

        <div className="pt-8 text-center text-gray-500 text-xs">
          <p>© 2024 bookvin Inc. Всі права захищено. Створено з любов'ю до авто в Україні.</p>
        </div>
      </div>
    </footer>
  );
};