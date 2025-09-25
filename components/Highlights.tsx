
import React from 'react';

const Highlights: React.FC = () => {
  return (
    <section id="highlights" className="py-20 bg-brand-accent/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-brand-primary">Especiais do Dia</h2>
          <p className="text-lg text-brand-text mt-2">Não perca as nossas ofertas por tempo limitado!</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col md:flex-row items-center bg-brand-bg p-6 rounded-lg shadow-lg">
            <img src="https://picsum.photos/200/200?image=685" alt="Combo Café e Pão de Queijo" className="w-40 h-40 object-cover rounded-full shadow-md mb-4 md:mb-0 md:mr-6 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-serif text-brand-primary mb-2">Combo Manhã Feliz</h3>
              <p className="text-brand-text">Comece seu dia bem! Um café espresso duplo acompanhado de 3 pães de queijo quentinhos por um preço especial. Válido até as 11h.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center bg-brand-bg p-6 rounded-lg shadow-lg">
            <img src="https://picsum.photos/200/200?image=102" alt="Focaccia de Alecrim" className="w-40 h-40 object-cover rounded-full shadow-md mb-4 md:mb-0 md:mr-6 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-serif text-brand-primary mb-2">Focaccia da Tarde</h3>
              <p className="text-brand-text">Nossa focaccia de alecrim e sal grosso, fresquinha a partir das 16h. Leve, aerada e perfeita para o seu lanche da tarde.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
