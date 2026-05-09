'use client';

import { useEffect, useState } from 'react';

const sections = [
  { id: 'hero', label: 'INICIO' },
  { id: 'por-que', label: 'NOSOTROS' },
  { id: 'capacidades', label: 'CAPACIDADES' },
  { id: 'servicios', label: 'SERVICIOS' },
  { id: 'escenarios', label: 'ESCENARIOS' },
  { id: 'tecnologias', label: 'TECNOLOGÍAS' },
  { id: 'equipo', label: 'EQUIPO' },
  { id: 'contacto', label: 'CONTACTO' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPosition = window.scrollY + 200;

      sections.forEach((section) => {
        const element = document.getElementById(section.id);

        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section.id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleAbrirDiagnostico = () => {
    const event = new CustomEvent('abrirDiagnostico');
    window.dispatchEvent(event);
  };

  return (
    <>
      {/* ================= HEADER SOLO NAV ================= */}
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0A0E27]/85 backdrop-blur-xl border-b border-[#D4AF37]/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10">
          
          <div className="flex items-center justify-center h-24">

            {/* NAV CENTRADO PERFECTO */}
            <nav className="hidden xl:flex items-center gap-6">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`relative text-sm tracking-[0.18em] uppercase transition-all duration-300 ${
                    activeSection === section.id
                      ? 'text-[#D4AF37]'
                      : 'text-[#E8E8E8] hover:text-[#D4AF37]'
                  }`}
                >
                  {section.label}

                  {activeSection === section.id && (
                    <span className="absolute left-0 -bottom-2 w-full h-px bg-[#D4AF37]" />
                  )}
                </button>
              ))}
            </nav>

            {/* MOBILE */}
            <div className="xl:hidden ml-auto">
              <button onClick={() => setMenuOpen(!menuOpen)}>
                <div className="w-7 h-[2px] bg-[#D4AF37] mb-1" />
                <div className="w-7 h-[2px] bg-[#D4AF37] mb-1" />
                <div className="w-7 h-[2px] bg-[#D4AF37]" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* ================= LEFT FIXED RAIL ================= */}
      <div className="fixed left-4 md:left-6 lg:left-10 top-6 z-50 flex flex-col gap-6">

        {/* LOGO */}
        <div
          onClick={() => scrollToSection('hero')}
          className="cursor-pointer"
        >
          <h1 className="text-sm md:text-base font-bold tracking-[0.14em] text-[#F5F5F5] leading-tight whitespace-nowrap">
            RODRÍGUEZ
            <span className="text-[#D4AF37]"> & ASSOCIATES</span>
          </h1>

          <p className="text-[7px] md:text-[8px] tracking-[0.22em] text-[#A0A0A0] mt-1 uppercase whitespace-nowrap">
            Business Engineering Firm
          </p>
        </div>

        {/* BOTÓN DIAGNÓSTICO */}
        <button
          onClick={handleAbrirDiagnostico}
          className="px-4 py-3 border border-[#D4AF37] text-[#D4AF37] 
                     uppercase tracking-[0.15em] text-xs 
                     rounded-full bg-[#0A0E27]/80 backdrop-blur-xl
                     hover:bg-[#D4AF37] hover:text-[#0A0E27]
                     transition-all shadow-lg whitespace-nowrap"
        >
          Diagnóstico
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <div className="fixed top-24 left-0 w-full bg-[#0A0E27]/95 backdrop-blur-xl z-40 border-t border-[#D4AF37]/20">
          <div className="flex flex-col px-6 py-8 space-y-6">

            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`text-left uppercase tracking-[0.2em] text-sm ${
                  activeSection === section.id
                    ? 'text-[#D4AF37]'
                    : 'text-[#E8E8E8]'
                }`}
              >
                {section.label}
              </button>
            ))}

          </div>
        </div>
      )}
    </>
  );
}