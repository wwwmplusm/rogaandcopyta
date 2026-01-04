import React from 'react';
import { FileText, ShieldCheck, Scale, Clock } from 'lucide-react';

const Principles: React.FC = () => {
  const items = [
    {
      icon: <FileText size={32} />,
      title: "Прозрачный договор",
      text: "Мы фиксируем все обязательства юридически. Вы получаете четкое техническое задание, сроки и гарантии конфиденциальности."
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Аудит документов",
      text: "Многоуровневая проверка вашего досье. Мы выявляем слабые места и усиливаем их, исключая возможность двоякой трактовки визовым офицером."
    },
    {
      icon: <Scale size={32} />,
      title: "Правовая защита",
      text: "Гарантируем полную юридическую чистоту процесса и соблюдение закона о защите персональных данных (GDPR)."
    },
    {
      icon: <Clock size={32} />,
      title: "Экономия времени",
      text: "Берем на себя всю рутину: от переводов и заполнения анкет до записи в визовый центр и отслеживания статуса паспорта."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-100 pb-8">
           <div className="max-w-2xl">
              <h4 className="text-gold-600 uppercase tracking-widest text-sm font-bold mb-2">Наши стандарты</h4>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-royal-900">Принципы безупречного сервиса</h2>
           </div>
           <p className="text-gray-500 mt-4 md:mt-0 max-w-md text-sm">
             Мы не просто оформляем визы, мы предоставляем комплексный консалтинг для достижения ваших целей.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {items.map((item, idx) => (
            <div key={idx} className="flex gap-6 items-start">
              <div className="text-royal-900 bg-gray-50 p-4 border border-gray-100 rounded-sm flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-royal-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Principles;