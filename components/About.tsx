import React from 'react';
import { Award, Briefcase, Users, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2 relative">
             <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold-500"></div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold-500"></div>
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80" 
                  alt="Corporate Office" 
                  className="w-full h-auto object-cover grayscale hover:grayscale-0 transition duration-700 shadow-2xl"
                />
                <div className="absolute bottom-8 left-8 bg-white p-6 shadow-xl max-w-xs hidden md:block">
                  <p className="font-serif text-2xl font-bold text-royal-900">12+</p>
                  <p className="text-gray-500 text-sm uppercase tracking-wider mt-1">Лет безупречной работы</p>
                </div>
             </div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            <div>
              <h4 className="text-gold-600 uppercase tracking-widest text-sm font-bold mb-2">О компании</h4>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-royal-900 mb-6">Экспертиза.<br/>Конфиденциальность.<br/>Результат.</h2>
            </div>
            
            <div className="prose text-gray-600 leading-relaxed space-y-4">
              <p>
                Агентство «Рога и Копыта» — это команда высококвалифицированных юристов и экспертов по иммиграционному законодательству Великобритании. Мы специализируемся на решении сложных визовых вопросов, отказов и бизнес-иммиграции.
              </p>
              <p>
                Наш подход основан на глубоком понимании требований UKVI (UK Visas and Immigration). Мы не просто заполняем анкеты — мы разрабатываем индивидуальную стратегию подачи документов, минимизируя риски и обеспечивая положительный результат.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="text-gold-500 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h5 className="font-bold text-royal-900">Высокий процент одобрения</h5>
                  <p className="text-sm text-gray-500 mt-1">Более 98% успешных кейсов, включая сложные ситуации.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Briefcase className="text-gold-500 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h5 className="font-bold text-royal-900">Работа с бизнесом</h5>
                  <p className="text-sm text-gray-500 mt-1">Полное сопровождение корпоративных клиентов и релокация сотрудников.</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                   <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80" alt="Partner" className="w-full h-full object-cover" />
                 </div>
                 <div>
                   <p className="font-serif font-bold text-royal-900">Александр Волков</p>
                   <p className="text-xs text-gold-600 uppercase tracking-wider">Управляющий партнер</p>
                 </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;