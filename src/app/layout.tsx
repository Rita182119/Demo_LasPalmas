// src/app/layout.tsx
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import "./globals.css";

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Hotel Las Palmas - Hotel Boutique de Lujo",
  description: "Descubre el lujo y la comodidad en nuestras exclusivas habitaciones. Hotel boutique con las mejores vistas.",
};

// Suprimir el error de hidratación por extensiones del navegador
if (typeof window !== 'undefined') {
  // @ts-ignore
  window.__NEXT_HYDRATION_MISMATCH__ = true;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body className={inter.className} suppressHydrationWarning={true}>
        <Header />
        {/* Padding superior para evitar que el header fijo tape el contenido */}
        <div className="pt-20 md:pt-24">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}