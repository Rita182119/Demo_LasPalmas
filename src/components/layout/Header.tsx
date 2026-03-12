// src/components/layout/Header.tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Hotel } from 'lucide-react';

const navigation = [
  { name: 'Inicio', href: '/' },
  { name: 'Habitaciones', href: '/habitaciones' },
  { name: 'Servicios', href: '/servicios' },
  { name: 'Galería', href: '/galeria' },
  { name: 'Contacto', href: '/contacto' },
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  // Prevenir scroll cuando el menú está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      <header className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-modern-negro/95 backdrop-blur-md shadow-modern' // MÁS SÓLIDO al hacer scroll
          : 'bg-modern-vino/90 backdrop-blur-sm' // COLOR VINO desde el inicio
      }`}>
        <nav className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 md:h-24">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group z-50">
              <Hotel 
                size={28} 
                className="text-white transition-all duration-300" // Icono blanco
              />
              <div>
                <span className="text-xl md:text-2xl font-light tracking-wider text-white block leading-tight">
                  Las<span className="text-white font-bold">Palmas</span> {/* Texto blanco */}
                </span>
                <span className="hidden md:block text-[8px] tracking-[0.3em] text-white/70">
                  HOTEL BOUTIQUE
                </span>
              </div>
            </Link>

            {/* Desktop Navigation - TEXTO BLANCO */}
            <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm tracking-wider font-light transition-all duration-300 relative group text-white/90 hover:text-white"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>

            {/* Desktop CTA - BOTÓN BLANCO CON TEXTO VINO */}
            <div className="hidden md:block">
              <Link
                href="/reservas"
                className="px-4 lg:px-6 py-2 lg:py-3 bg-white text-modern-vino text-xs lg:text-sm tracking-wider font-medium
                         transition-all duration-300 hover:bg-modern-blanco hover:shadow-lg whitespace-nowrap"
              >
                Reservar Habitación
              </Link>
            </div>

            {/* Mobile menu button - BLANCO */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden transition-all duration-300 z-[60] p-2 text-white`}
              aria-label="Menú"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Menú móvil lateral izquierdo - COLOR VINO */}
      <div 
        className={`fixed inset-0 z-[55] transition-all duration-500 ${
          isOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Overlay derecho - más oscuro */}
        <div 
          className={`absolute inset-0 bg-modern-negro/80 backdrop-blur-sm transition-opacity duration-500 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Panel izquierdo - COLOR VINO */}
        <div 
          className={`absolute left-0 top-0 h-full w-[85%] sm:w-[400px] bg-modern-vino shadow-2xl transform transition-transform duration-500 ease-out ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full p-8 pt-24">
            {/* Logo en el menú - con texto blanco */}
            <div className="flex items-center gap-3 mb-12 border-b border-white/20 pb-6">
              <Hotel size={32} className="text-white" />
              <div>
                <span className="text-2xl font-light tracking-wider text-white">
                  Las<span className="text-white font-bold">Palmas</span>
                </span>
                <span className="block text-[10px] tracking-[0.3em] text-white/60">
                  HOTEL BOUTIQUE
                </span>
              </div>
            </div>

            {/* Navegación - textos blancos */}
            <nav className="flex-1">
              <ul className="space-y-6">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-2xl text-white/90 hover:text-white transition-colors font-light block py-2
                               border-l-2 border-transparent hover:border-white pl-4"
                      onClick={handleLinkClick}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Reserva en móvil - botón blanco sobre vino */}
            <div className="mt-auto pt-8 border-t border-white/20">
              <Link
                href="/reservas"
                className="block w-full bg-white text-modern-vino text-center py-4 text-lg font-medium
                         hover:bg-modern-blanco transition-colors"
                onClick={handleLinkClick}
              >
                Reservar Habitación
              </Link>
              <p className="text-center text-white/60 text-xs mt-6">
                Hotel Las Palmas © 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};