import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import MapSection from './components/MapSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-primary text-text font-sans selection:bg-secondary selection:text-black">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <MenuSection />
        <MapSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
