'use client';

interface Escenario {
  numero: string;
  titulo: string;
  problema: string;
  solucion: string;
}

const escenarios: Escenario[] = [
  {
    numero: '01',
    titulo: 'Empresas que crecieron más rápido que su estructura',
    problema:
      'Operaciones que comenzaron a expandirse, pero cuyos procesos internos ya no responden al ritmo del negocio. La información se dispersa, aumentan los errores, aparecen dependencias críticas y el control comienza a perderse silenciosamente.',
    solucion:
      'Intervenimos reorganizando la operación, estructurando procesos y construyendo sistemas preparados para sostener crecimiento real.',
  },
  {
    numero: '02',
    titulo: 'Equipos consumidos por carga operativa innecesaria',
    problema:
      'Negocios donde gran parte del tiempo se pierde en tareas manuales, seguimiento constante, validaciones repetitivas y procesos administrativos que consumen capacidad estratégica.',
    solucion:
      'Reducimos fricción operativa mediante automatización, simplificación y centralización de procesos clave.',
  },
  {
    numero: '03',
    titulo: 'Empresas que toman decisiones sin visibilidad clara',
    problema:
      'Organizaciones donde la información crítica se encuentra dispersa entre herramientas, archivos, conversaciones y procesos poco estructurados. Esto limita capacidad de reacción, control y precisión en la toma de decisiones.',
    solucion:
      'Diseñamos sistemas de monitoreo, dashboards y estructuras de control orientadas a decisiones más rápidas y fundamentadas.',
  },
  {
    numero: '04',
    titulo: 'Operaciones sostenidas por improvisación',
    problema:
      'Procesos que funcionan únicamente gracias al esfuerzo manual, conocimiento informal o dependencia excesiva de personas específicas. Aunque la operación &quot;funciona&quot;, la estructura se vuelve vulnerable, lenta y difícil de escalar.',
    solucion:
      'Transformamos operaciones reactivas en sistemas más sólidos, organizados y sostenibles.',
  },
  {
    numero: '05',
    titulo: 'Empresas con herramientas desconectadas y procesos fragmentados',
    problema:
      'Negocios que utilizan múltiples plataformas, sistemas o métodos de trabajo sin integración ni coherencia operativa. Esto genera duplicidad, desorden y pérdida constante de tiempo e información.',
    solucion:
      'Centralizamos procesos, conectamos herramientas y estructuramos flujos operativos más eficientes.',
  },
  {
    numero: '06',
    titulo: 'Negocios que necesitan crecer sin perder control',
    problema:
      'Empresas que entienden que crecer no consiste únicamente en vender más, sino en construir estructuras capaces de soportar mayor volumen, complejidad y exigencia operativa.',
    solucion:
      'Diseñamos sistemas preparados para aumentar eficiencia, estabilidad y capacidad de escalamiento.',
  },
];

export default function Escenarios() {
  const handleAbrirDiagnostico = () => {
    const event = new CustomEvent('abrirDiagnostico');
    window.dispatchEvent(event);
  };

  return (
    <section
      id="escenarios"
      className="w-full min-h-screen bg-[#0A0E27] py-24 px-6 md:px-12 lg:px-20"
    >
      {/* CONTENEDOR PRINCIPAL */}
      <div className="max-w-7xl mx-auto">
        {/* ENCABEZADO */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-[#F5F5F5] mb-6">
            Escenarios donde la
            <br />
            <span className="text-[#D4AF37]">
              estructura comienza a fallar
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-[#E8E8E8] font-light max-w-3xl mx-auto mt-8">
            Identificamos los puntos de ruptura operativa y diseñamos
            intervenciones estratégicas para transformarlos.
          </p>
        </div>

        {/* SEPARADOR */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-20" />

        {/* ESCENARIOS */}
        <div className="space-y-12 mb-20">
          {escenarios.map((escenario, idx) => (
            <div
              key={idx}
              className="border-l-4 border-[#D4AF37] pl-8 py-6 hover:bg-[#1A1F3A] hover:pl-12 transition-all duration-300 rounded-r-lg"
            >
              {/* NÚMERO Y TÍTULO */}
              <div className="mb-4">
                <span className="text-[#D4AF37] font-bold text-2xl">
                  {escenario.numero}
                </span>

                <h3 className="text-2xl md:text-3xl font-bold text-[#F5F5F5] mt-2">
                  {escenario.titulo}
                </h3>
              </div>

              {/* PROBLEMA */}
              <div className="mb-6">
                <p className="text-lg text-[#E8E8E8] font-light leading-relaxed">
                  {escenario.problema}
                </p>
              </div>

              {/* SEPARADOR */}
              <div className="h-px bg-gradient-to-r from-[#D4AF37] via-[#404040] to-transparent my-6" />

              {/* SOLUCIÓN */}
              <div className="flex items-start gap-3">
                <span className="text-[#D4AF37] font-bold text-2xl mt-1">
                  👉
                </span>

                <p className="text-lg text-[#D4AF37] font-semibold leading-relaxed">
                  {escenario.solucion}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* SEPARADOR */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-20" />

        {/* CTA FINAL */}
        <div className="bg-[#1A1F3A] border-l-4 border-[#D4AF37] p-8 md:p-12 rounded-r-lg text-center max-w-4xl mx-auto">
          <p className="text-2xl md:text-3xl text-[#F5F5F5] font-light leading-relaxed">
            &quot;La mayoría de las empresas no colapsa por falta de
            oportunidades.
            <br />
            <span className="text-[#D4AF37] font-semibold">
              Colapsa porque su estructura deja de soportar el crecimiento.&quot;
            </span>
          </p>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button
            onClick={handleAbrirDiagnostico}
            className="inline-block px-12 py-4 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#0A0E27] transition-all duration-300"
          >
            ¿Reconoces tu empresa? Solicita diagnóstico
          </button>
        </div>
      </div>
    </section>
  );
}