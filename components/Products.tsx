import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import type { Product } from '../types';

const allProducts: Product[] = [
  {
    name: 'Croissant de Amêndoas',
    description: 'Massa folhada amanteigada com um delicioso recheio de creme de amêndoas e lascas tostadas.',
    imageUrl: 'https://picsum.photos/400/300?image=292',
    category: 'doce',
  },
  {
    name: 'Torta de Morango',
    description: 'Uma base de massa sablée, creme de confeiteiro suave e morangos frescos da estação.',
    imageUrl: 'https://picsum.photos/400/300?image=1080',
    category: 'doce',
  },
  {
    name: 'Sonho de Creme',
    description: 'Massa fofinha e açucarada, recheada com um generoso e aveludado creme de baunilha.',
    imageUrl: 'https://picsum.photos/400/300?image=225',
    category: 'doce',
  },
   {
    name: 'Pain au Chocolat',
    description: 'Clássico pão de chocolate francês, com massa folhada e recheio de chocolate meio amargo.',
    imageUrl: 'https://picsum.photos/400/300?image=431',
    category: 'doce',
  },
  {
    name: 'Pão Italiano Artesanal',
    description: 'Crosta crocante, miolo macio. Perfeito para sanduíches ou para acompanhar suas refeições.',
    imageUrl: 'https://picsum.photos/400/300?image=21',
    category: 'salgado',
  },
  {
    name: 'Baguete Francesa',
    description: 'Tradicional baguete feita com fermentação lenta, resultando em um sabor inigualável.',
    imageUrl: 'https://picsum.photos/400/300?image=355',
    category: 'salgado',
  },
  {
    name: 'Pão de Queijo',
    description: 'A receita mineira que conquistou o Brasil. Quentinho, macio e com muito queijo.',
    imageUrl: 'https://picsum.photos/400/300?image=996',
    category: 'salgado',
  },
    {
    name: 'Focaccia de Alecrim',
    description: 'Massa leve e aerada, coberta com azeite, alecrim fresco e sal grosso.',
    imageUrl: 'https://picsum.photos/400/300?image=685',
    category: 'salgado',
  },
  {
    name: 'Café Especial',
    description: 'Grãos selecionados e moídos na hora para um espresso perfeito ou um cappuccino cremoso.',
    imageUrl: 'https://picsum.photos/400/300?image=1060',
    category: 'bebida',
  },
  {
    name: 'Suco de Laranja Natural',
    description: 'Feito com laranjas frescas espremidas na hora, sem adição de açúcar. Pura vitamina C.',
    imageUrl: 'https://picsum.photos/400/300?image=102',
    category: 'bebida',
  },
];

type Category = 'todos' | 'doce' | 'salgado' | 'bebida';

const Products: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('todos');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'todos') {
      return allProducts;
    }
    return allProducts.filter(product => product.category === activeCategory);
  }, [activeCategory]);

  const categories: { key: Category; label: string }[] = [
    { key: 'todos', label: 'Todos' },
    { key: 'doce', label: 'Doces' },
    { key: 'salgado', label: 'Salgados' },
    { key: 'bebida', label: 'Bebidas' },
  ];

  return (
    <section id="products" className="py-20 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-brand-primary">Nossas Delícias</h2>
          <p className="text-lg text-brand-text mt-2">Feito com amor, todos os dias.</p>
        </div>

        <div className="flex justify-center items-center gap-2 md:gap-4 mb-12">
          {categories.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-4 py-2 rounded-full font-medium transition-colors duration-300 text-sm md:text-base ${
                activeCategory === key
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-white text-brand-text hover:bg-brand-accent/50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map((product, index) => (
            <ProductCard key={`${product.name}-${index}`} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
