import React from 'react';

const PriceList: React.FC = () => {
  const pricingData = [
    {
      category: "Туристические визы (Visitor)",
      items: [
        { name: "Standard Visitor (6 месяцев)", price: "15 000 ₽" },
        { name: "Standard Visitor (2 года)", price: "25 000 ₽" },
        { name: "Standard Visitor (5 лет)", price: "45 000 ₽" },
        { name: "Standard Visitor (10 лет)", price: "65 000 ₽" },
        { name: "Срочное рассмотрение (Priority)", price: "60 000 ₽" },
      ]
    },
    {
      category: "Долгосрочные и Иммиграция",
      items: [
        { name: "Student Visa (Студенческая)", price: "35 000 ₽" },
        { name: "Skilled Worker (Рабочая)", price: "55 000 ₽" },
        { name: "Global Talent Visa", price: "от 150 000 ₽" },
        { name: "Innovator Founder / Start-up", price: "по запросу" },
      ]
    },
    {
      category: "Дополнительный сервис",
      items: [
        { name: "Сертифицированный перевод (стр.)", price: "800 ₽" },
        { name: "Бронирование авиа и отелей", price: "2 000 ₽" },
        { name: "Подача без личного присутствия (VIP)", price: "15 000 ₽" },
        { name: "Консультация при отказе (Refusal)", price: "7 000 ₽" },
      ]
    }
  ];

  return (
    <section id="prices" className="py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
           <h2 className="text-3xl md:text-4xl font-serif font-bold text-royal-900 mb-4">Стоимость услуг</h2>
           <p className="text-gray-500">Прозрачное ценообразование без скрытых комиссий. Консульский сбор оплачивается отдельно.</p>
        </div>
        
        <div className="space-y-10">
          {pricingData.map((group, idx) => (
            <div key={idx} className="bg-white shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-royal-900 px-8 py-5 flex justify-between items-center">
                <h3 className="text-xl font-serif font-bold text-white tracking-wide">{group.category}</h3>
                <div className="w-2 h-2 rounded-full bg-gold-500"></div>
              </div>
              <div className="divide-y divide-gray-100">
                {group.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-center px-8 py-5 hover:bg-gray-50 transition duration-200">
                    <span className="text-gray-700 font-medium">{item.name}</span>
                    <span className="text-royal-900 font-bold font-serif text-lg">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-400 italic">
            * Стоимость может варьироваться в зависимости от сложности кейса. Окончательная смета формируется после первичного анализа документов.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PriceList;