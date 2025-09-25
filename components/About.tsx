import React from 'react';
import { LeafIcon, HeartIcon, UsersIcon } from './icons';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-brand-bg">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl font-serif text-brand-primary mb-4">Nossa História</h2>
            <p className="text-brand-text mb-4 leading-relaxed">
              Desde 1985, a Padaria Pão Dourado é um negócio de família, dedicado a trazer o pão mais fresco e os doces mais deliciosos para a nossa comunidade. Começamos com um pequeno forno e um grande sonho: compartilhar o sabor autêntico da panificação artesanal.
            </p>
            <p className="text-brand-text leading-relaxed">
              Cada receita foi passada por gerações, aprimorada com o tempo, mas sempre mantendo a essência do "feito à mão". Usamos ingredientes locais e frescos, acreditando que a qualidade começa no campo. Obrigado por fazer parte da nossa história.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <img 
              src="https://picsum.photos/600/500?image=1059" 
              alt="Interior da padaria"
              className="rounded-lg shadow-2xl w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-20 text-center">
            <h3 className="text-3xl font-serif text-brand-primary mb-12">Nossa Filosofia</h3>
            <div className="grid md:grid-cols-3 gap-10">
                <div className="flex flex-col items-center">
                    <div className="bg-brand-accent/30 p-4 rounded-full mb-4">
                        <LeafIcon className="w-10 h-10 text-brand-primary" />
                    </div>
                    <h4 className="text-xl font-serif text-brand-text mb-2">Ingredientes Frescos</h4>
                    <p className="text-brand-text/80 leading-relaxed max-w-xs">
                        Selecionamos os melhores ingredientes locais para garantir sabor e qualidade incomparáveis.
                    </p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-brand-accent/30 p-4 rounded-full mb-4">
                        <HeartIcon className="w-10 h-10 text-brand-primary" />
                    </div>
                    <h4 className="text-xl font-serif text-brand-text mb-2">Feito com Amor</h4>
                    <p className="text-brand-text/80 leading-relaxed max-w-xs">
                        Cada produto é feito à mão, com paixão e dedicação, seguindo receitas de família.
                    </p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="bg-brand-accent/30 p-4 rounded-full mb-4">
                        <UsersIcon className="w-10 h-10 text-brand-primary" />
                    </div>
                    <h4 className="text-xl font-serif text-brand-text mb-2">Tradição e Comunidade</h4>
                    <p className="text-brand-text/80 leading-relaxed max-w-xs">
                        Somos mais que uma padaria, somos um ponto de encontro para amigos e vizinhos.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;
