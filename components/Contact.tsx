
import React from 'react';
import { MapPinIcon, PhoneIcon, MailIcon } from './icons';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-brand-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-brand-primary">Venha nos Visitar</h2>
          <p className="text-lg text-brand-text mt-2">Estamos esperando por você!</p>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-serif text-brand-primary mb-6">Nossas Informações</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPinIcon className="w-7 h-7 text-brand-primary mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-lg text-brand-text">Endereço</h4>
                  <p className="text-brand-text">Rua das Flores, 123 - Centro<br />São Paulo, SP - 01000-000</p>
                </div>
              </div>
              <div className="flex items-start">
                <PhoneIcon className="w-7 h-7 text-brand-primary mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-lg text-brand-text">Telefone</h4>
                  <p className="text-brand-text">(11) 98765-4321</p>
                </div>
              </div>
              <div className="flex items-start">
                <MailIcon className="w-7 h-7 text-brand-primary mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-lg text-brand-text">Email</h4>
                  <p className="text-brand-text">contato@paodourado.com</p>
                </div>
              </div>
            </div>
          </div>
           <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-serif text-brand-primary mb-6">Horário de Funcionamento</h3>
              <div className="space-y-3 text-brand-text">
                <div className="flex justify-between">
                  <span>Segunda a Sexta:</span>
                  <span className="font-medium">6:00 - 20:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábados:</span>
                  <span className="font-medium">7:00 - 19:00</span>
                </div>
                 <div className="flex justify-between">
                  <span>Domingos e Feriados:</span>
                  <span className="font-medium">8:00 - 14:00</span>
                </div>
              </div>
              <div className="mt-6 w-full h-48 bg-stone-200 rounded-md flex items-center justify-center">
                 <p className="text-stone-500">Placeholder do Mapa</p>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
