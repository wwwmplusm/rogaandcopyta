import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-royal-900 text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="mb-6 md:mb-0">
             <h2 className="text-xl font-serif font-bold text-white mb-2">ROGA & KOPYTA</h2>
             <p className="text-gray-400 text-sm">Visa Consulting Group • Est. 2012</p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 md:gap-12 text-sm text-gray-400">
            <a href="#" className="hover:text-gold-500 transition">Политика конфиденциальности</a>
            <a href="#" className="hover:text-gold-500 transition">Публичная оферта</a>
            <a href="#" className="hover:text-gold-500 transition">Отказ от ответственности</a>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
           <p>© 2012–2025, ООО «Рога и Копыта». Все права защищены.</p>
           <p className="mt-2 md:mt-0">Москва, Пресненская наб., 12</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;