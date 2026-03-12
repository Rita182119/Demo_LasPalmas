// src/components/layout/Footer.tsx
import Link from 'next/link';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  MapPin, 
  Phone, 
  Mail,
  Hotel,
  ChevronRight,
  Bed,
  Coffee,
  Sparkles
} from 'lucide-react';

const footerLinks = {
  habitaciones: [
    { name: 'Suite Presidencial', href: '/habitaciones/presidencial' },
    { name: 'Suite Deluxe', href: '/habitaciones/deluxe' },
    { name: 'Habitación Ejecutiva', href: '/habitaciones/ejecutiva' },
    { name: 'Habitación Estándar', href: '/habitaciones/standard' },
  ],
  servicios: [
    { name: 'Desayuno Buffet', href: '/servicios/desayuno' },
    { name: 'Spa & Bienestar', href: '/servicios/spa' },
    { name: 'Piscina Infinity', href: '/servicios/piscina' },
    { name: 'Gimnasio 24h', href: '/servicios/gimnasio' },
  ],
  hotel: [
    { name: 'Sobre Nosotros', href: '/nosotros' },
    { name: 'Galería', href: '/galeria' },
    { name: 'Contacto', href: '/contacto' },
    { name: 'Preguntas Frecuentes', href: '/faq' },
  ],
  legal: [
    { name: 'Términos y Condiciones', href: '/terminos' },
    { name: 'Política de Privacidad', href: '/privacidad' },
    { name: 'Política de Cancelación', href: '/cancelacion' },
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-modern-negro text-white border-t border-modern-humo/20">
      {/* Newsletter Section */}
      <div className="border-b border-modern-humo/20">
        <div className="container-modern py-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-light mb-4">
                ¿Listo para <span className="text-modern-vino">hospedarte</span> con nosotros?
              </h3>
              <p className="text-modern-plata/60">
                Suscríbete y recibe ofertas exclusivas en habitaciones y promociones especiales.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-6 py-4 bg-modern-humo/20 border border-modern-humo/30 
                         text-white placeholder:text-modern-plata/40
                         focus:outline-none focus:border-modern-vino transition-colors"
              />
              <button className="px-8 py-4 bg-modern-vino text-white font-medium
                               hover:bg-modern-vino-oscuro transition-all duration-300
                               hover:shadow-vino whitespace-nowrap">
                Recibir Ofertas
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-modern py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <Hotel size={32} className="text-modern-vino" />
              <div>
                <span className="text-2xl font-light tracking-wider block">
                  Las<span className="text-modern-vino font-medium">Palmas</span>
                </span>
                <span className="text-[10px] tracking-[0.3em] text-modern-plata/40">HOTEL BOUTIQUE</span>
              </div>
            </Link>
            <p className="text-modern-plata/60 text-sm leading-relaxed">
              Un refugio de lujo donde cada estancia se convierte en una experiencia memorable. 
              Diseño contemporáneo y servicio personalizado.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-modern-humo/20 flex items-center justify-center
                                    hover:bg-modern-vino transition-all duration-300 group">
                <Facebook size={16} className="text-modern-plata group-hover:text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-modern-humo/20 flex items-center justify-center
                                    hover:bg-modern-vino transition-all duration-300 group">
                <Instagram size={16} className="text-modern-plata group-hover:text-white" />
              </a>
              <a href="#" className="w-10 h-10 bg-modern-humo/20 flex items-center justify-center
                                    hover:bg-modern-vino transition-all duration-300 group">
                <Twitter size={16} className="text-modern-plata group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Habitaciones */}
          <div>
            <h4 className="text-sm font-medium mb-6 text-modern-vino tracking-wider uppercase">Habitaciones</h4>
            <ul className="space-y-3">
              {footerLinks.habitaciones.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-modern-plata/70 hover:text-modern-vino transition-colors 
                             flex items-center gap-2 text-sm group"
                  >
                    <Bed size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="text-sm font-medium mb-6 text-modern-vino tracking-wider uppercase">Servicios</h4>
            <ul className="space-y-3">
              {footerLinks.servicios.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-modern-plata/70 hover:text-modern-vino transition-colors 
                             flex items-center gap-2 text-sm group"
                  >
                    <Coffee size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* El Hotel */}
          <div>
            <h4 className="text-sm font-medium mb-6 text-modern-vino tracking-wider uppercase">El Hotel</h4>
            <ul className="space-y-3">
              {footerLinks.hotel.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-modern-plata/70 hover:text-modern-vino transition-colors 
                             flex items-center gap-2 text-sm group"
                  >
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-sm font-medium mb-6 text-modern-vino tracking-wider uppercase">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-modern-plata/70 text-sm">
                <MapPin size={16} className="text-modern-vino flex-shrink-0 mt-1" />
                <span>Av. Principal #123, Zona Hotelera, Cancún</span>
              </li>
              <li className="flex items-center gap-3 text-modern-plata/70 text-sm">
                <Phone size={16} className="text-modern-vino flex-shrink-0" />
                <span>+52 998 123 4567</span>
              </li>
              <li className="flex items-center gap-3 text-modern-plata/70 text-sm">
                <Mail size={16} className="text-modern-vino flex-shrink-0" />
                <span>reservas@hotellaspalmas.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-modern-humo/20">
        <div className="container-modern py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-modern-plata/40 text-xs">
              © {new Date().getFullYear()} Hotel Las Palmas. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-xs">
              <Link href="/terminos" className="text-modern-plata/40 hover:text-modern-vino transition-colors">
                Términos
              </Link>
              <Link href="/privacidad" className="text-modern-plata/40 hover:text-modern-vino transition-colors">
                Privacidad
              </Link>
              <Link href="/cancelacion" className="text-modern-plata/40 hover:text-modern-vino transition-colors">
                Cancelación
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};