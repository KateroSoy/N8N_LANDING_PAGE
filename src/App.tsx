import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureGrid from './components/FeatureGrid';
import Demo from './components/Demo';
import Pricing from './components/Pricing';
import SmoothScroll from './components/SmoothScroll';
import Footer from './components/Footer';

function App() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-background text-primary overflow-x-hidden selection:bg-white selection:text-black">
        <Navbar />
        <main>
          <Hero />
          <FeatureGrid />
          <Demo />
          <Pricing />
          {/* Sections will be added back as they are redesigned */}
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default App;