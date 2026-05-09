'use client';

export default function Tecnologias() {
  const pilares = [
    {
      icono: '🖥️',
      titulo: 'Arquitectura Frontend',
      descripcion: 'Tecnologías enfocadas en velocidad, experiencia de usuario y escalabilidad visual.',
      tecnologias: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    },
    {
      icono: '⚙️',
      titulo: 'Sistemas Backend y Automatización',
      descripcion: 'Infraestructura orientada a lógica de negocio, integración y procesamiento operativo.',
      tecnologias: ['Java', 'Spring Boot', 'Node.js', 'APIs REST'],
    },
    {
      icono: '☁️',
      titulo: 'Infraestructura y Despliegue',
      descripcion: 'Entornos preparados para estabilidad, seguridad y crecimiento empresarial.',
      tecnologias: ['AWS', 'Cloudflare', 'Docker', 'Vercel'],
    },
    {
      icono: '🗄️',
      titulo: 'Gestión y Estructura de Datos',
      descripcion: 'Sistemas orientados a organización, trazabilidad y disponibilidad de información.',
      tecnologias: ['PostgreSQL', 'MySQL', 'MongoDB'],
    },
    {
      icono: '📊',
      titulo: 'Visualización y Control Operativo',
      descripcion: 'Herramientas utilizadas para monitoreo, métricas y control estratégico.',
      tecnologias: ['Dashboards', 'Sistemas KPI', 'Integraciones en tiempo real', 'Automatización de reportes'],
    },
  ];

  return (
    <section
      id="tecnologias"
      className="w-full min-h-screen bg-[#0A0E27] py-24 px-6 md:px-12 lg:px-20"
    >
      {/* CONTENEDOR PRINCIPAL */}
      <div className="max-w-7xl mx-auto">
        {/* ENCABEZADO */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-[#F5F5F5] mb-6">
            Infraestructura <span className="text-[#D4AF37]">tecnológica</span>
            <br />
            detrás de cada solución
          </h2>

          <p className="text-xl md:text-2xl text-[#E8E8E8] font-light max-w-4xl mx-auto mt-8">
            Seleccionamos tecnologías y arquitecturas alineadas a estabilidad, escalabilidad, rendimiento y capacidad operativa real.
          </p>
        </div>

        {/* SEPARADOR */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-20" />

        {/* GRID DE PILARES TECNOLÓGICOS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-20">
          {pilares.map((pilar, idx) => (
            <div
              key={idx}
              className="bg-[#1A1F3A] border-2 border-[#404040] hover:border-[#D4AF37] p-8 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/20"
            >
              {/* ÍCONO */}
              <div className="text-4xl mb-4">
                {pilar.icono}
              </div>

              {/* TÍTULO */}
              <h3 className="text-lg font-bold text-[#F5F5F5] mb-3">
                {pilar.titulo}
              </h3>

              {/* DESCRIPCIÓN */}
              <p className="text-sm text-[#E8E8E8] font-light leading-relaxed mb-6">
                {pilar.descripcion}
              </p>

              {/* SEPARADOR */}
              <div className="h-px bg-gradient-to-r from-[#D4AF37] via-[#404040] to-transparent mb-6" />

              {/* TECNOLOGÍAS */}
              <ul className="space-y-2">
                {pilar.tecnologias.map((tech, techIdx) => (
                  <li key={techIdx} className="text-[#E8E8E8] font-light flex items-start gap-2 text-sm">
                    <span className="text-[#D4AF37] font-bold">•</span>
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* SEPARADOR */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-20" />

        {/* CTA FINAL */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-2xl md:text-3xl text-[#F5F5F5] leading-relaxed font-light mb-8">
            Cada tecnología es seleccionada estratégicamente.
            <br />
            <span className="text-[#D4AF37] font-semibold">
              No usamos herramientas por tendencia, sino por rendimiento y alineación operativa.
            </span>
          </p>

          <button className="inline-block px-12 py-4 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#0A0E27] transition-all duration-300">
            Conocer nuestra arquitectura
          </button>
        </div>
      </div>
    </section>
  );
}