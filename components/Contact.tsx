import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contacts" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="lg:w-1/3 space-y-10">
             <div>
               <h4 className="text-gold-600 uppercase tracking-widest text-sm font-bold mb-2">Свяжитесь с нами</h4>
               <h2 className="text-4xl font-serif font-bold text-royal-900">Контакты</h2>
             </div>
            
            <div className="space-y-8">
              <div className="flex gap-5">
                <div className="text-gold-500 mt-1"><Phone size={24} /></div>
                <div>
                  <b className="block text-royal-900 font-serif text-lg mb-1">Визовый департамент</b>
                  <a href="tel:+74950000000" className="text-gray-600 hover:text-royal-900 transition block">+7 (495) 000-00-00</a>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="text-gold-500 mt-1"><Mail size={24} /></div>
                <div>
                  <b className="block text-royal-900 font-serif text-lg mb-1">Электронная почта</b>
                  <a href="mailto:zakaz@rogakopyta.com" className="text-gray-600 hover:text-royal-900 transition block">zakaz@rogakopyta.com</a>
                  <a href="mailto:partners@rogakopyta.com" className="text-gray-600 hover:text-royal-900 transition block mt-1">partners@rogakopyta.com</a>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="text-gold-500 mt-1"><MapPin size={24} /></div>
                <div>
                  <b className="block text-royal-900 font-serif text-lg mb-1">Офис в Москве</b>
                  <p className="text-gray-600 leading-relaxed">
                    Пресненская наб., 12, Башня Федерация<br/>
                    Офис 4502 (требуется пропуск)
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="text-gold-500 mt-1"><Clock size={24} /></div>
                <div>
                  <b className="block text-royal-900 font-serif text-lg mb-1">Режим работы</b>
                  <p className="text-gray-600">Пн. – Пт. 10:00 – 19:00</p>
                  <p className="text-gray-600">Сб. – Вс. По предварительной записи</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 min-h-[400px] bg-gray-100 relative shadow-inner">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2245.487857216893!2d37.53708331593026!3d55.74951198055246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46b54bdd017303b9%3A0xd1f63f945a2450c2!2sFederation%20Tower!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
               width="100%" 
               height="100%" 
               style={{border:0, position: 'absolute', inset: 0}} 
               allowFullScreen 
               loading="lazy"
               title="Office Map"
               className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition duration-500"
             ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;