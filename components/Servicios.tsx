'use client';

import { useState } from 'react';
import ServicioModal from './ServicioModal';

interface Servicio {
  id: number;
  titulo: string;
  descripcion: string;
  beneficios: string[];
  incluye: string[];
  ejemplos: string[];
  resultado: string;
}

export default function Servicios() {
  const [selectedServicio, setSelectedServicio] = useState<Servicio | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const servicios: Servicio[] = [
    {
      id: 1,
      titulo: 'Diagnóstico y Optimización Operativa',
      descripcion:
        'Analizamos la estructura operativa del negocio para detectar pérdidas invisibles, procesos innecesarios y puntos de fricción que limitan la eficiencia y el crecimiento. Nuestro enfoque combina análisis empresarial e ingeniería operativa para entender cómo funciona realmente la organización y dónde se está perdiendo tiempo, dinero y capacidad de ejecución.',
      beneficios: [
        'Mayor claridad sobre el funcionamiento interno del negocio',
        'Reducción de desperdicios operativos y tiempos improductivos',
        'Mejora en la toma de decisiones estratégicas y administrativas',
      ],
      incluye: [
        'Evaluación de procesos operativos y administrativos',
        'Identificación de cuellos de botella y dependencias críticas',
        'Análisis de estructura organizacional y flujo de trabajo',
        'Detección de procesos redundantes o ineficientes',
      ],
      ejemplos: [
        'Optimización del flujo de atención en empresas de servicios',
        'Rediseño de procesos administrativos manuales',
        'Evaluación de operaciones con baja trazabilidad de información',
      ],
      resultado:
        'Una operación más clara, organizada y preparada para funcionar con mayor eficiencia y control.',
    },
    {
      id: 2,
      titulo: 'Automatización de Procesos',
      descripcion:
        'Diseñamos automatizaciones orientadas a reducir carga operativa, minimizar errores humanos y acelerar procesos críticos. Eliminamos tareas repetitivas mediante sistemas que mejoran la velocidad, precisión y capacidad de control del negocio.',
      beneficios: [
        'Ahorro significativo de tiempo operativo',
        'Reducción de errores manuales y reprocesos',
        'Mayor capacidad de escalabilidad sin aumentar carga administrativa',
      ],
      incluye: [
        'Automatización de tareas repetitivas',
        'Integración entre herramientas y plataformas',
        'Optimización de flujos de trabajo',
        'Implementación de lógica operativa automatizada',
      ],
      ejemplos: [
        'Automatización de reportes y consolidación de información',
        'Integración de formularios, correos y bases de datos',
        'Procesos automáticos de seguimiento y control interno',
      ],
      resultado: 'Operaciones más ágiles, precisas y sostenibles a largo plazo.',
    },
    {
      id: 3,
      titulo: 'Desarrollo de Plataformas a Medida',
      descripcion:
        'Creamos soluciones digitales diseñadas específicamente para la lógica y necesidades de cada empresa. Desarrollamos plataformas enfocadas en mejorar control, productividad y centralización operativa.',
      beneficios: [
        'Sistemas alineados al funcionamiento real del negocio',
        'Mayor control sobre operaciones y procesos internos',
        'Herramientas preparadas para crecimiento y evolución futura',
      ],
      incluye: [
        'Desarrollo de plataformas internas y corporativas',
        'Sistemas personalizados de gestión y operación',
        'Integración de módulos y funcionalidades específicas',
        'Arquitectura escalable y adaptable',
      ],
      ejemplos: [
        'Dashboards internos de control operativo',
        'Sistemas de gestión de clientes o procesos internos',
        'Plataformas administrativas y de seguimiento empresarial',
      ],
      resultado:
        'Herramientas digitales que fortalecen la capacidad operativa y la toma de decisiones.',
    },
    {
      id: 4,
      titulo: 'Sistemas de Control y Visualización',
      descripcion:
        'Implementamos sistemas de monitoreo y visualización de datos que permiten comprender el comportamiento del negocio en tiempo real y actuar con mayor precisión.',
      beneficios: [
        'Mayor visibilidad operativa y financiera',
        'Decisiones respaldadas por datos reales',
        'Capacidad de reacción más rápida ante problemas o desviaciones',
      ],
      incluye: [
        'Dashboards personalizados',
        'Visualización de KPIs estratégicos',
        'Centralización de métricas operativas y financieras',
        'Estructuración de indicadores de control',
      ],
      ejemplos: [
        'Paneles de rendimiento operativo',
        'Monitoreo de ventas y flujo de ingresos',
        'Visualización de métricas de productividad y eficiencia',
      ],
      resultado:
        'Mayor control sobre la operación y una gestión basada en información clara y medible.',
    },
    {
      id: 5,
      titulo: 'Infraestructura y Presencia Digital',
      descripcion:
        'Desarrollamos entornos digitales sólidos y profesionales que fortalecen la percepción empresarial y mejoran la estructura digital de la organización.',
      beneficios: [
        'Imagen corporativa más profesional y estratégica',
        'Mejor posicionamiento y presencia digital',
        'Plataformas preparadas para crecimiento y expansión',
      ],
      incluye: [
        'Desarrollo de sitios web corporativos',
        'Landing pages estratégicas',
        'Optimización estructural y experiencia digital',
        'Implementación de ecosistemas digitales empresariales',
      ],
      ejemplos: [
        'Sitios corporativos premium',
        'Plataformas institucionales',
        'Ecosistemas digitales orientados a captación y posicionamiento',
      ],
      resultado:
        'Una presencia digital alineada con el nivel estratégico y profesional del negocio.',
    },
    {
      id: 6,
      titulo: 'Estrategia y Escalamiento Empresarial',
      descripcion:
        'Diseñamos estructuras y soluciones orientadas a crecimiento sostenible, optimización de recursos y fortalecimiento de la capacidad operativa de la empresa.',
      beneficios: [
        'Crecimiento más organizado y controlado',
        'Reducción de fricción operativa durante expansión',
        'Mayor estabilidad estructural y administrativa',
      ],
      incluye: [
        'Evaluación estratégica de estructura empresarial',
        'Diseño de modelos operativos escalables',
        'Optimización organizacional y operativa',
        'Planeación de crecimiento estructurado',
      ],
      ejemplos: [
        'Reestructuración operativa para empresas en crecimiento',
        'Organización de procesos para expansión comercial',
        'Optimización de estructuras administrativas saturadas',
      ],
      resultado: 'Negocios preparados para crecer sin perder control ni eficiencia.',
    },
    {
      id: 7,
      titulo: 'Centralización y Gestión de Información',
      descripcion:
        'Unificamos herramientas, procesos y datos para reducir desorden operativo y mejorar acceso a la información crítica del negocio.',
      beneficios: [
        'Información más organizada y accesible',
        'Reducción de duplicidad y pérdida de datos',
        'Mayor control administrativo y operativo',
      ],
      incluye: [
        'Integración de herramientas y plataformas',
        'Organización de flujos de información',
        'Centralización de procesos y datos',
        'Estructuración de sistemas de gestión interna',
      ],
      ejemplos: [
        'Centralización de información empresarial dispersa',
        'Integración de herramientas administrativas y operativas',
        'Organización de datos para seguimiento y control interno',
      ],
      resultado:
        'Una estructura más conectada, eficiente y preparada para operar con mayor claridad y control.',
    },
  ];

  const handleOpenModal = (servicio: Servicio) => {
    setSelectedServicio(servicio);
    setModalOpen(true);
  };

  return (
    <section
      id="servicios"
      className="w-full min-h-screen bg-[#0A0E27] py-24 px-6 md:px-12 lg:px-20"
    >
      {/* CONTENEDOR PRINCIPAL */}
      <div className="max-w-6xl mx-auto">
        {/* ENCABEZADO */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-[#F5F5F5] mb-6">
            Nuestros <span className="text-[#D4AF37]">Servicios</span>
          </h2>
          <p className="text-lg md:text-xl text-[#E8E8E8] font-light max-w-3xl mx-auto">
            Soluciones integrales diseñadas para transformar tu estructura operativa
            <br />
            <span className="text-[#D4AF37] font-semibold">
              en una ventaja competitiva.
            </span>
          </p>
        </div>

        {/* SEPARADOR */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-16" />

        {/* GRID DE SERVICIOS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicios.map((servicio) => (
            <button
              key={servicio.id}
              onClick={() => handleOpenModal(servicio)}
              className="bg-[#1A1F3A] border-2 border-[#404040] hover:border-[#D4AF37] p-8 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/20 text-left group"
            >
              {/* NÚMERO */}
              <div className="mb-6">
                <span className="text-5xl font-bold text-[#D4AF37] group-hover:text-[#F5F5F5] transition-colors">
                  {String(servicio.id).padStart(2, '0')}
                </span>
              </div>

              {/* TÍTULO */}
              <h3 className="text-xl font-bold text-[#F5F5F5] mb-4 group-hover:text-[#D4AF37] transition-colors">
                {servicio.titulo}
              </h3>

              {/* DESCRIPCIÓN CORTA */}
              <p className="text-[#E8E8E8] font-light leading-relaxed text-sm mb-6">
                {servicio.descripcion.substring(0, 100)}...
              </p>

              {/* CTA */}
              <div className="flex items-center gap-2 text-[#D4AF37] font-semibold text-sm group-hover:gap-4 transition-all">
                <span>Conocer más</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </button>
          ))}
        </div>

        {/* SEPARADOR FINAL */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-20" />

        {/* CTA FINAL */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-2xl md:text-3xl text-[#F5F5F5] leading-relaxed font-light mb-8">
            ¿Listo para transformar tu negocio?
            <br />
            <span className="text-[#D4AF37] font-semibold">
              Contáctanos y descubre la solución ideal para ti.
            </span>
          </p>

          <button className="inline-block px-12 py-4 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#0A0E27] transition-all duration-300">
            Solicitar consulta
          </button>
        </div>
      </div>

      {/* MODAL */}
      {selectedServicio && (
        <ServicioModal
          servicio={selectedServicio}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      )}
    </section>
  );
}