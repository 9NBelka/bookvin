import React from 'react';
import { Star, ShieldCheck, Zap, Wrench } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-32 pb-20 lg:pt-40 lg:pb-32">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[100px] mix-blend-multiply animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-400/20 rounded-full blur-[100px] mix-blend-multiply animate-pulse" style={{ animationDuration: '10s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl reveal active">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-50 border border-orange-100 text-orange-700 text-sm font-medium mb-6 animate-slide-up shadow-sm">
              <Wrench className="w-4 h-4 mr-2" />
              Створено реальним автосервісом
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.1] mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Професійна сервісна книга у вашому смартфоні.
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Ми створили bookvin на прохання тисяч наших клієнтів. В основі — не просто алгоритми, а <span className="font-semibold text-gray-900">регламенти автовиробників</span> та досвід обслуговування тисяч авто.
            </p>

            <div className="p-4 bg-white rounded-2xl border border-blue-100 shadow-sm mb-8 animate-slide-up" style={{ animationDelay: '0.25s' }}>
               <p className="text-gray-800 font-medium flex items-center">
                 <ShieldCheck className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" />
                 <span>Вчасно обслужене авто запобігає <span className="text-blue-600 font-bold mx-1">90%</span> дорогих ремонтів.</span>
               </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-blue-500/20 transform hover:-translate-y-1 transition-all duration-300">
                🚀 Створити свою сервісну книгу (безкоштовно)
              </Button>
            </div>

            <div className="flex items-center space-x-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="flex -space-x-3 hover:space-x-1 transition-all duration-300">
                 {[1, 2, 3, 4].map((i) => (
                   <img key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-white shadow-md transition-transform hover:scale-110 z-0 hover:z-10" src={`https://picsum.photos/100/100?random=${i}`} alt="User" />
                 ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center text-yellow-500 text-base">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="ml-1 font-bold text-gray-900">4.9/5</span>
                </div>
                <p className="text-sm text-gray-500">Вибір досвідчених водіїв</p>
              </div>
            </div>
          </div>

          {/* Visual Content - Floating Phone */}
          <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none perspective-1000 reveal delay-200">
             <div className="animate-float relative z-10">
                {/* Decorative Elements behind phone */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-100/50 to-transparent rounded-full blur-3xl"></div>

                {/* Floating Cards - Decorations */}
                <div className="absolute -left-8 top-20 bg-white p-4 rounded-2xl shadow-xl z-20 animate-bounce-slow hidden sm:block border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <ShieldCheck className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase">Регламент</p>
                      <p className="text-sm font-bold text-gray-900">ТО пройдено</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -right-4 bottom-32 bg-white p-4 rounded-2xl shadow-xl z-20 animate-pulse hidden sm:block border border-gray-100" style={{ animationDuration: '4s' }}>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Wrench className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-semibold uppercase">Рекомендація</p>
                      <p className="text-sm font-bold text-gray-900">Заміна ГРМ через 2 тис.</p>
                    </div>
                  </div>
                </div>

                {/* Phone Frame */}
                <div className="relative mx-auto border-gray-900 bg-gray-900 border-[12px] rounded-[3rem] h-[650px] w-[320px] shadow-2xl overflow-hidden transform rotate-[-3deg] hover:rotate-0 transition-transform duration-700">
                  <div className="absolute top-0 w-full h-8 bg-gray-900 z-20 rounded-t-[2.5rem]"></div>
                  <div className="h-full w-full bg-slate-50 relative overflow-hidden">
                    
                    {/* App Header */}
                    <div className="bg-gradient-to-br from-slate-800 to-gray-900 h-1/2 w-full absolute top-0 rounded-b-[3rem] p-6 pt-12 text-white">
                       <div className="flex justify-between items-start mb-6">
                         <div>
                           <p className="text-gray-400 text-sm font-medium">Моя Сервісна Книга</p>
                           <h3 className="text-xl font-bold">Toyota Camry</h3>
                         </div>
                         <div className="bg-white/10 backdrop-blur-md p-2 rounded-xl">
                           <CarIcon className="w-6 h-6 text-white" />
                         </div>
                       </div>
                       
                       <div className="text-center mt-6">
                         <div className="inline-block px-6 py-2 rounded-full bg-green-500/20 border border-green-500/50 backdrop-blur-md relative">
                           <span className="text-green-400 font-bold text-sm tracking-wide uppercase">Ідеальний стан</span>
                         </div>
                         <p className="text-gray-400 text-xs mt-3 max-w-[200px] mx-auto">Наступне ТО згідно регламенту через 4,500 км</p>
                       </div>
                    </div>

                    {/* App Content Cards */}
                    <div className="absolute bottom-0 w-full h-1/2 px-4 pb-6 flex flex-col justify-end space-y-3">
                       <div className="bg-white p-4 rounded-2xl shadow-lg transform translate-y-2 hover:-translate-y-1 transition-transform border-l-4 border-blue-600">
                          <div className="flex justify-between items-start">
                            <div>
                                <span className="text-gray-500 text-xs font-bold uppercase block mb-1">Історія обслуговування</span>
                                <span className="text-gray-900 font-bold text-sm">Заміна масла та фільтрів</span>
                                <span className="text-gray-400 text-xs block mt-1">Офіційний сервіс • 10.05.2024</span>
                            </div>
                          </div>
                       </div>

                       <div className="bg-white p-4 rounded-2xl shadow-lg flex items-center justify-between transform hover:-translate-y-1 transition-transform border-l-4 border-orange-500">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
                              <Zap className="w-5 h-5 text-orange-500" />
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 text-sm">Порада механіка</p>
                              <p className="text-xs text-gray-500">Перевірити рівень антифризу</p>
                            </div>
                          </div>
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

// Simple internal icons for the mockup
const CarIcon = ({className}: {className?: string}) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
);