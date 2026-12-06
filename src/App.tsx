import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { AboutSection } from './components/AboutSection';
import { QuoteSection } from './components/QuoteSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';

function PageContent() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleSelectService = (serviceId: string) => {
    setSelectedService(serviceId);
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services onSelectService={handleSelectService} />
        <Gallery />
        <AboutSection />
        <QuoteSection selectedService={selectedService} />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <PageContent />
    </LanguageProvider>
  );
}

export default App;
