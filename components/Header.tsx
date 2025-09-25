
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-bg/90 shadow-lg backdrop-blur-sm' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" className="text-3xl font-serif font-bold text-brand-primary">
          Pão Dourado
        </a>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#home" className="text-brand-text hover:text-brand-primary transition-colors duration-300 font-medium">Início</a>
          <a href="#about" className="text-brand-text hover:text-brand-primary transition-colors duration-300 font-medium">Sobre Nós</a>
          <a href="#products" className="text-brand-text hover:text-brand-primary transition-colors duration-300 font-medium">Produtos</a>
          <a href="#testimonials" className="text-brand-text hover:text-brand-primary transition-colors duration-300 font-medium">Depoimentos</a>
          <a href="#contact" className="text-brand-text hover:text-brand-primary transition-colors duration-300 font-medium">Contato</a>
        </div>
        <div className="md:hidden">
          {/* Mobile menu button can be added here */}
        </div>
      </nav>
    </header>
  );
};

export default Header;