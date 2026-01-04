import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Advantages from './components/Advantages';
import Principles from './components/Principles';
import PriceList from './components/PriceList';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Modal from './components/Modal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800">
      <Header onOpenModal={openModal} />
      <main>
        <Hero onOpenModal={openModal} />
        <About />
        <Stats />
        <Advantages />
        <Principles />
        <PriceList />
        <Contact />
      </main>
      <Footer />
      
      {isModalOpen && <Modal onClose={closeModal} />}
    </div>
  );
};

export default App;