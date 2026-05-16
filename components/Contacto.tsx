'use client';

import { useState } from 'react';

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    correo: '',
    telefono: '',
    servicio: '',
    mensaje: '',
  });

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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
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
      // CORRECCIÓN CRÍTICA: Apuntar al endpoint raíz donde está toda la lógica activa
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
        alert('Solicitud enviada correctamente.');
        setFormData({ nombre: '', empresa: '', correo: '', telefono: '', servicio: '', mensaje: '' });
      } else {
        alert('Error al registrar la información en el servidor local.');
      }
    } catch {
      alert('Error de conexión con el servidor local.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <section
      id="contacto"
      className="w-full min-h-screen bg-[#0A0E27] py-28 px-6 md:px-12 lg:px-20 border-t border-[#D4AF37]/20"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-24">
          <p className="uppercase tracking-[0.4em] text-[#D4AF37] text-sm mb-6">
            Strategic Intervention
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-[#F5F5F5] leading-tight">
            Las empresas no colapsan
            <br />
            <span className="text-[#D4AF37]">
              por falta de oportunidades.
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-[#B8B8B8] max-w-4xl mx-auto mt-10 leading-relaxed font-light">
            Colapsan porque su estructura deja de soportar el crecimiento.
            Rodríguez & Associates diseña arquitecturas operativas,
            financieras y tecnológicas preparadas para escalar bajo presión.
          </p>
        </div>

        {/* CONTENIDO */}
        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* LADO IZQUIERDO */}
          <div>
            <div className="mb-12">
              <h3 className="text-3xl font-bold text-[#F5F5F5] mb-6">
                Solicita un diagnóstico estratégico
              </h3>

              <p className="text-[#B8B8B8] text-lg leading-relaxed font-light">
                Cuéntanos qué está limitando actualmente la eficiencia,
                control o escalabilidad de tu operación. Diseñaremos una
                intervención enfocada en eliminar fricción operativa y
                fortalecer la estructura de tu negocio.
              </p>
            </div>

            {/* BLOQUES */}
            <div className="space-y-6">
              <div className="border border-[#D4AF37]/20 bg-[#11162F] rounded-2xl p-6">
                <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-3">
                  Correo Estratégico
                </p>
                <p className="text-[#F5F5F5] text-xl">
                  strategy@rodriguez-associates.com
                </p>
              </div>

              <div className="border border-[#D4AF37]/20 bg-[#11162F] rounded-2xl p-6">
                <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-3">
                  Ubicación
                </p>
                <p className="text-[#F5F5F5] text-xl">
                  Bogotá, Colombia
                </p>
              </div>

              <div className="border border-[#D4AF37]/20 bg-[#11162F] rounded-2xl p-6">
                <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-3">
                  Filosofía Operativa
                </p>
                <p className="text-[#F5F5F5] text-lg leading-relaxed font-light italic">
                  “La ineficiencia es un pecado financiero y nosotros
                  tenemos el código para erradicarla.”
                </p>
              </div>
            </div>
          </div>

          {/* FORMULARIO */}
          <div className="bg-[#11162F] border border-[#D4AF37]/20 rounded-3xl p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* NOMBRE */}
              <div>
                <label className="block text-[#D4AF37] text-sm uppercase tracking-[0.2em] mb-3">
                  Nombre completo
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0A0E27] border border-[#D4AF37]/20 focus:border-[#D4AF37] rounded-xl px-5 py-4 text-[#F5F5F5] outline-none transition-all"
                  placeholder="Ingresa tu nombre"
                />
              </div>

              {/* EMPRESA */}
              <div>
                <label className="block text-[#D4AF37] text-sm uppercase tracking-[0.2em] mb-3">
                  Empresa
                </label>
                <input
                  type="text"
                  name="empresa"
                  value={formData.empresa}
                  onChange={handleChange}
                  className="w-full bg-[#0A0E27] border border-[#D4AF37]/20 focus:border-[#D4AF37] rounded-xl px-5 py-4 text-[#F5F5F5] outline-none transition-all"
                  placeholder="Nombre de la empresa"
                />
              </div>

              {/* CORREO */}
              <div>
                <label className="block text-[#D4AF37] text-sm uppercase tracking-[0.2em] mb-3">
                  Correo corporativo
                </label>
                <input
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0A0E27] border border-[#D4AF37]/20 focus:border-[#D4AF37] rounded-xl px-5 py-4 text-[#F5F5F5] outline-none transition-all"
                  placeholder="correo@empresa.com"
                />
              </div>

              {/* TELÉFONO */}
              <div>
                <label className="block text-[#D4AF37] text-sm uppercase tracking-[0.2em] mb-3">
                  Teléfono
                </label>
                <input
                  type="text"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="w-full bg-[#0A0E27] border border-[#D4AF37]/20 focus:border-[#D4AF37] rounded-xl px-5 py-4 text-[#F5F5F5] outline-none transition-all"
                  placeholder="+57 300 000 0000"
                />
              </div>

              {/* SERVICIO */}
              <div>
                <label className="block text-[#D4AF37] text-sm uppercase tracking-[0.2em] mb-3">
                  Tipo de intervención
                </label>
                <select
                  name="servicio"
                  value={formData.servicio}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0A0E27] border border-[#D4AF37]/20 focus:border-[#D4AF37] rounded-xl px-5 py-4 text-[#F5F5F5] outline-none transition-all"
                >
                  <option value="">Selecciona una opción</option>
                  {servicios.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                  <option value="Aún no sé, necesito ayuda">Aún no sé, necesito ayuda</option>
                </select>
              </div>

              {/* MENSAJE */}
              <div>
                <label className="block text-[#D4AF37] text-sm uppercase tracking-[0.2em] mb-3">
                  Escenario actual
                </label>
                <textarea
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  rows={6}
                  className="w-full bg-[#0A0E27] border border-[#D4AF37]/20 focus:border-[#D4AF37] rounded-xl px-5 py-4 text-[#F5F5F5] outline-none transition-all resize-none"
                  placeholder="Describe qué está limitando actualmente el crecimiento, control o eficiencia de tu operación."
                />
              </div>

              {/* POLÍTICA DE PRIVACIDAD */}
              <div className="flex items-start gap-4 pt-2">
                <input
                  type="checkbox"
                  id="privacy"
                  required
                  className="mt-1 w-4 h-4 cursor-pointer rounded border border-[#D4AF37]/40 bg-transparent accent-[#D4AF37]"
                />
                <label htmlFor="privacy" className="text-sm leading-relaxed text-[#A0A0A0] font-light">
                  Acepto la <span className="text-[#D4AF37]">Política de Privacidad</span>. Nuestra empresa se compromete a proteger y respetar tu privacidad; utilizaremos tus datos únicamente con fines comerciales, estratégicos y de marketing. Puedes cambiar tus preferences en cualquier momento.
                </label>
              </div>

              {/* BOTÓN */}
              <button
                type="submit"
                disabled={cargando}
                className="w-full bg-[#D4AF37] hover:bg-[#C19B2E] text-[#0A0E27] font-bold uppercase tracking-[0.2em] py-5 rounded-xl transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.25)] disabled:opacity-50"
              >
                {cargando ? 'Procesando...' : 'Solicitar Diagnóstico Estratégico'}
              </button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}