import React from 'react';
import { Target, Users, TrendingUp, Award } from 'lucide-react';

const Advantages: React.FC = () => {
  const advantages = [
    {
      icon: <Target className="w-8 h-8 text-gold-500" />,
      title: "Стратегический подход",
      text: "Каждый кейс проходит многоступенчатую юридическую проверку. Мы анализируем вашу ситуацию и подбираем оптимальный тип визы, исключая формальные ошибки."
    },
    {
      icon: <Users className="w-8 h-8 text-gold-500" />,
      title: "Персональный менеджмент",
      text: "За вами закрепляется персональный куратор, доступный 24/7. Мы сопровождаем вас от первой консультации до получения паспорта с визой."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-gold-500" />,
      title: "Актуальная экспертиза",
      text: "Мы отслеживаем все изменения в миграционном законодательстве Великобритании в режиме реального времени, имея представительство в Лондоне."
    },
    {
      icon: <Award className="w-8 h-8 text-gold-500" />,
      title: "Высокая квалификация",
      text: "Все наши специалисты имеют профильное юридическое образование и опыт работы в сфере международного права не менее 5 лет."
    }
  ];

  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-royal-900 mb-4">Почему выбирают нас</h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((adv, idx) => (
            <div key={idx} className="bg-white p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="mb-6 p-4 bg-royal-900/5 rounded-full w-fit group-hover:bg-royal-900 transition-colors duration-300">
                <div className="group-hover:text-white transition-colors duration-300">
                  {adv.icon}
                </div>
              </div>
              <h3 className="text-lg font-serif font-bold text-royal-900 mb-4">{adv.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{adv.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantages;