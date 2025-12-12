import { useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Features } from './components/sections/Features'; // Asume estructura similar a Services
import { ContactForm } from './components/sections/ContactForm';
import { Footer } from './components/layout/Footer';
import { siteContent } from './data/content';
import { About } from './components/sections/About';

function App() {
  useEffect(() => {
    document.title = siteContent.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', siteContent.seo.description);
  }, []);

  return (
    // 'flex flex-col min-h-screen' asegura que el footer siempre se vaya al fondo
    // incluso si hay poco contenido
    <div className="flex flex-col min-h-screen font-sans">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <About/>
        <Features />
        <Services />
        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}

export default App
