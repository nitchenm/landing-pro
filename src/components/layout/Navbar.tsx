import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteContent } from '../../data/content';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { nav } = siteContent;

  return (
    // CAMBIO: bg-white -> bg-secondary (Negro) y borde sutil
    <nav className="fixed w-full bg-secondary/95 backdrop-blur-md z-50 border-b border-white/10">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between">
        
        {/* LOGO: Ahora usamos imagen en lugar de texto */}
        <a href="#hero" className="flex items-center gap-2">
          {/* Asegúrate de que logo.png esté en la carpeta /public */}
          <img 
            src="/logo.png" 
            alt="477 Studio Logo" 
            className="h-16 w-auto object-contain" // Ajusta h-16 según necesites más grande o chico
          />
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex space-x-8">
          {nav.links.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              // CAMBIO: text-gray-600 -> text-gray-300 y hover turquesa
              className="text-gray-300 hover:text-primary font-medium transition-colors text-sm tracking-widest uppercase"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button 
          // CAMBIO: Color del icono a blanco
          className="md:hidden p-2 text-white hover:text-primary transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {isOpen && (
        // CAMBIO: Fondo negro absoluto para el menú móvil
        <div className="md:hidden bg-secondary border-t border-white/10 absolute w-full h-screen">
          <div className="container flex flex-col py-8 px-4 space-y-6 text-center">
            {nav.links.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-xl text-white hover:text-primary font-bold uppercase tracking-widest"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};