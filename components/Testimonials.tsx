
import React from 'react';
import { StarIcon } from './icons';

const testimonials = [
  {
    name: 'Maria Silva',
    quote: 'Os pães são simplesmente divinos! O pão italiano tem uma crosta perfeita e o croissant de amêndoas derrete na boca. Atendimento nota 10!',
    avatar: 'https://i.pravatar.cc/100?img=1',
    rating: 5,
  },
  {
    name: 'João Pereira',
    quote: 'A melhor padaria da cidade, sem dúvidas. O sonho de creme é o melhor que já comi na vida. Sou cliente fiel e recomendo a todos!',
    avatar: 'https://i.pravatar.cc/100?img=3',
    rating: 5,
  },
  {
    name: 'Ana Costa',
    quote: 'Lugar aconchegante e produtos de altíssima qualidade. A torta de morango é uma obra de arte e o café especial é delicioso. Perfeito para um lanche da tarde.',
    avatar: 'https://i.pravatar.cc/100?img=5',
    rating: 5,
  },
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-brand-primary">O Que Nossos Clientes Dizem</h2>
          <p className="text-lg text-brand-text mt-2">A sua satisfação é o nosso principal ingrediente.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300">
              <img src={testimonial.avatar} alt={testimonial.name} className="w-24 h-24 rounded-full shadow-md mb-4 border-4 border-brand-accent/50" />
              <div className="flex mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 text-yellow-500" />
                ))}
              </div>
              <p className="text-brand-text/80 italic mb-4">"{testimonial.quote}"</p>
              <h4 className="font-serif text-xl font-bold text-brand-primary">{testimonial.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;