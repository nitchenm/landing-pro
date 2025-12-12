import { motion } from 'framer-motion';
import { siteContent } from '../../data/content';
import { Button } from '../ui/Button';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  const { hero } = siteContent;

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-secondary">
      
      {/* 1. VIDEO DE FONDO */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-full object-cover opacity-40" // Opacidad al 40% para que el texto resalte
        >
          <source src="Barberia_477.mp4" type="video/mp4" />
        </video>
        
        {/* Degradado para fundir el video con el negro del sitio */}
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/60 to-black/40" />
      </div>

      {/* --- CONTENIDO --- */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
        
        {/* Título Principal */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter text-primary/90 uppercase leading-tight drop-shadow-2xl"
        >
          {hero.title}
        </motion.h1>
        
        {/* Subtítulo: Lo cambié a blanco/gris claro para que se lea bien sobre fondo oscuro */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg md:text-2xl text-gray-200 mb-10 font-light max-w-2xl mx-auto"
        >
          {hero.subtitle}
        </motion.p>

        {/* Botón de Acción CENTRADO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          // 👇 ESTA CLASE ES LA CLAVE: 'flex justify-center' centra el botón
          className="flex justify-center"
        >
          <Button 
            className="bg-primary text-secondary hover:bg-primary/90 font-bold px-10 py-4 text-lg uppercase tracking-wider shadow-[0_0_20px_rgba(0,224,198,0.3)] hover:shadow-[0_0_30px_rgba(0,224,198,0.5)] transition-all duration-300 transform hover:-translate-y-1"
          >
            {hero.ctaPrimary || "Reservar Cita"} <ArrowRight className="ml-2 w-6 h-6" />
          </Button>
        </motion.div>

      </div>
    </section>
  );
};