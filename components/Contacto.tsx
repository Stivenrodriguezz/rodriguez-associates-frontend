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

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Ahora enviamos a nuestra propia ruta interna
      const response = await fetch('/api/save-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("✅ Datos registrados localmente.");
        setFormData({ nombre: '', empresa: '', correo: '', telefono: '', servicio: '', mensaje: '' });
      } else {
        alert("❌ Error al guardar en el servidor local.");
      }
    } catch (err) {
      console.error("Error local:", err);
      alert("❌ El servidor local no está respondiendo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full min-h-screen bg-[#0A0E27] py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-white text-3xl font-bold mb-8 text-center">Contacto Rodríguez & Associates</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="nombre"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={(e) => setFormData({...formData, nombre: e.target.value})}
            className="w-full p-3 rounded bg-white/10 text-white outline-none border border-transparent focus:border-yellow-500"
            required
          />
          <input
            name="empresa"
            placeholder="Empresa"
            value={formData.empresa}
            onChange={(e) => setFormData({...formData, empresa: e.target.value})}
            className="w-full p-3 rounded bg-white/10 text-white outline-none"
          />
          <input
            name="correo"
            type="email"
            placeholder="Correo"
            value={formData.correo}
            onChange={(e) => setFormData({...formData, correo: e.target.value})}
            className="w-full p-3 rounded bg-white/10 text-white outline-none"
            required
          />
          <input
            name="telefono"
            placeholder="Teléfono"
            value={formData.telefono}
            onChange={(e) => setFormData({...formData, telefono: e.target.value})}
            className="w-full p-3 rounded bg-white/10 text-white outline-none"
          />
          <select
            name="servicio"
            value={formData.servicio}
            onChange={(e) => setFormData({...formData, servicio: e.target.value})}
            className="w-full p-3 rounded bg-white/10 text-white outline-none"
            required
          >
            <option value="">Selecciona servicio</option>
            <option value="Transformación Digital">Transformación Digital</option>
            <option value="Arquitectura Operativa">Arquitectura Operativa</option>
            <option value="Automatización Empresarial">Automatización Empresarial</option>
          </select>
          <textarea
            name="mensaje"
            placeholder="Mensaje"
            value={formData.mensaje}
            onChange={(e) => setFormData({...formData, mensaje: e.target.value})}
            className="w-full p-3 rounded bg-white/10 text-white outline-none"
            rows={4}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-yellow-500 text-black font-bold py-3 rounded hover:bg-yellow-400 transition-all"
          >
            {isSubmitting ? "Registrando..." : "Enviar Solicitud"}
          </button>
        </form>
      </div>
    </section>
  );
}