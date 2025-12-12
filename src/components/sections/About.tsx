import { motion } from 'framer-motion';
import { siteContent } from '../../data/content';

export const About = () => {
  const { about } = siteContent;

  return (
    <section id="about" className="flex flex-col md:flex-row min-h-[600px] bg-secondary">
      
      {/* 1. MITAD IZQUIERDA: IMAGEN */}
      <div className="w-full md:w-1/2 h-96 md:h-auto relative overflow-hidden">
        <motion.img 
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          // Asegúrate de tener esta imagen en tu carpeta public o cambia la URL en content.ts
          src="barberos_trabajando.png"
          alt="Barbero trabajando" 
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* 2. MITAD DERECHA: TEXTO */}
      <div className="w-full md:w-1/2 p-10 md:p-24 flex flex-col justify-center bg-secondary">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Subtítulo con línea decorativa */}
          <div className="mb-6">
            <span className="text-primary text-sm font-bold tracking-[0.2em] uppercase">
              {about.section}
            </span>
            <div className="h-0.5 w-12 bg-white mt-2 opacity-50"></div>
          </div>

          {/* Título Principal */}
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-tight font-serif">
            {about.title}
          </h2>

          {/* Párrafo de texto */}
          <p className="text-gray-300 leading-relaxed text-lg md:text-xl font-light text-justify">
            {about.description}
          </p>

          {/* Firma o botón opcional (si quisieras añadirlo después) */}
          <div className="mt-8 text-primary font-bold italic">
            — 477 Studio
          </div>
        </motion.div>
      </div>

    </section>
  );
};