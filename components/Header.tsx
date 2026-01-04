import React, { useState } from 'react';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onOpenModal: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenModal }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-12 h-12 bg-royal-900 rounded-sm flex items-center justify-center text-gold-500 font-serif font-bold text-2xl border border-gold-500/30">
              R
            </div>
            <div>
              <h1 className="text-xl font-bold text-royal-900 leading-none tracking-wide font-serif">ROGA & KOPYTA</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold-600 mt-1">Visa Consulting Group</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-10 items-center">
            <div className="relative group cursor-pointer h-full flex items-center">
              <span className="flex items-center text-gray-800 hover:text-gold-600 font-medium transition duration-300">
                Услуги <ChevronDown size={14} className="ml-1 opacity-60" />
              </span>
              <div className="absolute left-0 top-full mt-0 pt-2 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left z-50">
                <div className="bg-white border border-gray-100 rounded-sm shadow-xl py-3">
                  <a href="#prices" className="block px-6 py-3 text-sm text-gray-600 hover:text-royal-900 hover:bg-gray-50 transition">Туристические визы</a>
                  <a href="#prices" className="block px-6 py-3 text-sm text-gray-600 hover:text-royal-900 hover:bg-gray-50 transition">Студенческие визы</a>
                  <a href="#prices" className="block px-6 py-3 text-sm text-gray-600 hover:text-royal-900 hover:bg-gray-50 transition">Бизнес иммиграция</a>
                  <a href="#prices" className="block px-6 py-3 text-sm text-gray-600 hover:text-royal-900 hover:bg-gray-50 transition">Global Talent</a>
                </div>
              </div>
            </div>
            <a href="#about" className="text-gray-800 hover:text-gold-600 font-medium transition duration-300">О компании</a>
            <a href="#contacts" className="text-gray-800 hover:text-gold-600 font-medium transition duration-300">Контакты</a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-8">
            <div className="text-right">
              <a href="tel:+74950000000" className="block text-royal-900 font-serif font-bold text-lg hover:text-gold-600 transition">+7 (495) 000-00-00</a>
              <span className="text-xs text-gray-400 uppercase tracking-wider">Ежедневно 10:00 - 19:00</span>
            </div>
            <button 
              onClick={onOpenModal}
              className="bg-royal-900 hover:bg-gold-600 text-white px-8 py-3 rounded-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg text-sm tracking-wide"
            >
              ОСТАВИТЬ ЗАЯВКУ
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-royal-900 hover:text-gold-600 transition"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-2xl h-screen">
          <div className="px-6 pt-6 pb-6 space-y-6">
            <a href="#services" className="block text-xl font-serif text-royal-900 border-b border-gray-100 pb-2">Услуги</a>
            <a href="#about" className="block text-xl font-serif text-royal-900 border-b border-gray-100 pb-2">О компании</a>
            <a href="#contacts" className="block text-xl font-serif text-royal-900 border-b border-gray-100 pb-2">Контакты</a>
            
            <div className="mt-8">
               <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">Консультации</p>
               <a href="tel:+74950000000" className="block text-2xl font-serif font-bold text-royal-900 mb-6 flex items-center gap-2">
                 +7 (495) 000-00-00
               </a>
               <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenModal();
                }}
                className="w-full bg-gold-500 text-white py-4 rounded-sm font-bold text-center uppercase tracking-widest hover:bg-gold-600 transition"
               >
                 Оставить заявку
               </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;