import React, { useState, useEffect } from 'react';
import { Car, Menu, X } from 'lucide-react';
import { Button } from './Button';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Car className="w-8 h-8 text-blue-600" />
            <span className={`text-2xl font-bold ${isScrolled ? 'text-gray-900' : 'text-gray-900'}`}>bookvin</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Можливості</a>
            <a href="#pricing" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Ціни</a>
            <a href="#" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Для СТО</a>
            <Button size="sm">Завантажити</Button>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-4 flex flex-col space-y-4 md:hidden shadow-xl">
           <a href="#features" className="text-gray-600 hover:text-blue-600 font-medium p-2" onClick={() => setMobileMenuOpen(false)}>Можливості</a>
           <a href="#pricing" className="text-gray-600 hover:text-blue-600 font-medium p-2" onClick={() => setMobileMenuOpen(false)}>Ціни</a>
           <a href="#" className="text-gray-600 hover:text-blue-600 font-medium p-2" onClick={() => setMobileMenuOpen(false)}>Для СТО</a>
           <Button className="w-full">Завантажити</Button>
        </div>
      )}
    </header>
  );
};