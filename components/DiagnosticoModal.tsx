'use client';

import { useState } from 'react';

interface DiagnosticoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DiagnosticoModal({ isOpen, onClose }: DiagnosticoModalProps) {
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    correo: '',
    telefono: '',
    servicio: '',
    mensaje: '',
  });

  const [enviado, setEnviado] = useState(false);
  const [cargando, setCargando] = useState(false);

  const servicios = [
    'Arquitectura de Ecosistemas Automatizados',
    'Auditoría de Ingeniería y Eficiencia Operativa',
    'Business Intelligence & Dashboards de Control',
    'Centralización y Gobernanza de Datos',
    'Desarrollo de Terminales Digitales de Alto Impacto',
    'Infraestructura Digital Unificada',
    'Ingeniería de Escalamiento Empresarial',
    'Ingeniería de Infoproductos y Modelos de Suscripción',
    'Performance Marketing & Arquitectura de Growth',
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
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
      const response = await fetch('/api/save-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: formData.nombre,
          empresa: formData.empresa,
          correo: formData.correo,
          telefono: formData.telefono,
          servicio: formData.servicio,
          mensaje: formData.mensaje,
        }),
      });

      if (response.ok) {
        setEnviado(true);
        setTimeout(() => {
          setFormData({ nombre: '', empresa: '', correo: '', telefono: '', servicio: '', mensaje: '' });
          setEnviado(false);
          setCargando(false);
          onClose();
        }, 2500);
      } else {
        alert('Error en la respuesta del servidor local.');
        setCargando(false);
      }
    } catch {
      alert('Error de conexión con el servidor local.');
      setCargando(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/80 z-40 backdrop-blur-sm" onClick={onClose} />

      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#0A0E27] border-2 border-[#D4AF37]/50 rounded-2xl p-8 md:p-10 w-full max-w-2xl max-h-[95vh] overflow-y-auto z-50 shadow-2xl">
        
        <button onClick={onClose} className="absolute top-6 right-6 text-[#A0A0A0] hover:text-[#D4AF37] text-xl">✕</button>

        {!enviado ? (
          <>
            <div className="mb-8">
              <p className="uppercase tracking-[0.3em] text-[#D4AF37] text-xs mb-2">Intervención de Élite</p>
              <h2 className="text-3xl font-bold text-[#F5F5F5] mb-2">Solicitar Diagnóstico</h2>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[#D4AF37] text-[10px] uppercase tracking-widest mb-2">Nombre completo</label>
                <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} required className="w-full bg-[#11162F] border border-[#D4AF37]/20 text-[#F5F5F5] px-4 py-3 rounded-xl focus:border-[#D4AF37] outline-none transition-all" placeholder="Nombre" />
              </div>

              <div>
                <label className="block text-[#D4AF37] text-[10px] uppercase tracking-widest mb-2">Empresa</label>
                <input type="text" name="empresa" value={formData.empresa} onChange={handleChange} required className="w-full bg-[#11162F] border border-[#D4AF37]/20 text-[#F5F5F5] px-4 py-3 rounded-xl focus:border-[#D4AF37] outline-none transition-all" placeholder="Compañía" />
              </div>

              <div>
                <label className="block text-[#D4AF37] text-[10px] uppercase tracking-widest mb-2">Correo corporativo</label>
                <input type="email" name="correo" value={formData.correo} onChange={handleChange} required className="w-full bg-[#11162F] border border-[#D4AF37]/20 text-[#F5F5F5] px-4 py-3 rounded-xl focus:border-[#D4AF37] outline-none transition-all" placeholder="tu@empresa.com" />
              </div>

              <div>
                <label className="block text-[#D4AF37] text-[10px] uppercase tracking-widest mb-2">Teléfono</label>
                <input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} required className="w-full bg-[#11162F] border border-[#D4AF37]/20 text-[#F5F5F5] px-4 py-3 rounded-xl focus:border-[#D4AF37] outline-none transition-all" placeholder="+57..." />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[#D4AF37] text-[10px] uppercase tracking-widest mb-2">Tipo de intervención</label>
                <select name="servicio" value={formData.servicio} onChange={handleChange} required className="w-full bg-[#11162F] border border-[#D4AF37]/20 text-[#F5F5F5] px-4 py-3 rounded-xl focus:border-[#D4AF37] outline-none cursor-pointer">
                  <option value="">Selecciona una opción</option>
                  {servicios.map((s) => <option key={s} value={s}>{s}</option>)}
                  <option value="Aún no sé, necesito ayuda">Aún no sé, necesito ayuda</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-[#D4AF37] text-[10px] uppercase tracking-widest mb-2">Escenario actual</label>
                <textarea name="mensaje" value={formData.mensaje} onChange={handleChange} rows={3} required className="w-full bg-[#11162F] border border-[#D4AF37]/20 text-[#F5F5F5] px-4 py-3 rounded-xl focus:border-[#D4AF37] outline-none transition-all resize-none" placeholder="Breve descripción de la necesidad operativa..." />
              </div>

              <div className="md:col-span-2 flex items-start gap-3">
                <input type="checkbox" id="privacy-modal" required className="mt-1 accent-[#D4AF37]" />
                <label htmlFor="privacy-modal" className="text-[11px] text-[#A0A0A0] leading-tight">
                  Acepto la <span className="text-[#D4AF37]">Política de Privacidad</span>. Nuestra empresa se compromete a proteger y respetar tu privacidad; utilizaremos tus datos únicamente con fines comerciales, estratégicos y de marketing.
                </label>
              </div>

              <button type="submit" disabled={cargando} className="md:col-span-2 bg-[#D4AF37] text-[#0A0E27] font-bold py-4 rounded-xl hover:bg-[#C19B2E] transition-all uppercase tracking-[0.2em] text-xs shadow-lg shadow-[#D4AF37]/10 disabled:opacity-50">
                {cargando ? 'Enviando...' : 'Solicitar Diagnóstico Estratégico'}
              </button>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 bg-[#D4AF37]/10 border border-[#D4AF37] rounded-full flex items-center justify-center mb-6">
              <span className="text-2xl text-[#D4AF37]">✓</span>
            </div>
            <h3 className="text-2xl font-bold text-[#F5F5F5] mb-2">Solicitud Recibida</h3>
            <p className="text-[#B8B8B8] text-sm">La información ha sido integrada a nuestro sistema local.</p>
          </div>
        )}
      </div>
    </>
  );
}