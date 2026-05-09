'use client';

interface Servicio {
  id: number;
  titulo: string;
  descripcion: string;
  beneficios: string[];
  incluye: string[];
  ejemplos: string[];
  resultado: string;
}

interface ServicioModalProps {
  isOpen: boolean;
  onClose: () => void;
  servicio: Servicio | null;
}

export default function ServicioModal({
  isOpen,
  onClose,
  servicio,
}: ServicioModalProps) {
  if (!isOpen || !servicio) return null;

  return (
    <>
      {/* OVERLAY OSCURO */}
      <div
        className="fixed inset-0 bg-black/70 z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* MODAL */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#0A0E27] border-2 border-[#D4AF37] rounded-lg p-8 md:p-12 w-full max-w-4xl max-h-[90vh] overflow-y-auto z-50 shadow-2xl shadow-[#D4AF37]/30">
        
        {/* BOTÓN CERRAR */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#A0A0A0] hover:text-[#D4AF37] text-2xl transition-colors font-bold"
        >
          ✕
        </button>

        {/* TÍTULO */}
        <h2 className="text-4xl md:text-5xl font-bold text-[#F5F5F5] mb-2">
          {servicio.titulo}
        </h2>

        {/* SEPARADOR */}
        <div className="h-px bg-gradient-to-r from-[#D4AF37] via-[#404040] to-transparent mb-8" />

        {/* DESCRIPCIÓN */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-[#D4AF37] mb-3">
            Descripción
          </h3>

          <p className="text-lg text-[#E8E8E8] font-light leading-relaxed">
            {servicio.descripcion}
          </p>
        </div>

        {/* BENEFICIOS */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-[#D4AF37] mb-3">
            Beneficios
          </h3>

          <ul className="space-y-2">
            {servicio.beneficios.map((beneficio, idx) => (
              <li
                key={idx}
                className="text-[#E8E8E8] font-light flex items-start gap-3"
              >
                <span className="text-[#D4AF37] font-bold mt-1">•</span>
                <span>{beneficio}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* INCLUYE */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-[#D4AF37] mb-3">
            Incluye
          </h3>

          <ul className="space-y-2">
            {servicio.incluye.map((item, idx) => (
              <li
                key={idx}
                className="text-[#E8E8E8] font-light flex items-start gap-3"
              >
                <span className="text-[#D4AF37] font-bold mt-1">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* EJEMPLOS */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-[#D4AF37] mb-3">
            Ejemplos
          </h3>

          <ul className="space-y-2">
            {servicio.ejemplos.map((ejemplo, idx) => (
              <li
                key={idx}
                className="text-[#E8E8E8] font-light flex items-start gap-3"
              >
                <span className="text-[#D4AF37] font-bold mt-1">→</span>
                <span>{ejemplo}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* RESULTADO */}
        <div className="bg-[#1A1F3A] border-l-4 border-[#D4AF37] p-6 mb-8 rounded-r-lg">
          <h3 className="text-xl font-semibold text-[#D4AF37] mb-2">
            Resultado
          </h3>

          <p className="text-[#E8E8E8] font-light leading-relaxed">
            {servicio.resultado}
          </p>
        </div>

        {/* SEPARADOR */}
        <div className="h-px bg-gradient-to-r from-[#D4AF37] via-[#404040] to-transparent mb-8" />

        {/* BOTONES */}
        <div className="flex flex-col md:flex-row gap-4">
          <button
            onClick={onClose}
            className="flex-1 bg-[#D4AF37] text-[#0A0E27] font-semibold py-3 rounded hover:bg-[#9D7B1F] transition-colors uppercase tracking-widest"
          >
            Volver
          </button>

          <button
            onClick={onClose}
            className="flex-1 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold py-3 rounded hover:bg-[#D4AF37]/10 transition-colors uppercase tracking-widest"
          >
            Solicitar más información
          </button>
        </div>
      </div>
    </>
  );
}