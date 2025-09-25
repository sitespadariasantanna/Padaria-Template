
import React from 'react';
import { InstagramIcon, FacebookIcon } from './icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-primary text-brand-bg/80">
      <div className="container mx-auto px-6 py-8 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="hover:text-white transition-colors duration-300">
            <InstagramIcon className="w-7 h-7" />
          </a>
          <a href="#" className="hover:text-white transition-colors duration-300">
            <FacebookIcon className="w-7 h-7" />
          </a>
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Padaria Artesanal Pão Dourado. Todos os direitos reservados.
        </p>
         <p className="text-xs mt-2 opacity-70">
          Feito com carinho para a sua mesa.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
