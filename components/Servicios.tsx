'use client';

import { useState } from 'react';
import ServicioModal from './ServicioModal';

interface Servicio {
  id: number;
  titulo: string;
  descripcion: string;
  beneficios: string[];
  incluye: string[];
  ejemplos: string[];
  resultado: string;
}

export default function Servicios() {
  const [selectedServicio, setSelectedServicio] = useState<Servicio | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const servicios: Servicio[] = [
    {
      id: 1,
      titulo: 'Auditoría de Ingeniería y Eficiencia Operativa',
      descripcion: 'Realizamos un levantamiento técnico de la infraestructura actual para identificar "fugas de capital" y procesos redundantes que limitan la rentabilidad. Combinamos el análisis administrativo con la precisión de la ingeniería operativa para transformar procesos obsoletos en flujos de alto rendimiento.',
      beneficios: [
        'Reducción inmediata de costos operativos y eliminación de tiempos improductivos.',
        'Claridad total sobre el rendimiento real de cada área mediante métricas de ingeniería.',
        'Mejora drástica en la toma de decisiones estratégicas basadas en la capacidad de ejecución real.'
      ],
      incluye: [
        'Mapeo detallado de procesos operativos y administrativos actuales (As-Is).',
        'Identificación técnica de cuellos de botella y dependencias críticas.',
        'Análisis de arquitectura organizacional y detección de procesos redundantes.',
        'Informe de viabilidad técnica para la transición a sistemas automatizados.'
      ],
      ejemplos: [
        'Rediseño de flujos administrativos manuales con baja trazabilidad de información.',
        'Optimización de procesos de atención y entrega en empresas de servicios complejos.',
        'Auditoría de tiempos en cadenas de suministro para detectar retrasos críticos.'
      ],
      resultado: 'Una operación transparente, organizada y con cimientos sólidos lista para el escalamiento tecnológico.'
    },
    {
      id: 2,
      titulo: 'Arquitectura de Ecosistemas Automatizados',
      descripcion: 'Diseñamos e implementamos la "tubería" lógica de su compañía. Conectamos herramientas de comunicación, gestión y almacenamiento mediante APIs y Webhooks para que la información fluya sin intervención humana, eliminando el error operativo y garantizando la sincronización total.',
      beneficios: [
        'Operatividad 24/7 sin supervisión y reducción del 90% en tareas repetitivas de "copy-paste".',
        'Sincronización de datos en tiempo real entre ventas, finanzas y operaciones.',
        'Escalabilidad inmediata: su sistema soporta más carga sin necesidad de más personal.'
      ],
      incluye: [
        'Apps de Comunicación: WhatsApp Business API, Slack, Microsoft Teams.',
        'Apps de Gestión: Notion, Trello, Asana, Google Workspace.',
        'Tuberías: Conexión vía Zapier, Make o scripts personalizados en la nube.',
        'Mantenimiento Mensual: Monitoreo de salud de las APIs y ajuste de flujos ante actualizaciones de terceros.'
      ],
      ejemplos: [
        'Registro automático de leads de WhatsApp directamente al CRM.',
        'Creación automática de carpetas en Drive y notificaciones en Slack tras un cierre de venta.',
        'Sincronización de inventarios entre múltiples plataformas de venta.'
      ],
      resultado: 'Una maquinaria digital autónoma que libera el talento humano para tareas de alto valor estratégico.'
    },
    {
      id: 3,
      titulo: 'Desarrollo de Terminales Digitales de Alto Impacto',
      descripcion: 'Codificamos interfaces personalizadas y robustas que actúan como el centro de control de su negocio. No entregamos páginas web estáticas; diseñamos software de interfaz optimizado para la captación de datos, la conversión masiva y la seguridad de grado empresarial.',
      beneficios: [
        'Posicionamiento de marca de élite y autoridad técnica inmediata frente al cliente.',
        'Control total sobre la experiencia del usuario y la integridad de los datos captados.',
        'Seguridad y velocidad de carga (Lighthouse 95+) superiores a cualquier constructor genérico.'
      ],
      incluye: [
        'Pagos e E-commerce: Integración de botones de pago y carritos con Stripe, PayPal, Mercado Pago y PayU.',
        'Conversión: Widgets de contacto directo y formularios inteligentes vinculados a bases de datos.',
        'Mantenimiento Técnico: Gestión de hosting de alta velocidad, parches de seguridad y backups diarios automatizados.'
      ],
      ejemplos: [
        'Portales privados para clientes con acceso a reportes, facturas y seguimiento de proyectos.',
        'E-commerce de alta gama con flujos de pago internacionales y cálculo de impuestos automático.',
        'Landing pages de alta fidelidad con widgets de chat y CRM integrados nativamente.'
      ],
      resultado: 'Un activo digital de alta gama que es la cara visible de una infraestructura técnica impecable.'
    },
    {
      id: 4,
      titulo: 'Business Intelligence & Dashboards de Control',
      descripcion: 'Implementamos sistemas de monitoreo en tiempo real que transforman datos brutos dispersos en tableros de visualización de alta dirección. Centralizamos la información de sus ingresos, ventas y operaciones para permitir decisiones basadas en evidencia técnica.',
      beneficios: [
        'Visión 360° de la rentabilidad y salud financiera en un solo panel de control.',
        'Identificación visual inmediata de metas cumplidas y detección temprana de riesgos.',
        'Eliminación de la "intuición" en la administración de recursos empresariales.'
      ],
      incluye: [
        'Modelado y limpieza de datos provenientes de Pasarelas de Pago, CRM y Web.',
        'Diseño de Dashboards interactivos en Power BI con estética minimalista y profesional.',
        'Configuración de KPIs (Indicadores Clave de Desempeño) personalizados por área.',
        'Soporte Mensual: Recalibración de métricas y actualización de fuentes de datos.'
      ],
      ejemplos: [
        'Monitor de ROI (Retorno de Inversión) de campañas de marketing comparado con gasto operativo.',
        'Visualización de flujos de caja y proyecciones de crecimiento mensual.',
        'Seguimiento de productividad por empleado y cumplimiento de SLAs internos.'
      ],
      resultado: 'Control total y quirúrgico sobre los números y el rendimiento real de su organización.'
    },
    {
      id: 5,
      titulo: 'Infraestructura Digital Unificada',
      descripcion: 'Desplegamos el entorno digital blindado de su empresa. Configuramos la columna vertebral tecnológica (servidores, seguridad, gestión de identidades) para asegurar que la operación sea invulnerable y nunca se detenga.',
      beneficios: [
        'Escalabilidad garantizada para el crecimiento masivo del negocio.',
        'Protección total de la propiedad intelectual y de la información sensible de sus clientes.',
        'Estabilidad operativa con una tasa de disponibilidad del sistema del 99.9%.'
      ],
      incluye: [
        'Configuración de servidores seguros (Cloud Infrastructure) y gestión de dominios.',
        'Implementación de protocolos de ciberseguridad y doble factor de autenticación (2FA).',
        'Gestión de Gobernanza: Control centralizado de accesos y perfiles de usuario.',
        'Soporte Técnico Elite: Garantía de respuesta ante cualquier incidencia de infraestructura.'
      ],
      ejemplos: [
        'Centralización de correos y herramientas corporativas bajo un mismo estándar de seguridad.',
        'Migración de archivos locales a nubes estructuradas con permisos segmentados.',
        'Auditoría de vulnerabilidades técnicas en el ecosistema digital de la empresa.'
      ],
      resultado: 'Cimientos tecnológicos inquebrantables preparados para soportar operaciones de nivel global.'
    },
    {
      id: 6,
      titulo: 'Ingeniería de Escalamiento Empresarial',
      descripcion: 'Diseñamos la arquitectura necesaria para que el negocio soporte el aumento exponencial de carga sin colapsar. Preparamos el software y la estructura operativa para que el crecimiento sea ordenado, rentable y sostenible.',
      beneficios: [
        'Capacidad de expansión sin pérdida de calidad en el servicio o aumento desmedido de costos.',
        'Maximización de márgenes mediante la optimización de recursos tecnológicos.',
        'Preparación para procesos de franquicia, inversión o expansión internacional.'
      ],
      incluye: [
        'Diseño de organigramas operativos automatizados y escalables.',
        'Plan de expansión técnica (Capacidad de servidores, APIs y procesamiento de datos).',
        'Automatización de procesos de Onboarding de clientes y nuevos colaboradores.',
        'Estandarización de procedimientos digitales para replicación masiva.'
      ],
      ejemplos: [
        'Preparación de la infraestructura para pasar de 10 a 500 pedidos diarios sin errores operativos.',
        'Creación de sistemas de gestión documental para apertura de nuevas sucursales.',
        'Implementación de flujos de trabajo autónomos para equipos remotos.'
      ],
      resultado: 'Un modelo de negocio elástico, altamente eficiente y listo para dominar el mercado.'
    },
    {
      id: 7,
      titulo: 'Centralización y Gobernanza de Datos',
      descripcion: 'Unificamos herramientas, procesos y activos informativos en una "Única Fuente de Verdad". Eliminamos el caos de archivos dispersos para garantizar que la información fluya de manera segura y esté siempre accesible para la toma de decisiones.',
      beneficios: [
        'Reducción drástica del tiempo perdido en búsqueda de información o duplicidad de tareas.',
        'Mejora en la colaboración interdepartamental mediante un repositorio centralizado.',
        'Cumplimiento estricto de normativas de protección de datos y orden administrativo absoluto.'
      ],
      incluye: [
        'Arquitectura de almacenamiento centralizado (Data Lake Corporativo).',
        'Integración de datos provenientes de Formularios Web, Carritos de Compra y WhatsApp.',
        'Manual de gobernanza para la gestión, privacidad y respaldo de la información.',
        'Mantenimiento: Auditoría de integridad de datos y limpieza de históricos.'
      ],
      ejemplos: [
        'Consolidación de múltiples bases de datos dispersas en un solo motor estructurado.',
        'Creación de una biblioteca técnica centralizada para la consulta inmediata de documentos legales.',
        'Implementación de sistemas de búsqueda interna avanzada para archivos corporativos.'
      ],
      resultado: 'Una organización inteligente donde la información es el activo más ordenado, seguro y valioso.'
    },
    {
      id: 8,
      titulo: 'Ingeniería de Infoproductos y Modelos de Suscripción',
      descripcion: 'Diseñamos e implementamos la infraestructura tecnológica necesaria para monetizar el conocimiento a escala global. Creamos plataformas educativas y sistemas de membresía automatizados que transforman el contenido de valor en activos digitales de alta rentabilidad recurrente.',
      beneficios: [
        'Creación de fuentes de ingresos pasivos y recurrentes con márgenes de ganancia superiores al 80%.',
        'Automatización total desde la compra del usuario hasta la entrega del contenido digital.',
        'Control absoluto sobre los datos de los estudiantes y el comportamiento de consumo dentro de la plataforma.'
      ],
      incluye: [
        'Desarrollo y configuración de plataformas LMS (Learning Management Systems) personalizadas.',
        'Integración de sistemas de pasarelas de pago para cobros recurrentes (Suscripciones mensuales/anuales).',
        'Automatización del flujo de entrega: generación automática de accesos, certificados y facturas.',
        'Implementación de protocolos de seguridad para proteger el contenido contra la piratería digital.'
      ],
      ejemplos: [
        'Creación de academias digitales privadas para firmas de consultoría o profesionales independientes.',
        'Configuración de sistemas de membresía (SaaS o contenido exclusivo) con cobro automático recurrente.',
        'Infraestructura para la venta automatizada de eBooks, plantillas avanzadas y herramientas de software.'
      ],
      resultado: 'Un ecosistema educativo autónomo y blindado, diseñado para generar ingresos recurrentes sin aumentar la carga operativa del cliente.'
    },
    {
      id: 9,
      titulo: 'Performance Marketing & Arquitectura de Growth',
      descripcion: 'Desarrollamos la arquitectura técnica de campañas digitales orientadas estrictamente al Retorno de Inversión (ROI). No gestionamos redes sociales de manera estética; programamos y optimizamos embudos de conversión masivos utilizando analítica avanzada y algoritmos de pauta para maximizar las ventas de su negocio.',
      beneficios: [
        'Atracción masiva y predecible de clientes potenciales calificados hacia sus terminales digitales.',
        'Medición exacta del costo de adquisición de cliente (CAC) y el valor del ciclo de vida del cliente (LTV).',
        'Optimización de presupuestos mediante decisiones basadas en datos e inteligencia artificial.'
      ],
      incluye: [
        'Programación e instalación avanzada de herramientas de rastreo (Meta Pixel, Google Tag Manager, conversiones API).',
        'Diseño y ejecución técnica de embudos de ventas (Funnel Architecture) de alta conversión.',
        'Automatización de flujos de Remarketing y Email Marketing basados en el comportamiento del usuario.',
        'Auditoría de datos para corregir pérdidas de información entre los anuncios y la pasarela de pagos.'
      ],
      ejemplos: [
        'Lanzamiento y escalamiento de campañas de conversión masiva para e-commerce e infoproductos.',
        'Implementación de sistemas automáticos de captación de leads de alto valor para servicios corporativos.',
        'Configuración de flujos de recuperación de carritos abandonados mediante mensajería automatizada.'
      ],
      resultado: 'Una maquinaria de adquisición de clientes medible, escalable y optimizada para convertir cada dólar invertido en pauta en ingresos netos.'
    }
  ];

  const handleOpenModal = (servicio: Servicio) => {
    setSelectedServicio(servicio);
    setModalOpen(true);
  };

  return (
    <section
      id="servicios"
      className="w-full min-h-screen bg-[#0A0E27] py-24 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-[#F5F5F5] mb-6">
            Nuestros <span className="text-[#D4AF37]">Servicios</span>
          </h2>
          <p className="text-lg md:text-xl text-[#E8E8E8] font-light max-w-3xl mx-auto">
            Soluciones integrales diseñadas para transformar tu estructura operativa
            <br />
            <span className="text-[#D4AF37] font-semibold">
              en una ventaja competitiva.
            </span>
          </p>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicios.map((servicio) => (
            <button
              key={servicio.id}
              onClick={() => handleOpenModal(servicio)}
              className="bg-[#1A1F3A] border-2 border-[#404040] hover:border-[#D4AF37] p-8 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/20 text-left group flex flex-col justify-between h-full min-h-[320px]"
            >
              <div>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-[#D4AF37] group-hover:text-[#F5F5F5] transition-colors">
                    {String(servicio.id).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#F5F5F5] mb-4 group-hover:text-[#D4AF37] transition-colors">
                  {servicio.titulo}
                </h3>

                <p className="text-[#E8E8E8] font-light leading-relaxed text-sm mb-6">
                  {servicio.descripcion.substring(0, 110)}...
                </p>
              </div>

              <div className="flex items-center gap-2 text-[#D4AF37] font-semibold text-sm group-hover:gap-4 transition-all pt-4 border-t border-[#404040]/30 w-full">
                <span>Conocer más</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </button>
          ))}
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#404040]/30 to-transparent my-20" />

        <div className="w-full mb-12">
          <h3 className="text-center text-sm font-semibold tracking-widest text-[#D4AF37] uppercase mb-8">
            ECOSISTEMA TÉCNICO COMPATIBLE
          </h3>
          
          <div className="w-full border-y border-[#404040]/30 py-8 bg-[#1A1F3A]/30 backdrop-blur-sm">
            <div className="flex flex-wrap justify-center items-center gap-16 max-w-4xl mx-auto px-4 opacity-75">
              
              <svg className="h-7 fill-[#D4AF37] hover:fill-[#F5F5F5] transition-colors" viewBox="0 0 84 36">
                <path d="M41 15.3c0-3.3-2.5-4.8-6.3-4.8-3.7 0-7.2 1.4-10.2 3.1l1.8 5.2c2.7-1.4 5.3-2.3 7.5-2.3 1.9 0 2.4.6 2.4 1.4 0 2-3.8 2.3-6.8 3.5-2.9 1.1-4.8 2.9-4.8 5.8 0 3.8 3.3 5.3 7.2 5.3 3.1 0 5.9-1.1 7.6-2.4l.2 1.9h4.8V15.3zm-4.7 9.8c-.2 1-1.3 1.7-3 1.7-1.9 0-2.7-.7-2.7-1.7 0-1.7 2.6-2.1 5.7-3.1v3.1zm12.3-17.9L43.1 11h5.5l.1-3.8h5.5l-.1 3.8h4.4v4.5h-4.4v9.6c0 1.5.7 1.9 1.9 1.9.9 0 1.6-.2 2.1-.5l.2 4.4c-.9.4-2.5.7-4.4.7-4 0-5.3-1.8-5.3-5.5V15.5h-2.9V11h2.9V7.2zm14.8 4.2l-.2 3.1c1.3-2.3 3.5-3.8 6.4-3.8.7 0 1.2.1 1.7.2l-.6 5.4c-.6-.2-1.3-.3-2.1-.3-3.1 0-4.7 2.1-5.2 4.8v10h-5.5V11.4h5.5zm12.2-4.5c0-1.7 1.4-3.1 3.1-3.1s3.1 1.4 3.1 3.1-1.4 3.1-3.1 3.1-3.1-1.4-3.1-3.1zm6.2 8.7V32h-5.5V11.4h5.5v.1zm8 2.6c1.3-1.8 3.5-3.3 6.9-3.3 4.9 0 8.6 3.8 8.6 10.1 0 6.5-3.7 11.2-8.8 11.2-2.7 0-5.2-1.3-6.4-3.1l-.1 9.5H85V11.4h4.9l.2 2.3zm5.7 13.9c2.8 0 4.2-2.2 4.2-5.9 0-3.5-1.4-5.6-4.2-5.6-2.7 0-4.3 2-4.3 5.6 0 3.7 1.6 5.9 4.3 5.9zm27.4-8.8c.2-4.4-2.9-7.9-7.7-7.9-5.1 0-8.9 4-8.9 10.3 0 6.6 3.9 11.1 9.3 11.1 3.9 0 7.1-1.7 9.1-3.9l-3.3-3.4c-1.4 1.4-3.3 2.3-5.4 2.3-2.7 0-4.3-1.4-4.5-3.9h11.2c.1-.5.2-1.1.2-1.7zm-11.2-2.1c.3-2.2 1.8-3.7 4-3.7 2.1 0 3.4 1.3 3.5 3.7h-7.5z"/>
              </svg>

              <svg className="h-7 fill-[#D4AF37] hover:fill-[#F5F5F5] transition-colors" viewBox="0 0 24 24">
                <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h2.5l3.5 5.5V7H15v10h-2.5L9 11.5V17H7V7z"/>
              </svg>

              <svg className="h-7 fill-[#D4AF37] hover:fill-[#F5F5F5] transition-colors" viewBox="0 0 24 24">
                <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523 2.528 2.528 0 0 1-2.522-2.523 2.528 2.528 0 0 1 2.522-2.52h2.52v2.52zm1.261 0a2.528 2.528 0 0 1 2.52-2.52h5.043a2.528 2.528 0 0 1 2.522 2.52v5.042a2.528 2.528 0 0 1-2.522 2.52H8.823a2.528 2.528 0 0 1-2.52-2.52v-5.042zM8.823 5.043a2.528 2.528 0 0 1 2.52-2.52 2.528 2.528 0 0 1 2.522 2.52v2.52h-2.522a2.528 2.528 0 0 1-2.52-2.52zm0 1.261a2.528 2.528 0 0 1 2.52 2.52v5.043a2.528 2.528 0 0 1-2.52 2.522H3.78a2.528 2.528 0 0 1-2.522-2.522V8.824a2.528 2.528 0 0 1 2.522-2.52h5.043zm10.135 3.696a2.528 2.528 0 0 1 2.522-2.52 2.528 2.528 0 0 1 2.52 2.52 2.528 2.528 0 0 1-2.52 2.522h-2.522v-2.522zm-1.262 0a2.528 2.528 0 0 1-2.522 2.522h-5.043a2.528 2.528 0 0 1-2.52-2.522V3.78a2.528 2.528 0 0 1 2.52-2.522h5.043a2.528 2.528 0 0 1 2.522 2.522v5.043zm-3.781 10.121a2.528 2.528 0 0 1-2.522 2.52 2.528 2.528 0 0 1-2.52-2.52v-2.522h2.52a2.528 2.528 0 0 1 2.522 2.522zm0-1.262a2.528 2.528 0 0 1-2.522-2.52v-5.043a2.528 2.528 0 0 1 2.522-2.52h5.043a2.528 2.528 0 0 1 2.52 2.52v5.043a2.528 2.528 0 0 1-2.52 2.52h-5.043z"/>
              </svg>

              <svg className="h-7 fill-[#D4AF37] hover:fill-[#F5F5F5] transition-colors" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.66.986 3.296 1.503 5.361 1.504 5.433 0 9.853-4.41 9.856-9.843.002-2.634-1.024-5.11-2.891-6.978-1.867-1.868-4.343-2.893-6.977-2.893-5.439 0-9.859 4.417-9.863 9.852-.001 2.13.565 4.21 1.636 6.056L2.66 21.18l4.316-1.132zM15.743 13.04c-.337-.17-1.995-.983-2.303-1.096-.308-.113-.532-.17-.756.17-.224.338-.868 1.096-1.064 1.32-.196.225-.393.25-.73.08-.336-.17-1.42-.523-2.708-1.67-1.001-.894-1.677-2.001-1.874-2.337-.197-.337-.021-.519.147-.687.152-.151.337-.393.505-.59.168-.197.224-.337.337-.562.112-.225.056-.422-.028-.59-.084-.169-.756-1.82-.1035-2.494-.305-.732-.67-1.313-1.21-.132-.54-.022-1.053-.224-1.053-.224-1.144 0-2.096.993-2.096 2.199 0 1.482.648 2.91 1.534 4.093 1.037 1.383 2.656 2.478 4.606 3.197 1.95.719 2.502.662 3.396.521.894-.141 1.995-.815 2.275-1.601.28-.787.28-1.461.196-1.601-.084-.14-.308-.225-.645-.395z"/>
              </svg>

              <svg className="h-8 fill-[#D4AF37] hover:fill-[#F5F5F5] transition-colors" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l5.5 4.5-5.5 4.5z"/>
              </svg>

            </div>
          </div>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent my-20" />

        <div className="text-center max-w-3xl mx-auto">
          <p className="text-2xl md:text-3xl text-[#F5F5F5] leading-relaxed font-light mb-8">
            ¿Listo para transformar tu negocio?
            <br />
            <span className="text-[#D4AF37] font-semibold">
              Contáctanos y descubre la solución ideal para ti.
            </span>
          </p>

        
        </div>
      </div>

      {selectedServicio && (
        <ServicioModal
          servicio={selectedServicio}
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
        />
      )}
    </section>
  );
}