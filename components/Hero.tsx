import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center -mt-20">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=2070&auto=format&fit=crop')" }}
      ></div>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 text-center text-white p-6">
        <h1 className="text-5xl md:text-7xl font-serif font-bold drop-shadow-lg mb-4">
          Sabor e Tradição em Cada Pedaço
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 drop-shadow-md">
          Descubra a paixão da panificação artesanal, feita com os melhores ingredientes e um toque de carinho.
        </p>
        <a
          href="#products"
          className="bg-brand-primary text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-brand-secondary transition-transform duration-300 transform hover:scale-105 shadow-xl"
        >
          Conheça Nossos Produtos
        </a>
      </div>
    </section>
  );
};

export default Hero;
