'use client';

export default function Capacidades() {
  const bloques = [
    {
      numero: '01',
      icono: '🧩',
      titulo: 'ANÁLISIS Y DIAGNÓSTICO ESTRATÉGICO',
      descripcion: 'Antes de construir, entendemos dónde se pierde el dinero.',
      items: [
        'Evaluación de procesos operativos',
        'Identificación de cuellos de botella',
        'Análisis de flujo de ingresos y costos ocultos',
        'Mapeo de estructura organizacional',
        'Detección de ineficiencias críticas',
      ],
      resultado: 'claridad total sobre qué está fallando y por qué.',
    },
    {
      numero: '02',
      icono: '⚙️',
      titulo: 'DISEÑO DE ARQUITECTURA DE SOLUCIÓN',
      descripcion: 'Convertimos problemas difusos en sistemas estructurados.',
      items: [
        'Rediseño de procesos (simplificación operativa)',
        'Diseño de sistemas digitales a medida',
        'Definición de lógica de automatización',
        'Estructuración de flujo de datos y decisiones',
        'Planeación de escalabilidad',
      ],
      resultado: 'un modelo claro de cómo debe funcionar el negocio.',
    },
    {
      numero: '03',
      icono: '🤖',
      titulo: 'IMPLEMENTACIÓN Y AUTOMATIZACIÓN',
      descripcion: 'Llevamos la estrategia a ejecución real.',
      items: [
        'Desarrollo de plataformas internas (dashboards, sistemas)',
        'Automatización de procesos repetitivos',
        'Integración de herramientas y sistemas',
        'Centralización de información',
        'Eliminación de tareas manuales innecesarias',
      ],
      resultado: 'operación más rápida, precisa y controlada.',
    },
    {
      numero: '04',
      icono: '📊',
      titulo: 'CONTROL Y OPTIMIZACIÓN CONTINUA',
      descripcion: 'Lo que no se mide, se descontrola.',
      items: [
        'Implementación de métricas clave (KPIs reales)',
        'Visualización de datos en tiempo real',
        'Ajuste continuo de procesos',
        'Identificación de nuevas oportunidades de mejora',
      ],
      resultado: 'decisiones basadas en datos, no en intuición.',
    },
    {
      numero: '05',
      icono: '💰',
      titulo: 'SISTEMAS DE RENTABILIDAD Y ESCALAMIENTO',
      descripcion:
        'No optimizamos por eficiencia solamente, sino por rentabilidad.',
      items: [
        'Optimización de modelos de ingreso',
        'Estructuración de procesos escalables',
        'Reducción de costos operativos',
        'Preparación para crecimiento sin colapso',
      ],
      resultado: 'negocios más rentables, no solo más "organizados".',
    },
  ];

  return (
    <section
      id="capacidades"
      className="w-full min-h-screen bg-[#0A0E27] py-24 px-6 md:px-12 lg:px-20"
    >
      {/* CONTENEDOR PRINCIPAL */}
      <div className="max-w-6xl mx-auto">
        {/* ENCABEZADO */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-[#F5F5F5] mb-6">
             <span className="text-[#D4AF37]">Erradicamos la ineficiencia</span> desde la raíz.
          </h2>

          <p className="text-xl md:text-2xl text-[#E8E8E8] font-light italic max-w-4xl mx-auto mb-6">
            La ineficiencia es un pecado financiero.
            <br />
            <span className="text-[#D4AF37] font-semibold">
              Nosotros diseñamos sistemas para eliminarla.
            </span>
          </p>
        </div>

        {/* SEPARADOR */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-20" />

        {/* BLOQUES DE CAPACIDADES */}
        <div className="space-y-12">
          {bloques.map((bloque) => (
            <div key={bloque.numero} className="group">
              {/* ENCABEZADO DEL BLOQUE */}
              <div className="flex gap-6 items-start mb-6">
                {/* NÚMERO Y ÍCONO */}
                <div className="flex items-center gap-4 flex-shrink-0">
                  <span className="text-5xl font-bold text-[#D4AF37]">
                    {bloque.numero}
                  </span>
                  <span className="text-4xl">{bloque.icono}</span>
                </div>

                {/* CONTENIDO */}
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-[#F5F5F5] mb-2">
                    {bloque.titulo}
                  </h3>
                  <p className="text-lg text-[#D4AF37] font-light italic">
                    {bloque.descripcion}
                  </p>
                </div>
              </div>

              {/* ITEMS CON BORDE IZQUIERDO */}
              <div className="bg-[#1A1F3A] border-l-4 border-[#D4AF37] p-8 ml-16 mb-6">
                <ul className="space-y-3">
                  {bloque.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-[#E8E8E8] font-light flex items-start gap-3"
                    >
                      <span className="text-[#D4AF37] font-bold mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* RESULTADO */}
              <div className="ml-16 flex items-center gap-3 text-lg text-[#D4AF37] font-semibold">
                <span className="text-[#D4AF37]">👉</span>
                <span>
                  Resultado: <span className="text-[#F5F5F5]">{bloque.resultado}</span>
                </span>
              </div>

              {/* SEPARADOR ENTRE BLOQUES */}
              {bloques.indexOf(bloque) < bloques.length - 1 && (
                <div className="h-px bg-gradient-to-r from-[#404040] via-[#D4AF37]/30 to-[#404040] mt-12 mb-8" />
              )}
            </div>
          ))}
        </div>

        {/* SEPARADOR FINAL */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-20" />

        {/* CTA FINAL */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-2xl md:text-3xl text-[#F5F5F5] leading-relaxed font-light mb-8">
            No implementamos soluciones aisladas.
            <br />
            <span className="text-[#D4AF37] font-semibold">
              Diseñamos sistemas que eliminan la fricción operativa y convierten la estructura del negocio en una ventaja competitiva.
            </span>
          </p>

          <button
            onClick={() => {
                // Abre el modal
                const event = new CustomEvent('abrirDiagnostico');
                window.dispatchEvent(event);
            }}
            className="inline-block px-12 py-4 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#0A0E27] transition-all duration-300"
            >
            Solicitar diagnóstico
            </button>
        </div>
      </div>
    </section>
  );
}