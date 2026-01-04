import React from 'react';
import { ChevronRight } from 'lucide-react';

interface HeroProps {
  onOpenModal: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  return (
    <section className="relative bg-royal-900 text-white min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image - London Architecture */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80" 
          alt="London Westminster" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-royal-900 via-royal-900/80 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative w-full">
        <div className="w-full lg:w-3/4 py-12">
          <div className="inline-block px-3 py-1 border border-gold-500/50 rounded-sm text-gold-400 text-xs uppercase tracking-[0.2em] mb-6">
            UK Immigration Services
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 leading-tight">
            Ваш надежный партнер <br/>
            <span className="text-gold-400 drop-shadow-md">
              в Великобритании
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 font-light mb-10 max-w-2xl leading-relaxed">
            Профессиональный визовый консалтинг, юридическое сопровождение бизнеса и помощь в релокации. Мы обеспечиваем безупречную подготовку документов для самых требовательных клиентов.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onOpenModal}
              className="bg-gold-500 hover:bg-gold-600 text-white px-10 py-4 rounded-sm font-medium transition-all duration-300 shadow-lg text-sm tracking-widest uppercase"
            >
              Получить консультацию
            </button>
            <a 
              href="#services"
              className="group flex items-center justify-center px-10 py-4 border border-white/20 hover:border-gold-500 hover:text-gold-400 text-white rounded-sm transition-all duration-300 text-sm tracking-widest uppercase"
            >
              Наши услуги <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;