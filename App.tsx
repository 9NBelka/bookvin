import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OriginStory } from './components/OriginStory';
import { PainPoints } from './components/PainPoints';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { ForBusiness } from './components/ForBusiness';
import { Pricing } from './components/Pricing';
import { Footer } from './components/Footer';
import { AiMechanicDemo } from './components/AiMechanicDemo';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <OriginStory />
        <PainPoints />
        <Features />
        <HowItWorks />
        <ForBusiness />
        <Pricing />
      </main>
      <Footer />
      <AiMechanicDemo />
    </div>
  );
};

export default App;