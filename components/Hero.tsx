'use client';

export default function Hero() {
  return (
    <section
      id="hero"
      className="w-full h-screen bg-[#0A0E27] flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.05) 0%, transparent 50%)`,
      }}
    >
      {/* Fondo */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* CONTENIDO */}
      <div className="relative z-10 text-center flex flex-col items-center justify-center gap-6 px-6">
        
        <h1 className="text-4xl md:text-6xl font-bold text-[#F5F5F5] tracking-tight leading-tight max-w-4xl">
          RODRÍGUEZ & <br />
          <span className="text-[#D4AF37]">ASSOCIATES</span>
        </h1>

        <p className="text-xl md:text-2xl text-[#E8E8E8] font-light italic mt-4">
          Business Engineering Firm
        </p>

        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mt-8" />
      </div>

      {/* FIRMA EJECUTIVA */}
      <div className="absolute bottom-6 right-6 text-right leading-tight">
        <p className="text-[10px] md:text-xs text-[#A0A0A0] tracking-widest uppercase">
          Founder & Managing Partner
        </p>
        <p className="text-sm md:text-base text-[#D4AF37] font-medium mt-1">
          STIVEN RODRIGUEZ
        </p>
      </div>

      {/* SCROLL */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-[#D4AF37]"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
}