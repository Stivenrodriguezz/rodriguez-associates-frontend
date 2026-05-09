'use client';

import { useState } from 'react';

interface DiagnosticoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DiagnosticoModal({ isOpen, onClose }: DiagnosticoModalProps) {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    area: '',
  });

  const [enviado, setEnviado] = useState(false);
  const [cargando, setCargando] = useState(false);

  const areas = [
    'Diagnóstico y análisis de procesos',
    'Rediseño operativo y eficiencia',
    'Automatización de procesos',
    'Desarrollo de sistemas a medida',
    'Control y visualización de datos',
    'Optimización de rentabilidad',
    'Escalamiento del negocio',
    'No estoy seguro (necesito diagnóstico)',
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);

    try {
      const response = await fetch('http://localhost:8080/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setEnviado(true);
        setTimeout(() => {
          setFormData({ nombre: '', email: '', telefono: '', area: '' });
          setEnviado(false);
          setCargando(false);
          onClose();
        }, 2000);
      } else {
        setCargando(false);
        alert('Error al enviar. Intenta de nuevo.');
      }
    } catch (error) {
      console.error('Error al enviar:', error);
      setCargando(false);
      alert('Error de conexión con el servidor.');
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* OVERLAY OSCURO */}
      <div
        className="fixed inset-0 bg-black/70 z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* MODAL */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#0A0E27] border-2 border-[#D4AF37] rounded-lg p-8 md:p-12 w-full max-w-2xl max-h-[90vh] overflow-y-auto z-50 shadow-2xl shadow-[#D4AF37]/30">
        {/* BOTÓN CERRAR */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#A0A0A0] hover:text-[#D4AF37] text-2xl transition-colors font-bold"
        >
          ✕
        </button>

        {!enviado ? (
          <>
            {/* ENCABEZADO */}
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[#F5F5F5] mb-4">
                Convirtamos la <span className="text-[#D4AF37]">ineficiencia</span> en control
              </h2>
              <p className="text-lg text-[#E8E8E8] font-light leading-relaxed">
                Descríbanos su situación actual.
                <br />
                <span className="text-[#D4AF37] font-semibold">
                  Nos encargamos de estructurar la solución.
                </span>
              </p>
            </div>

            {/* SEPARADOR */}
            <div className="h-px bg-gradient-to-r from-[#D4AF37] via-[#404040] to-transparent mb-8" />

            {/* FORMULARIO */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* NOMBRE */}
              <div>
                <label className="block text-[#F5F5F5] font-semibold mb-2 text-sm">
                  Nombre completo
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1A1F3A] border border-[#404040] text-[#F5F5F5] px-4 py-3 rounded focus:border-[#D4AF37] focus:outline-none transition-colors placeholder-[#A0A0A0]"
                  placeholder="Tu nombre"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-[#F5F5F5] font-semibold mb-2 text-sm">
                  Correo corporativo
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1A1F3A] border border-[#404040] text-[#F5F5F5] px-4 py-3 rounded focus:border-[#D4AF37] focus:outline-none transition-colors placeholder-[#A0A0A0]"
                  placeholder="tu@empresa.com"
                />
              </div>

              {/* TELÉFONO */}
              <div>
                <label className="block text-[#F5F5F5] font-semibold mb-2 text-sm">
                  Número de contacto
                </label>
                <input
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1A1F3A] border border-[#404040] text-[#F5F5F5] px-4 py-3 rounded focus:border-[#D4AF37] focus:outline-none transition-colors placeholder-[#A0A0A0]"
                  placeholder="+57 300 000 0000"
                />
              </div>

              {/* SELECT - ÁREA */}
              <div>
                <label className="block text-[#F5F5F5] font-semibold mb-2 text-sm">
                  ¿Qué área desea optimizar?
                </label>
                <select
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#1A1F3A] border border-[#404040] text-[#F5F5F5] px-4 py-3 rounded focus:border-[#D4AF37] focus:outline-none transition-colors cursor-pointer"
                >
                  <option value="">Selecciona una opción</option>
                  {areas.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              {/* SEPARADOR */}
              <div className="h-px bg-gradient-to-r from-[#D4AF37] via-[#404040] to-transparent" />

              {/* BOTONES */}
              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={cargando}
                  className="flex-1 bg-[#D4AF37] text-[#0A0E27] font-semibold py-3 rounded hover:bg-[#9D7B1F] transition-colors uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {cargando ? 'Enviando...' : 'Solicitar diagnóstico'}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold py-3 rounded hover:bg-[#D4AF37]/10 transition-colors uppercase tracking-widest"
                >
                  Cancelar
                </button>
              </div>

              {/* AVISO PRIVACIDAD */}
              <p className="text-xs text-[#A0A0A0] text-center">
                Tus datos serán procesados según nuestra{' '}
                <a href="/privacy" className="text-[#D4AF37] hover:underline">
                  política de privacidad
                </a>
              </p>
            </form>
          </>
        ) : (
          /* MENSAJE DE ÉXITO */
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mb-6">
              <span className="text-3xl text-[#0A0E27] font-bold">✓</span>
            </div>
            <h3 className="text-2xl font-bold text-[#F5F5F5] mb-2">¡Perfecto!</h3>
            <p className="text-[#E8E8E8] mb-4">
              Hemos recibido tu solicitud. <br />
              Nuestro equipo se contactará en breve.
            </p>
            <p className="text-sm text-[#A0A0A0]">Cerrando en unos segundos...</p>
          </div>
        )}
      </div>
    </>
  );
}