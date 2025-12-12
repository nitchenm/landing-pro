import { Briefcase, Scissors, Star, Clock } from 'lucide-react'; // Importa iconos según necesites

export const siteContent = {
  seo: {
    title: "Barbería Estilo Pro - Cortes Clásicos y Modernos",
    description: "La mejor experiencia de barbería en la ciudad. Reserva tu cita online.",
  },
  nav: {
    logo: "ESTILO PRO",
    links: [
      { name: "Inicio", href: "#hero" },
      { name: "Servicios", href: "#services" },
      { name: "Nosotros", href: "#features" },
      { name: "Contacto", href: "#contact" },
    ],
  },
  hero: {
    title: "Bienvenidos a 477 studio",
    subtitle: "Experimenta el arte de la barbería tradicional con un toque moderno. Cuidamos cada detalle de tu imagen.",
    ctaPrimary: "Reservar aqui",
    ctaSecondary: "Ver Servicios",
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=1200&h=800", // Reemplazar por imagen local .webp
  },
  features: [
    {
      title: "Profesionales Expertos",
      description: "Más de 10 años de experiencia en cortes clásicos y tendencias.",
      icon: Star,
    },
    {
      title: "Ambiente Premium",
      description: "Relájate en nuestras sillas de cuero con una bebida de cortesía.",
      icon: Briefcase,
    },
    {
      title: "Puntualidad",
      description: "Respetamos tu tiempo. Tu cita comienza exactamente a la hora agendada.",
      icon: Clock,
    },
  ],
  services: {
    title: "Nuestros Servicios",
    subtitle: "Calidad y precisión en cada corte",
    items: [
      {
        title: "Corte Clásico",
        price: "$15.000",
        description: "Corte de cabello con tijera y máquina, lavado y peinado.",
        icon: Scissors,
      },
      {
        title: "Barba Completa",
        price: "$10.000",
        description: "Perfilado, rebaje y toalla caliente para hidratación.",
        icon: Star,
      },
      {
        title: "Pack Completo",
        price: "$22.000",
        description: "La experiencia total: Corte + Barba + Bebida.",
        icon: Briefcase,
      },
    ],
  },
  about: {
    // Texto pequeño de arriba
    section: "COMPROMISO", 
    title: "Nosotros",
    // El texto largo de la imagen
    description: "En 477 Studio nos hacemos responsables del cuidado integral masculino a través de un servicio de excelencia y arraigado en las antiguas tradiciones. En un ambiente único e inspirado en las clásicas barberías de antaño, ofrecemos una atención de primer nivel más un amplio catálogo de productos. Experimenta, descubre y vive junto a nosotros el arte de la barbería clásica. ¡Te esperamos!",
    // Imagen lateral (asegúrate de tener una foto similar en /public)
    image: "/barber-working.jpg" 
  },
  contact: {
    title: "Agenda tu visita",
    subtitle: "¿Tienes dudas? Escríbenos o visítanos.",
    email: "contacto@barberiaejemplo.cl",
    phone: "+56 9 1234 5678",
    address: "Av. Providencia 1234, Santiago",
    formSpreeEndpoint: "https://formspree.io/f/TU_ID_AQUI", // Reemplazar con .env
  },
  footer: {
    copyright: "© 2024 Estilo Pro. Todos los derechos reservados.",
  }
};