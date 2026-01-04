import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { number: "12", label: "Лет опыта" },
    { number: "3,500+", label: "Успешных кейсов" },
    { number: "98.5%", label: "Процент одобрения" },
    { number: "24/7", label: "Поддержка клиентов" },
  ];

  return (
    <section className="bg-royal-900 py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
          {stats.map((stat, index) => (
            <div key={index} className="px-6 text-center group">
              <div className="text-4xl md:text-5xl font-serif font-bold text-gold-500 mb-3 group-hover:text-white transition duration-300">
                {stat.number}
              </div>
              <div className="text-gray-400 text-xs md:text-sm uppercase tracking-[0.15em] font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;