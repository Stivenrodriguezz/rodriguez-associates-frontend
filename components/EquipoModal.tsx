'use client';

import Image from 'next/image';

interface Miembro {
  id: number;
  nombre: string;
  cargo: string;
  imagen: string;
  descripcion: string;
  especialidades: string[];
  frase: string;
}

interface EquipoModalProps {
  isOpen: boolean;
  onClose: () => void;
  miembro: Miembro | null;
}

export default function EquipoModal({
  isOpen,
  onClose,
  miembro,
}: EquipoModalProps) {
  if (!isOpen || !miembro) return null;

  return (
    <>
      {/* OVERLAY */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* MODAL */}
      <div className="fixed inset-0 flex items-center justify-center z-50 px-6">
        <div className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#0A0E27] border border-[#D4AF37]/40 rounded-3xl p-8 md:p-12 shadow-2xl">

          {/* BOTÓN CERRAR */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-[#A0A0A0] hover:text-[#D4AF37] text-3xl transition-colors"
          >
            ✕
          </button>

          {/* HEADER */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10">

            {/* FOTO */}
            <div className="flex-shrink-0">
              <div className="w-52 h-52 rounded-full overflow-hidden border-4 border-[#D4AF37] shadow-[0_0_40px_rgba(212,175,55,0.15)]">
                <Image
                  src={miembro.imagen}
                  alt={miembro.nombre}
                  width={400}
                  height={400}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            {/* INFO */}
            <div className="flex-1">

              <p className="uppercase tracking-[0.3em] text-[#D4AF37] text-sm mb-3">
                Leadership
              </p>

              <h2 className="text-4xl md:text-5xl font-bold text-[#F5F5F5] leading-tight">
                {miembro.nombre}
              </h2>

              <p className="text-xl text-[#D4AF37] mt-3 font-light">
                {miembro.cargo}
              </p>

              <div className="w-full h-px bg-gradient-to-r from-[#D4AF37] via-[#404040] to-transparent my-8" />

              <p className="text-[#E8E8E8] text-lg leading-relaxed font-light whitespace-pre-line">
                {miembro.descripcion}
              </p>
            </div>
          </div>

          {/* ESPECIALIDADES */}
          <div className="mt-14">

            <h3 className="text-2xl font-semibold text-[#F5F5F5] mb-6">
              Áreas Estratégicas
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              {miembro.especialidades.map((item, idx) => (
                <div
                  key={idx}
                  className="border border-[#D4AF37]/20 bg-[#11162F] rounded-xl p-5 hover:border-[#D4AF37]/50 transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-[#D4AF37] text-xl">◆</span>

                    <p className="text-[#E8E8E8] leading-relaxed font-light">
                      {item}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FRASE */}
          <div className="mt-14 border-l-4 border-[#D4AF37] bg-[#11162F] p-8 rounded-r-2xl">
            <p className="text-2xl text-[#F5F5F5] leading-relaxed font-light italic">
              “{miembro.frase}”
            </p>
          </div>
        </div>
      </div>
    </>
  );
}