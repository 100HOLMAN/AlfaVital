import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/Hero';
import Services from './components/Services';
import ServiceDetail from './components/ServiceDetail';
import About from './components/About';
import WhyUs from './components/WhyUs';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import WhatsAppFloat from './components/layout/WhatsAppFloat';

export default function App() {
  const [selectedService, setSelectedService] = useState(null);

  const handleSelectService = (service) => {
    setSelectedService(service);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToServices = () => {
    setSelectedService(null);
    setTimeout(() => {
      const servicesElement = document.getElementById('services');
      if (servicesElement) {
        servicesElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col justify-between selection:bg-focus selection:text-ink-primary">
      {/* Navegación fija */}
      <Navbar />

      {/* Contenedor de contenido principal */}
      <main className="w-full flex-grow relative">
        {selectedService ? (
          /* Vista de detalle de servicio dinámico */
          <div className="max-w-6xl mx-auto px-4 py-8">
            <ServiceDetail 
              service={selectedService} 
              onBack={handleBackToServices} 
            />
          </div>
        ) : (
          /* Secciones principales de la página */
          <>
            {/* Sección Hero (Oscuro) */}
            <Hero />

            {/* Sección Quiénes Somos (Claro) */}
            <About />

            {/* Sección de Servicios (Oscuro) */}
            <Services onSelectService={handleSelectService} />

            {/* Sección Por Qué Elegirnos (Claro) */}
            <WhyUs />

            {/* Sección de Reseñas de Google (Oscuro) */}
            <Reviews />

            {/* Sección de Canales de Contacto Directo (Claro) */}
            <Contact />
          </>
        )}
      </main>

        <WhatsAppFloat/>
      {/* Pie de página global */}
      <Footer />
    </div>
  );
}
