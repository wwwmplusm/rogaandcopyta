import React, { useState } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'select'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Заявка отправлена!\nИмя: ${formData.name}\nТелефон: ${formData.phone}\nУслуга: ${formData.service}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-royal-900/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-sm shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gold-600 transition"
        >
          <X size={24} />
        </button>

        <div className="p-8">
          <h2 className="text-3xl font-serif font-bold text-royal-900 mb-2">Оставить заявку</h2>
          <p className="text-gray-500 mb-8 text-sm leading-relaxed">
            Оставьте свои контакты, и наши специалисты свяжутся с вами, чтобы обсудить детали вашей поездки.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <input
                type="text"
                required
                placeholder="Ваше имя"
                className="w-full px-4 py-3 rounded-sm bg-gray-50 border border-gray-200 focus:border-royal-900 focus:ring-1 focus:ring-royal-900 outline-none transition placeholder-gray-400 text-royal-900"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div>
              <input
                type="tel"
                required
                placeholder="+7 (___) ___-__-__"
                className="w-full px-4 py-3 rounded-sm bg-gray-50 border border-gray-200 focus:border-royal-900 focus:ring-1 focus:ring-royal-900 outline-none transition placeholder-gray-400 text-royal-900"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>

            <div className="relative">
              <select
                className="w-full px-4 py-3 rounded-sm bg-gray-50 border border-gray-200 focus:border-royal-900 focus:ring-1 focus:ring-royal-900 outline-none transition appearance-none text-gray-700"
                value={formData.service}
                onChange={(e) => setFormData({...formData, service: e.target.value})}
              >
                <option value="select" disabled>Выберите услугу</option>
                <option value="tourist">Туристическая виза</option>
                <option value="student">Студенческая виза</option>
                <option value="business">Бизнес / Релокация</option>
                <option value="audit">Аудит документов</option>
              </select>
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">
                <ChevronDownIcon />
              </div>
            </div>

            <div className="flex items-start gap-3 mt-2">
              <input type="checkbox" required id="policy" className="mt-1 accent-gold-500" />
              <label htmlFor="policy" className="text-xs text-gray-500 leading-tight">
                Я соглашаюсь с <a href="#" className="underline hover:text-gold-600">Политикой обработки персональных данных</a>
              </label>
            </div>

            <button 
              type="submit" 
              className="w-full bg-gold-500 hover:bg-gold-600 text-white font-bold py-4 rounded-sm shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 uppercase tracking-widest text-sm"
            >
              Отправить заявку
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const ChevronDownIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6"/>
  </svg>
);

export default Modal;