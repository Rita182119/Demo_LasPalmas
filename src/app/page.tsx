// src/app/page.tsx - BLOQUE ÚNICO MÁS PEQUEÑO
import Link from 'next/link';
import { 
  Hotel,
  Bed,
  Coffee,
  Wifi,
  Sparkles,
  Star,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Users,
  ChevronDown
} from 'lucide-react';

export default function Home() {
  return (
    <>
      {/* ========== HERO SECTION ========== */}
      <section 
        className="relative flex items-center justify-center overflow-hidden
                   h-[calc(100vh-80px)] md:h-[calc(100vh-96px)] min-h-[500px]"
      >
        {/* Imagen de fondo */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-modern-negro via-modern-negro/70 to-transparent z-10" />
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg')`,
            }}
          />
        </div>

        {/* Elementos decorativos - solo desktop */}
        <div className="absolute top-40 right-20 w-64 h-64 border border-modern-vino/20 rounded-full hidden lg:block" />
        <div className="absolute bottom-40 left-20 w-96 h-96 border border-white/10 rounded-full hidden lg:block" />

        {/* Contenido principal */}
        <div className="relative z-20 text-white px-4 w-full max-w-7xl mx-auto">
          <div className="max-w-2xl">
            {/* Badge de lujo */}
            <div className="inline-flex items-center gap-1.5 bg-modern-vino/20 backdrop-blur-sm px-3 py-1 rounded-full mb-3 sm:mb-4 border border-modern-vino/30 animate-fade-up">
              <Sparkles size={12} className="text-modern-vino" />
              <span className="text-[8px] sm:text-[10px] tracking-[0.2em] text-modern-vino">HOTEL BOUTIQUE</span>
            </div>

            {/* Título principal */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light mb-2 leading-tight">
              <span className="block text-white/90">Bienvenido a</span>
              <span className="block text-modern-vino font-medium">tu hogar lejos</span>
              <span className="block text-white">de casa</span>
            </h1>

            {/* Línea decorativa */}
            <div className="w-12 sm:w-16 h-0.5 bg-modern-vino mt-2 mb-3 sm:mt-3 sm:mb-4 animate-expand" />

            {/* Descripción */}
            <p className="text-xs sm:text-sm md:text-base text-white/80 max-w-lg mb-4 sm:mb-5 leading-relaxed">
              Habitaciones de lujo con vista al mar, diseñadas para una experiencia inolvidable.
            </p>

            {/* Botones */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <Link 
                href="/reservas" 
                className="group relative bg-modern-vino text-white px-5 py-2.5 text-xs font-medium
                         overflow-hidden transition-all duration-300 hover:shadow-vino text-center"
              >
                <span className="relative z-10 flex items-center justify-center gap-1">
                  Ver Disponibilidad
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <span className="absolute inset-0 bg-modern-vino-oscuro translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Link>
              
              <Link 
                href="/habitaciones" 
                className="group flex items-center justify-center gap-1 text-white px-5 py-2.5 text-xs font-medium
                         border border-white/30 hover:border-white hover:bg-white/10 
                         transition-all duration-300 backdrop-blur-sm"
              >
                Explorar Habitaciones
                <span className="w-5 h-5 rounded-full border border-white/30 group-hover:border-white flex items-center justify-center">
                  <ChevronDown size={8} className="rotate-[-90deg]" />
                </span>
              </Link>
            </div>

            {/* Indicador de scroll - solo desktop */}
            <div className="absolute bottom-5 left-0 hidden lg:flex items-center gap-3 text-[10px] tracking-[0.3em] text-white/40 rotate-90 origin-left">
              <span>DESCUBRE</span>
              <div className="w-12 h-px bg-white/20" />
            </div>
          </div>
        </div>

        {/* Badge de ubicación - solo desktop */}
        <div className="absolute bottom-5 right-5 z-20 hidden lg:block">
          <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
            <div className="flex items-center gap-1.5 text-[10px]">
              <MapPin size={10} className="text-modern-vino" />
              <span className="text-white">CANCÚN</span>
            </div>
          </div>
        </div>

        {/* Indicador de scroll para móvil */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 lg:hidden flex flex-col items-center gap-0.5">
          <span className="text-white/40 text-[6px] tracking-widest">DESLIZA</span>
          <div className="w-3 h-5 border border-white/30 rounded-full flex justify-center">
            <div className="w-0.5 h-1 bg-modern-vino rounded-full mt-1 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ========== BLOQUE ÚNICO: EXPERIENCIAS + ESTADÍSTICAS (MÁS PEQUEÑO) ========== */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-modern">
          
          {/* Cabecera - MÁS PEQUEÑA */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-modern-vino text-xs tracking-[0.3em] font-medium">
              EXPERIENCIAS
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light mt-2 mb-3">
              Todo lo que necesitas para una estancia perfecta
            </h2>
          </div>

          {/* Grid de 4 experiencias - MÁS PEQUEÑAS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-8 md:mb-10">
            
            {/* 1. Habitaciones de Lujo */}
            <div className="group text-center p-4 md:p-5 bg-modern-blanco/50 hover:bg-modern-vino/5 transition-all duration-300 rounded-lg">
              <div className="w-12 h-12 mx-auto mb-2 bg-modern-vino/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Bed className="w-5 h-5 text-modern-vino" />
              </div>
              <h3 className="text-sm md:text-base font-medium mb-1">Habitaciones de Lujo</h3>
              <p className="text-xs text-modern-humo-claro">Ropa de cama italiana</p>
            </div>

            {/* 2. Desayuno Incluido */}
            <div className="group text-center p-4 md:p-5 bg-modern-blanco/50 hover:bg-modern-vino/5 transition-all duration-300 rounded-lg">
              <div className="w-12 h-12 mx-auto mb-2 bg-modern-vino/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Coffee className="w-5 h-5 text-modern-vino" />
              </div>
              <h3 className="text-sm md:text-base font-medium mb-1">Desayuno Incluido</h3>
              <p className="text-xs text-modern-humo-claro">Buffet gourmet</p>
            </div>

            {/* 3. WiFi Premium */}
            <div className="group text-center p-4 md:p-5 bg-modern-blanco/50 hover:bg-modern-vino/5 transition-all duration-300 rounded-lg">
              <div className="w-12 h-12 mx-auto mb-2 bg-modern-vino/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Wifi className="w-5 h-5 text-modern-vino" />
              </div>
              <h3 className="text-sm md:text-base font-medium mb-1">WiFi Premium</h3>
              <p className="text-xs text-modern-humo-claro">Alta velocidad</p>
            </div>

            {/* 4. Spa & Bienestar */}
            <div className="group text-center p-4 md:p-5 bg-modern-blanco/50 hover:bg-modern-vino/5 transition-all duration-300 rounded-lg">
              <div className="w-12 h-12 mx-auto mb-2 bg-modern-vino/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="w-5 h-5 text-modern-vino" />
              </div>
              <h3 className="text-sm md:text-base font-medium mb-1">Spa & Bienestar</h3>
              <p className="text-xs text-modern-humo-claro">Masajes relajantes</p>
            </div>
          </div>

          {/* Línea divisoria sutil */}
          <div className="w-full h-px bg-modern-vino/10 mb-6 md:mb-8"></div>

          {/* Grid de 4 estadísticas - MÁS PEQUEÑAS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            
            {/* 1. Habitaciones */}
            <div className="text-center group">
              <div className="text-xl md:text-2xl lg:text-3xl font-light text-modern-vino mb-1 group-hover:scale-110 transition-transform duration-300">
                120+
              </div>
              <div className="text-[10px] md:text-xs text-modern-humo-claro uppercase tracking-wider">
                HABITACIONES DE LUJO
              </div>
            </div>

            {/* 2. Suites */}
            <div className="text-center group">
              <div className="text-xl md:text-2xl lg:text-3xl font-light text-modern-vino mb-1 group-hover:scale-110 transition-transform duration-300">
                15
              </div>
              <div className="text-[10px] md:text-xs text-modern-humo-claro uppercase tracking-wider">
                TIPOS DE SUITES
              </div>
            </div>

            {/* 3. Servicio */}
            <div className="text-center group">
              <div className="text-xl md:text-2xl lg:text-3xl font-light text-modern-vino mb-1 group-hover:scale-110 transition-transform duration-300">
                24/7
              </div>
              <div className="text-[10px] md:text-xs text-modern-humo-claro uppercase tracking-wider">
                SERVICIO PERSONALIZADO
              </div>
            </div>

            {/* 4. Huéspedes */}
            <div className="text-center group">
              <div className="text-xl md:text-2xl lg:text-3xl font-light text-modern-vino mb-1 group-hover:scale-110 transition-transform duration-300">
                500+
              </div>
              <div className="text-[10px] md:text-xs text-modern-humo-claro uppercase tracking-wider">
                HUÉSPEDES FELICES
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== HABITACIONES - 4 CARDS ========== */}
      <section className="py-12 md:py-16 bg-modern-blanco">
        <div className="container-modern">
          {/* Cabecera */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-modern-vino text-xs tracking-[0.3em] font-medium">
              HABITACIONES
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light mt-2 mb-3">
              El arte de <span className="text-modern-vino font-medium">descansar</span>
            </h2>
            <p className="text-xs md:text-sm text-modern-humo-claro">
              Cada espacio está cuidadosamente diseñado para envolverte en una atmósfera de paz y sofisticación.
            </p>
          </div>

          {/* Grid de 4 habitaciones */}
          <div className="grid md:grid-cols-2 gap-4 md:gap-5">
            
            {/* Suite Presidencial */}
            <div className="group relative h-[300px] md:h-[350px] overflow-hidden rounded-lg shadow-lg">
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                style={{ backgroundImage: `url('https://images.pexels.com/photos/2507016/pexels-photo-2507016.jpeg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-modern-negro/90 via-modern-negro/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-lg md:text-xl font-light mb-1">Suite Presidencial</h3>
                <p className="text-white/80 text-xs mb-2">Vista panorámica • Terraza • Jacuzzi</p>
                <div className="flex items-center gap-2">
                  <span className="text-base md:text-lg text-modern-vino">$1,200</span>
                  <span className="text-[10px] text-white/60">/noche</span>
                </div>
              </div>
            </div>

            {/* Suite Deluxe */}
            <div className="group relative h-[300px] md:h-[350px] overflow-hidden rounded-lg shadow-lg">
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                style={{ backgroundImage: `url('https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-modern-negro/90 via-modern-negro/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-lg md:text-xl font-light mb-1">Suite Deluxe</h3>
                <p className="text-white/80 text-xs mb-2">Balcón privado • Desayuno incluido</p>
                <div className="flex items-center gap-2">
                  <span className="text-base md:text-lg text-modern-vino">$750</span>
                  <span className="text-[10px] text-white/60">/noche</span>
                </div>
              </div>
            </div>

            {/* Habitación Ejecutiva */}
            <div className="group relative h-[300px] md:h-[350px] overflow-hidden rounded-lg shadow-lg">
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                style={{ backgroundImage: `url('https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-modern-negro/90 via-modern-negro/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-lg md:text-xl font-light mb-1">Habitación Ejecutiva</h3>
                <p className="text-white/80 text-xs mb-2">Área de trabajo • WiFi premium</p>
                <div className="flex items-center gap-2">
                  <span className="text-base md:text-lg text-modern-vino">$450</span>
                  <span className="text-[10px] text-white/60">/noche</span>
                </div>
              </div>
            </div>

            {/* Suite Panorámica */}
            <div className="group relative h-[300px] md:h-[350px] overflow-hidden rounded-lg shadow-lg">
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                style={{ backgroundImage: `url('https://images.pexels.com/photos/271643/pexels-photo-271643.jpeg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-modern-negro/90 via-modern-negro/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-lg md:text-xl font-light mb-1">Suite Panorámica</h3>
                <p className="text-white/80 text-xs mb-2">Vista 180° • Hidromasaje • Terraza infinity</p>
                <div className="flex items-center gap-2">
                  <span className="text-base md:text-lg text-modern-vino">$950</span>
                  <span className="text-[10px] text-white/60">/noche</span>
                </div>
              </div>
            </div>
          </div>

          {/* Botón Ver Todas */}
          <div className="text-center mt-6">
            <Link 
              href="/habitaciones" 
              className="inline-block border border-modern-vino text-modern-vino px-5 py-2 
                       hover:bg-modern-vino hover:text-white transition-all duration-300
                       font-medium tracking-wide text-xs"
            >
              Ver Todas las Habitaciones
            </Link>
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIOS ========== */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-modern">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-modern-vino text-xs tracking-[0.3em] uppercase">TESTIMONIOS</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light mt-2">
              Lo que dicen nuestros huéspedes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: 'Ana Martínez', text: 'Una experiencia inolvidable. Las habitaciones son espectaculares.', rating: 5 },
              { name: 'Carlos Rodríguez', text: 'El mejor hotel en el que me he hospedado. Servicio excepcional.', rating: 5 },
              { name: 'Laura Sánchez', text: 'Las habitaciones son preciosas y la ubicación es perfecta.', rating: 5 },
            ].map((testimonio, index) => (
              <div key={index} className="bg-modern-blanco p-5 shadow-md hover:shadow-lg transition-shadow rounded-lg">
                <div className="flex gap-1 text-modern-vino mb-2">
                  {[...Array(testimonio.rating)].map((_, i) => (
                    <Star key={i} size={12} fill="currentColor" />
                  ))}
                </div>
                <p className="text-modern-humo-claro mb-3 italic text-xs">"{testimonio.text}"</p>
                <p className="font-medium text-xs">{testimonio.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA FINAL ========== */}
      <section className="py-12 bg-modern-vino relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="container-modern relative z-10">
          <div className="max-w-2xl mx-auto text-center text-white">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-light mb-2">
              ¿Listo para vivir la experiencia?
            </h2>
            <p className="text-white/80 text-xs md:text-sm mb-4">
              Verifica disponibilidad y reserva tu habitación en minutos
            </p>
            <Link 
              href="/reservas" 
              className="inline-block bg-white text-modern-vino px-6 py-2 text-xs md:text-sm font-medium
                       hover:bg-modern-blanco transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Ver Disponibilidad
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}