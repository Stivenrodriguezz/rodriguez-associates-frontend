'use client';

export default function PorQueNosotros() {
  const diferenciadores = [
    {
      numero: '01',
      titulo: 'Enfoque en control, no en ejecución',
      descripcion:
        'No vendemos desarrollo. Diseñamos sistemas que permiten dirigir el negocio con claridad y precisión.',
    },
    {
      numero: '02',
      titulo: 'Pensamiento estructural',
      descripcion:
        'Analizamos el negocio como un sistema completo, no como tareas aisladas. Cada decisión tiene impacto en toda la arquitectura.',
    },
    {
      numero: '03',
      titulo: 'Resultados medibles',
      descripcion:
        'Todo lo que construimos puede ser monitoreado, evaluado y optimizado. Eliminamos la improvisación.',
    },
    {
      numero: '04',
      titulo: 'Criterio ejecutivo',
      descripcion:
        'No operamos como proveedores técnicos, sino como aliados estratégicos en la toma de decisiones.',
    },
    {
      numero: '05',
      titulo: 'Escalabilidad real',
      descripcion:
        'Diseñamos estructuras que crecen sin colapsar, preparadas para volumen, complejidad y evolución.',
    },
  ];

  return (
    <section
      id="por-que"
      className="w-full min-h-screen bg-[#0A0E27] py-24 px-6 md:px-12 lg:px-20"
    >
      {/* CONTENEDOR PRINCIPAL */}
      <div className="max-w-6xl mx-auto">
        {/* INTRODUCCIÓN */}
        <div className="mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-[#F5F5F5] mb-8 leading-tight">
            ¿Por qué <span className="text-[#D4AF37]">nosotros?</span>
          </h2>

          {/* PÁRRAFO PRINCIPAL */}
          <p className="text-lg text-[#E8E8E8] leading-relaxed mb-6 max-w-4xl">
            En Rodríguez & Associates, no abordamos los desafíos empresariales desde la ejecución aislada, sino desde la{' '}
            <span className="text-[#D4AF37] font-semibold">arquitectura estratégica</span>.
          </p>

          {/* PÁRRAFO COMPARATIVO */}
          <p className="text-lg text-[#E8E8E8] leading-relaxed mb-6 max-w-4xl">
            Mientras otros proveedores se enfocan en desarrollar piezas —sitios web, aplicaciones o campañas— nosotros diseñamos{' '}
            <span className="text-[#D4AF37] font-semibold">sistemas integrales</span> que conectan operaciones, datos y decisiones bajo una lógica de control y crecimiento sostenible.
          </p>

          {/* PREMISA CLAVE - DESTACADA */}
          <div className="bg-[#1A1F3A] border-l-4 border-[#D4AF37] p-8 my-8 max-w-4xl">
            <p className="text-xl text-[#F5F5F5] font-light italic">
              Si no mejora la capacidad de decisión,
              <br />
              <span className="text-[#D4AF37] font-semibold">no es una solución, es un gasto.</span>
            </p>
          </div>

          {/* PÁRRAFO CIERRE INTRODUCCIÓN */}
          <p className="text-lg text-[#E8E8E8] leading-relaxed max-w-4xl">
            Nuestro enfoque combina ingeniería, análisis y visión ejecutiva para transformar estructuras ineficientes en mecanismos precisos, medibles y escalables.
          </p>
        </div>

        {/* SEPARADOR */}
        <div className="w-full h-px bg-gradient-to-r from-[#D4AF37] via-[#404040] to-transparent mb-20" />

        {/* DIFERENCIADORES */}
        <div className="mb-20">
          <h3 className="text-3xl md:text-4xl font-bold text-[#F5F5F5] mb-12">
            ⚙️ <span className="text-[#D4AF37]">Diferenciadores</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {diferenciadores.map((diff) => (
              <div
                key={diff.numero}
                className="bg-[#1A1F3A] border border-[#404040] hover:border-[#D4AF37] p-8 transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/20"
              >
                {/* NÚMERO */}
                <div className="mb-4">
                  <span className="text-[#D4AF37] text-5xl font-bold">{diff.numero}</span>
                </div>

                {/* TÍTULO */}
                <h4 className="text-xl font-semibold text-[#F5F5F5] mb-4">
                  {diff.titulo}
                </h4>

                {/* DESCRIPCIÓN */}
                <p className="text-[#E8E8E8] font-light leading-relaxed">
                  {diff.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SEPARADOR */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#404040] to-[#D4AF37] mb-20" />

        {/* CTA FINAL */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-2xl md:text-3xl text-[#F5F5F5] leading-relaxed font-light mb-8">
            Trabajar con nosotros no es delegar un proyecto.
            <br />
            <span className="text-[#D4AF37] font-semibold">
              Es incorporar una capa de ingeniería estratégica dentro de su negocio.
            </span>
          </p>

          <button className="inline-block px-12 py-4 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#0A0E27] transition-all duration-300">
            Explorar capacidades
          </button>
        </div>
      </div>
    </section>
  );
}