
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Highlights from './components/Highlights';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-brand-bg text-brand-text font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Highlights />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;