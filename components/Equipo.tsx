'use client';

import { useState } from 'react';
import Image from 'next/image';
import EquipoModal from './EquipoModal';

interface Miembro {
  id: number;
  nombre: string;
  cargo: string;
  imagen: string;
  descripcion: string;
  especialidades: string[];
  frase: string;
}

const miembros: Miembro[] = [
  {
    id: 1,
    nombre: 'Stiven Rodriguez',
    cargo: 'Founder & Managing Partner',
    imagen: '/team/stiven.jpeg',
    descripcion:
      'Como estratega con formación híbrida en Ingeniería de Software y Administración de Empresas, su enfoque se basa en rediseñar estructuras empresariales para convertir la operación en una ventaja competitiva. Su visión combina arquitectura tecnológica, eficiencia financiera y escalabilidad organizacional.',

    especialidades: [
      'Arquitectura de sistemas empresariales',
      'Automatización de procesos operativos',
      'Diseño de estructuras escalables',
      'Ingeniería de flujo crítico',
      'Transformación digital estratégica',
      'Soberanía operativa basada en datos',
    ],

    frase:
      'No optimizamos para sobrevivir; automatizamos para conquistar.',
  },

  {
    id: 2,
    nombre: 'David Montenegro',
    cargo: 'Legal Strategist & Compliance Architect',
    imagen: '/team/david.jpeg',
    descripcion:
      'Especialista en derecho corporativo y tecnológico enfocado en construir arquitecturas legales que protegen la soberanía operativa, financiera y digital de las organizaciones. Su enfoque convierte el cumplimiento normativo en una ventaja estructural.',

    especialidades: [
      'Compliance corporativo',
      'Protección jurídica digital',
      'Arquitectura legal empresarial',
      'Blindaje contractual y operativo',
      'Protección de activos tecnológicos',
      'Gestión de riesgo normativo',
    ],

    frase:
      'La innovación sin blindaje jurídico es vulnerabilidad disfrazada de crecimiento.',
  },

  {
    id: 3,
    nombre: 'Paola Castiblanco',
    cargo: 'Chief Financial Control Strategist',
    imagen: '/team/paola.jpeg',
    descripcion:
      'Especialista en control financiero, contabilidad corporativa y sostenibilidad estructural. Su enfoque transforma la información financiera en inteligencia estratégica para proteger capital, optimizar rentabilidad y sostener crecimiento empresarial.',

    especialidades: [
      'Arquitectura financiera',
      'Control de costos y rentabilidad',
      'Inteligencia tributaria estratégica',
      'Análisis financiero corporativo',
      'Sistemas contables escalables',
      'Gestión financiera antifrágil',
    ],

    frase:
      'Las empresas vulnerables reaccionan tarde; nosotros diseñamos estructuras financieras preparadas para anticiparse.',
  },
];

export default function Equipo() {
  const [selectedMember, setSelectedMember] = useState<Miembro | null>(null);

  return (
    <section
      id="equipo"
      className="w-full min-h-screen bg-[#0A0E27] py-28 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-24">

          <p className="uppercase tracking-[0.4em] text-[#D4AF37] text-sm mb-6">
            Leadership Structure
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-[#F5F5F5] leading-tight">
            Arquitectura
            <br />
            <span className="text-[#D4AF37]">
              Estratégica
            </span>
          </h2>

          <p className="text-xl text-[#B8B8B8] max-w-4xl mx-auto mt-10 leading-relaxed font-light">
            Rodríguez & Associates integra visión empresarial,
            ingeniería estructural, blindaje jurídico y control financiero
            dentro de una sola arquitectura de ejecución.
          </p>
        </div>

        {/* CEO */}
        <div className="flex justify-center mb-24">

          <div
            onClick={() => setSelectedMember(miembros[0])}
            className="group cursor-pointer text-center"
          >

            <div className="relative w-72 h-72 rounded-full overflow-hidden border-4 border-[#D4AF37] transition-all duration-500 group-hover:scale-105 shadow-[0_0_60px_rgba(212,175,55,0.18)]">

              <Image
                src={miembros[0].imagen}
                alt={miembros[0].nombre}
                fill
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27] via-transparent to-transparent opacity-60" />
            </div>

            <h3 className="text-3xl font-bold text-[#F5F5F5] mt-8">
              {miembros[0].nombre}
            </h3>

            <p className="text-[#D4AF37] mt-2 tracking-wide">
              {miembros[0].cargo}
            </p>
          </div>
        </div>

        {/* MIEMBROS ABAJO */}
        <div className="grid md:grid-cols-2 gap-20 max-w-5xl mx-auto">

          {miembros.slice(1).map((miembro) => (
            <div
              key={miembro.id}
              onClick={() => setSelectedMember(miembro)}
              className="group cursor-pointer text-center"
            >

              <div className="relative w-60 h-60 mx-auto rounded-full overflow-hidden border-4 border-[#D4AF37]/70 transition-all duration-500 group-hover:scale-105 shadow-[0_0_40px_rgba(212,175,55,0.12)]">

                <Image
                  src={miembro.imagen}
                  alt={miembro.nombre}
                  fill
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E27] via-transparent to-transparent opacity-60" />
              </div>

              <h3 className="text-2xl font-bold text-[#F5F5F5] mt-8">
                {miembro.nombre}
              </h3>

              <p className="text-[#D4AF37] mt-2 tracking-wide">
                {miembro.cargo}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      <EquipoModal
        isOpen={selectedMember !== null}
        onClose={() => setSelectedMember(null)}
        miembro={selectedMember}
      />
    </section>
  );
}