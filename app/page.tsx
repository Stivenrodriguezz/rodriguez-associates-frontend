'use client';

import { useEffect } from 'react';

import { ModalProvider, useModal } from '@/context/ModalContext';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PorQueNosotros from '@/components/PorQueNosotros';
import Capacidades from '@/components/Capacidades';
import Servicios from '@/components/Servicios';
import Escenarios from '@/components/Escenarios';
import Tecnologias from '@/components/Tecnologias';
import Equipo from '@/components/Equipo';
import Contacto from '@/components/Contacto';
import Footer from '@/components/Footer';
import WhatsappButton from '@/components/WhatsappButton';

import DiagnosticoModal from '@/components/DiagnosticoModal';

function PageContent() {
  const { isOpen, closeModal, openModal } = useModal();

  useEffect(() => {
    const handleAbrirDiagnostico = () => {
      openModal();
    };

    window.addEventListener(
      'abrirDiagnostico',
      handleAbrirDiagnostico
    );

    return () => {
      window.removeEventListener(
        'abrirDiagnostico',
        handleAbrirDiagnostico
      );
    };
  }, [openModal]);

  return (
    <main className="bg-[#0A0E27] min-h-screen overflow-x-hidden">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <Hero />

      {/* POR QUÉ NOSOTROS */}
      <PorQueNosotros />

      {/* CAPACIDADES */}
      <Capacidades />

      {/* SERVICIOS */}
      <Servicios />

      {/* ESCENARIOS */}
      <Escenarios />

      {/* TECNOLOGÍAS */}
      <Tecnologias />

      {/* EQUIPO ESTRATÉGICO */}
      <Equipo />

      {/* CONTACTO */}
      <Contacto />

      {/* FOOTER */}
      <Footer />

      {/* WHATSAPP FLOATING BUTTON */}
      <WhatsappButton />

      {/* MODAL GLOBAL */}
      <DiagnosticoModal
        isOpen={isOpen}
        onClose={closeModal}
      />

    </main>
  );
}

export default function Home() {
  return (
    <ModalProvider>
      <PageContent />
    </ModalProvider>
  );
}