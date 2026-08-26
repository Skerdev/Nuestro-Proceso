import { useEffect, useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Boxes,
  Braces,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Database,
  FileCheck,
  Globe,
  HelpCircle,
  Layers,
  Layout,
  Lock,
  Menu,
  MessageCircle,
  Network,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
  X,
  Zap
} from 'lucide-react'
import logo from './assets/atlas-logo.jpeg'

const steps = [
  {
    id: 'descubrimiento',
    n: '01',
    category: 'Estrategia',
    title: 'Descubrimiento',
    icon: HelpCircle,
    short: 'Entendemos tu negocio, objetivos y usuarios.',
    tagline: 'Primero entendemos el problema real.',
    copy: 'Nos reunimos contigo para conocer qué busca lograr tu empresa, quiénes son tus clientes ideales y cuál es la meta principal de la plataforma.',
    result: 'Brief de proyecto + Objetivos medibles + Alcance inicial acordado.'
  },
  {
    id: 'investigacion',
    n: '02',
    category: 'Estrategia',
    title: 'Investigación',
    icon: Search,
    short: 'Analizamos el mercado y competidores.',
    tagline: 'Antes de diseñar, investigamos el mercado.',
    copy: 'Estudiamos a tus competidores, analizamos referencias visuales del sector y detectamos oportunidades para que tu negocio destaque.',
    result: 'Benchmark de competidores + Referencias clave + Oportunidades detectadas.'
  },
  {
    id: 'requerimientos',
    n: '03',
    category: 'Estrategia',
    title: 'Requerimientos',
    icon: FileCheck,
    short: 'Definimos cada funcionalidad sin ambigüedad.',
    tagline: 'Traducimos ideas en funciones concretas.',
    copy: 'Listamos exactamente qué hará la solución: qué formularios tendrá, qué procesos automatizará y cómo responderá en cada escenario.',
    result: 'Documento de requerimientos funcionales + Alcance técnico cerrado.'
  },
  {
    id: 'arquitectura',
    n: '04',
    category: 'Diseño & Estructura',
    title: 'Arquitectura',
    icon: Network,
    short: 'Diseñamos la estructura técnica sólida.',
    tagline: 'Antes de construir, definimos la ingeniería.',
    copy: 'Elegimos la infraestructura y el stack tecnológico que mejor se adapte a tu presupuesto y volumen de usuarios, garantizando velocidad y seguridad.',
    result: 'Diagrama de arquitectura + Elección de tecnologías + Base de datos modelada.'
  },
  {
    id: 'ux-ui',
    n: '05',
    category: 'Diseño & Estructura',
    title: 'UX & UI Design',
    icon: Layers,
    short: 'Diseñamos una interfaz atractiva y fácil de usar.',
    tagline: 'Experiencias visuales que convierten visitas en clientes.',
    copy: 'Creamos prototipos interactivos pensados en la comodidad del usuario, asegurando que se vea impecable tanto en celulares como en computadoras.',
    result: 'Prototipo interactivo Figma + Sistema de componentes + Aprobación visual.'
  },
  {
    id: 'desarrollo',
    n: '06',
    category: 'Desarrollo',
    title: 'Desarrollo',
    icon: Code2,
    short: 'Programación limpia, rápida y escalable.',
    tagline: 'Convertimos el diseño en software real.',
    copy: 'Escribimos código estructurado siguiendo las mejores prácticas de la industria: carga ultra-rápida, código modular y listo para crecer.',
    result: 'Plataforma web funcional + Código fuente optimizado + Componentes modulares.'
  },
  {
    id: 'integracion',
    n: '07',
    category: 'Desarrollo',
    title: 'Integraciones',
    icon: Braces,
    short: 'Conectamos WhatsApp, pagos y bases de datos.',
    tagline: 'Tu software conectado con las herramientas de tu negocio.',
    copy: 'Integramos pasarelas de pago, botones directos de WhatsApp, correos automáticos, bases de datos y sistemas que tu empresa ya utiliza.',
    result: 'Conexión con pasarelas de pago + Automatizaciones + APIs configuradas.'
  },
  {
    id: 'pruebas',
    n: '08',
    category: 'Lanzamiento & Calidad',
    title: 'Pruebas y QA',
    icon: ShieldCheck,
    short: 'Validamos en móviles, tablets y PCs.',
    tagline: 'Antes de entregar, probamos cada detalle.',
    copy: 'Auditamos la velocidad, la seguridad y probamos todos los botones, formularios y vistas en iPhone, Android, Chrome y Safari.',
    result: 'Auditoría de calidad aprobada + Cero enlaces rotos + 100% Responsive.'
  },
  {
    id: 'despliegue',
    n: '09',
    category: 'Lanzamiento & Calidad',
    title: 'Despliegue',
    icon: Rocket,
    short: 'Publicamos en tu dominio con SSL y alta velocidad.',
    tagline: 'Llevamos tu proyecto al mundo real.',
    copy: 'Configuramos tu dominio propio, certificado de seguridad SSL HTTPS, hosting de alto rendimiento y servidores optimizados.',
    result: 'Sitio web publicado en producción + Certificado SSL activo + Carga instantánea.'
  },
  {
    id: 'entrega',
    n: '10',
    category: 'Lanzamiento & Calidad',
    title: 'Entrega y Soporte',
    icon: Sparkles,
    short: 'Capacitación, código propio y acompañamiento.',
    tagline: 'El lanzamiento es el inicio de tu crecimiento.',
    copy: 'Te entregamos el acceso total a tu plataforma, manual de uso, capacitación y soporte continuo para que tu negocio no se detenga.',
    result: 'Paquete de entrega completo + Accesos totales + Acompañamiento post-lanzamiento.'
  }
];

const categories = ['Todos', 'Estrategia', 'Diseño & Estructura', 'Desarrollo', 'Lanzamiento & Calidad'];

const faqs = [
  {
    q: '¿Por qué seguir un proceso de 10 etapas en lugar de empezar a programar directo?',
    a: 'Porque programar sin definir requerimientos ni arquitectura casi siempre termina en retrabajos, sobrecostos y un producto que no cumple los objetivos comerciales. Nuestro proceso garantiza que cada dólar invertido tenga un propósito claro y un entregable medible.'
  },
  {
    q: '¿El diseño y el código serán 100% propiedad de mi empresa?',
    a: 'Sí, totalmente. Al finalizar el proyecto te transferimos todos los accesos al repositorio de código fuente, los archivos de diseño en Figma, configuraciones de hosting y bases de datos. No hay cláusulas de dependencia ni cobros ocultos.'
  },
  {
    q: '¿Cómo garantizan que la página se vea bien en celulares y tablets?',
    a: 'Diseñamos con filosofía Mobile-First. Cada sección se prueba minuciosamente en dispositivos reales (iOS, Android, pantallas de 320px a 4K). Optimizamos tamaños táctiles, imágenes adaptativas y tiempos de carga menores a 1.5 segundos en redes móviles.'
  },
  {
    q: '¿Qué tipo de soporte recibo después de que la web esté publicada?',
    a: 'Incluimos un periodo de garantía y acompañamiento post-lanzamiento para resolver cualquier eventualidad. Además, ofrecemos planes de mantenimiento preventivo, copias de seguridad y evolución de funcionalidades a medida que tu negocio crezca.'
  }
];

function Button({ children, secondary = false, href = '#contacto', className = '', onClick }) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#2598ff] focus:ring-offset-2 focus:ring-offset-[#04060a] active:scale-[0.98]';
  const styles = secondary
    ? 'border border-white/15 bg-white/[0.04] text-white hover:border-[#2598ff]/60 hover:bg-white/[0.08] hover:text-[#2598ff]'
    : 'bg-[#2598ff] text-[#040c17] shadow-lg shadow-[#2598ff]/25 hover:bg-[#5bb1ff] hover:shadow-[#2598ff]/40 hover:-translate-y-0.5';

  return (
    <a href={href} onClick={onClick} className={`${baseClasses} ${styles} ${className}`}>
      {children}
    </a>
  );
}

function SectionBadge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#2598ff]/30 bg-[#2598ff]/10 px-3.5 py-1.5 text-xs font-bold tracking-widest text-[#2598ff] uppercase mb-4">
      <span className="h-1.5 w-1.5 rounded-full bg-[#2598ff] animate-ping" />
      {children}
    </div>
  );
}

function SectionHeader({ badge, title, subtitle, centered = false }) {
  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      {badge && <SectionBadge>{badge}</SectionBadge>}
      <h2 className="text-2xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'glass-panel border-b border-white/10 shadow-xl'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3.5">
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="relative h-9 w-9 overflow-hidden rounded-full border border-white/20 bg-white p-0.5 shadow-sm transition-transform group-hover:scale-105">
            <img src={logo} alt="Atlas Squad" className="h-full w-full object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-[0.18em] text-white">
              ATLAS <span className="text-[#2598ff]">SQUAD</span>
            </span>
            <span className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">
              Proceso Digital
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 text-xs font-semibold tracking-wide text-slate-300 lg:flex">
          <a className="transition-colors hover:text-[#2598ff]" href="#filosofia">
            Filosofía
          </a>
          <a className="transition-colors hover:text-[#2598ff]" href="#proceso">
            10 Etapas
          </a>
          <a className="transition-colors hover:text-[#2598ff]" href="#faqs">
            Preguntas Frecuentes
          </a>
          <a className="transition-colors hover:text-[#2598ff]" href="#entrega">
            Qué Recibes
          </a>
          <Button href="#contacto" className="!py-2.5 !px-5 text-xs">
            Cotizar Proyecto <ArrowRight size={14} />
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          aria-label="Abrir menú de navegación"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#2598ff] lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      {open && (
        <div className="glass-panel border-t border-white/10 px-6 py-6 lg:hidden">
          <div className="flex flex-col gap-4 text-base font-semibold text-slate-200">
            <a
              onClick={() => setOpen(false)}
              href="#filosofia"
              className="flex items-center justify-between py-2 hover:text-[#2598ff]"
            >
              <span>Nuestra Filosofía</span>
              <ChevronRight size={16} className="text-slate-500" />
            </a>
            <a
              onClick={() => setOpen(false)}
              href="#proceso"
              className="flex items-center justify-between py-2 hover:text-[#2598ff]"
            >
              <span>El Proceso en 10 Etapas</span>
              <ChevronRight size={16} className="text-slate-500" />
            </a>
            <a
              onClick={() => setOpen(false)}
              href="#faqs"
              className="flex items-center justify-between py-2 hover:text-[#2598ff]"
            >
              <span>Preguntas para PYMES</span>
              <ChevronRight size={16} className="text-slate-500" />
            </a>
            <a
              onClick={() => setOpen(false)}
              href="#entrega"
              className="flex items-center justify-between py-2 hover:text-[#2598ff]"
            >
              <span>Paquete de Entrega</span>
              <ChevronRight size={16} className="text-slate-500" />
            </a>
            <div className="pt-3">
              <Button
                href="#contacto"
                onClick={() => setOpen(false)}
                className="w-full justify-center"
              >
                Hablar con un Asesor <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function ProjectOrb() {
  const nodes = [
    { label: '01. IDEA', angle: 'top-[4%] left-[24%]' },
    { label: '02. ESTRATEGIA', angle: 'top-[30%] right-[2%]' },
    { label: '03. UX / UI', angle: 'bottom-[25%] right-[5%]' },
    { label: '04. CÓDIGO', angle: 'bottom-[5%] left-[20%]' },
    { label: '05. PRODUCCIÓN', angle: 'top-[35%] left-[0%]' }
  ];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[490px] py-4">
      {/* Background Pulse Rings */}
      <div className="absolute inset-[6%] rounded-full border border-white/10 animate-pulse-subtle" />
      <div className="absolute inset-[18%] rounded-full border border-[#2598ff]/25" />
      <div className="absolute inset-[30%] rounded-full border border-violet-500/25" />

      {/* Glowing Center Core */}
      <div className="absolute inset-[38%] flex flex-col items-center justify-center rounded-full border border-[#2598ff]/60 bg-[#06101e]/90 shadow-[0_0_60px_rgba(37,152,255,0.3)] backdrop-blur-md">
        <div className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-[#2598ff]/15 border border-[#2598ff]/40 text-[#2598ff]">
          <Boxes className="h-6 w-6 sm:h-7 sm:w-7" />
        </div>
        <span className="mt-2 font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.2em] text-white uppercase">
          PRODUCTO
        </span>
        <span className="text-[8px] sm:text-[9px] font-semibold text-[#2598ff]">
          LISTO PARA VENDER
        </span>
      </div>

      {/* Orbital Badges */}
      {nodes.map((node) => (
        <div
          key={node.label}
          className={`absolute ${node.angle} flex items-center gap-1.5 rounded-full border border-white/15 bg-[#070c16]/95 px-3 py-1.5 text-[10px] sm:text-xs font-bold text-slate-200 shadow-xl backdrop-blur-md transition-transform hover:scale-105 hover:border-[#2598ff]`}
        >
          <span className="h-2 w-2 rounded-full bg-[#2598ff] animate-pulse" />
          <span>{node.label}</span>
        </div>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section id="inicio" className="noise-ambient relative isolate overflow-hidden pt-28 sm:pt-36 pb-16 sm:pb-24">
      <div className="grid-bg absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <SectionBadge>Metodología Atlas Squad · Software & Web para PYMES</SectionBadge>

            <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08]">
              De una necesidad de negocio a una{' '}
              <span className="bg-gradient-to-r from-[#2598ff] via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                solución digital real.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
              Diseñamos, programamos y desplegamos páginas web y software a medida para empresas. Sin plantillas genéricas ni pasos improvisados: un proceso claro de 10 etapas enfocado en resultados.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <Button href="#proceso" className="w-full sm:w-auto">
                Explorar el Proceso <ArrowDown size={16} />
              </Button>
              <Button href="#contacto" secondary className="w-full sm:w-auto">
                <MessageCircle size={16} className="text-[#2598ff]" />
                Cotizar con Atlas Squad
              </Button>
            </div>

            {/* Quick SME Highlights */}
            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 pt-8 border-t border-white/10">
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-left">
                <p className="text-xs font-bold text-[#2598ff]">100% A MEDIDA</p>
                <p className="mt-1 text-[11px] text-slate-400">Adaptado a tu modelo</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-left">
                <p className="text-xs font-bold text-[#2598ff]">RESPONSIVE</p>
                <p className="mt-1 text-[11px] text-slate-400">Celular, tablet y PC</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-left">
                <p className="text-xs font-bold text-[#2598ff]">CÓDIGO PROPIO</p>
                <p className="mt-1 text-[11px] text-slate-400">Sin dependencia</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-left">
                <p className="text-xs font-bold text-[#2598ff]">SOPORTE</p>
                <p className="mt-1 text-[11px] text-slate-400">Acompañamiento post-lanzamiento</p>
              </div>
            </div>
          </div>

          <div className="w-full">
            <ProjectOrb />
          </div>
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  const stepsFlow = [
    { num: '01', name: 'IDEA', desc: 'Objetivo y visión del negocio' },
    { num: '02', name: 'PROBLEMA', desc: 'Qué fricción o necesidad resolvemos' },
    { num: '03', name: 'SOLUCIÓN', desc: 'Estrategia y diseño funcional' },
    { num: '04', name: 'PRODUCTO', desc: 'Software probado y en producción' }
  ];

  return (
    <section id="filosofia" className="relative border-y border-white/10 bg-[#060a12] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeader
            badge="NUESTRA FILOSOFÍA"
            title="No empezamos programando a ciegas."
            subtitle="El mayor error en el desarrollo de software es escribir código antes de entender qué necesita el negocio. Un proyecto rentable y exitoso comienza definiendo con precisión el problema y la ruta de solución."
          />

          {/* Stepper Diagram - Responsive Mobile Vertical / Desktop Horizontal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {stepsFlow.map((item, i) => (
              <div
                key={item.num}
                className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm transition hover:border-[#2598ff]/50 hover:bg-[#2598ff]/[0.05]"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-[#2598ff]">
                    PASO {item.num}
                  </span>
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-[10px] text-slate-400">
                    {i + 1}
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-wide">{item.name}</h3>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineHub({ activeCategory, onSelectCategory }) {
  const filteredSteps =
    activeCategory === 'Todos'
      ? steps
      : steps.filter((s) => s.category === activeCategory);

  return (
    <section id="proceso" className="relative py-20 sm:py-28 bg-[#04060a]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          centered
          badge="METODOLOGÍA ATLAS"
          title="El camino de una idea: 10 Etapas Claras"
          subtitle="Cada etapa responde una pregunta crucial y te entrega un resultado tangible. Descubre paso a paso cómo garantizamos la calidad de tu plataforma web."
        />

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-[#2598ff] text-[#040c17] shadow-md shadow-[#2598ff]/30'
                  : 'border border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Responsive Steps Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {filteredSteps.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#2598ff]/60 hover:bg-[#2598ff]/[0.06] hover:shadow-xl hover:shadow-[#2598ff]/10"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2598ff]/30 bg-[#2598ff]/10 text-[#2598ff] group-hover:scale-110 transition-transform">
                      <Icon size={20} />
                    </div>
                    <span className="font-mono text-xs font-black text-[#2598ff]">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-[#2598ff] transition-colors">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {s.short}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-[11px] font-bold text-[#2598ff] opacity-0 transition-opacity group-hover:opacity-100">
                  <span>Ver detalle</span>
                  <ChevronRight size={12} />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- STEP CARDS VISUALS ---------------- */

function BriefVisual() {
  return (
    <div className="glass-card grid-bg rounded-2xl p-5 sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2598ff] animate-pulse" />
          <span className="font-mono text-xs font-bold tracking-widest text-slate-200">
            BRIEF DE PROYECTO / PYME
          </span>
        </div>
        <span className="rounded bg-[#2598ff]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#2598ff]">
          FASE 01
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          ['OBJETIVO', 'Generar ventas y automatizar atención'],
          ['CLIENTE IDEAL', 'Empresas y clientes que buscan cotizar rápido'],
          ['PROBLEMA', 'Procesos manuales y web desactualizada'],
          ['ALCANCE', 'Sitio web moderno + Catálogo + Conexión WhatsApp']
        ].map(([title, desc]) => (
          <div key={title} className="rounded-xl border border-white/10 bg-black/40 p-3.5">
            <p className="font-mono text-[10px] font-bold tracking-wider text-[#2598ff]">{title}</p>
            <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-white/10">
        <p className="text-xs font-bold text-slate-300 mb-2.5">Preguntas clave que resolvemos:</p>
        <div className="flex flex-wrap gap-2">
          {[
            '¿Qué métrica queremos mejorar?',
            '¿Cómo compra tu cliente hoy?',
            '¿Qué funciones son indispensables?'
          ].map((q) => (
            <span
              key={q}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] text-slate-300"
            >
              <Check size={12} className="text-[#2598ff]" />
              {q}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResearchVisual() {
  return (
    <div className="glass-card rounded-2xl p-5 sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
        <span className="font-mono text-xs font-bold tracking-widest text-[#2598ff]">
          TABLERO DE INVESTIGACIÓN & MERCADO
        </span>
        <Search size={16} className="text-slate-400" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { title: 'Competidor Directo A', tag: 'Web lenta / mala en móvil', color: 'border-red-500/30' },
          { title: 'Competidor Directo B', tag: 'Sin llamado a la acción claro', color: 'border-amber-500/30' },
          { title: 'Oportunidad de Negocio', tag: 'Carga instantánea + WhatsApp directo', color: 'border-[#2598ff]/50 bg-[#2598ff]/10' },
          { title: 'Patrón de Navegación', tag: '3 clics para concretar una venta', color: 'border-emerald-500/30' }
        ].map((item) => (
          <div key={item.title} className={`rounded-xl border p-4 bg-white/[0.02] ${item.color}`}>
            <div className="h-1.5 w-8 rounded-full bg-[#2598ff] mb-2" />
            <h4 className="text-xs font-bold text-white">{item.title}</h4>
            <p className="mt-1 text-[11px] text-slate-400">{item.tag}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function RequirementsVisual() {
  return (
    <div className="glass-card rounded-2xl p-5 sm:p-7">
      <div>
        <p className="font-mono text-xs font-bold tracking-widest text-[#2598ff] mb-3">
          REQUISITOS FUNCIONALES
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[
            'Catálogo de servicios/productos',
            'Formulario de cotización inteligente',
            'Panel de administración fácil',
            'Integración con WhatsApp Business'
          ].map((req) => (
            <div
              key={req}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] p-2.5 text-xs text-slate-300"
            >
              <CheckCircle2 size={15} className="text-[#2598ff] shrink-0" />
              <span>{req}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-white/10">
        <p className="font-mono text-xs font-bold tracking-widest text-indigo-400 mb-3">
          REQUISITOS NO FUNCIONALES (CALIDAD)
        </p>
        <div className="flex flex-wrap gap-2">
          {['100% Responsive', 'Carga < 1.5s', 'Seguridad SSL HTTPS', 'SEO Optimizado', 'Accesibilidad'].map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-200"
            >
              ✓ {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ArchitectureVisual() {
  const layers = [
    { label: 'CLIENTE / USUARIO', sub: 'Móvil, Tablet, Computadora', color: 'border-white/20' },
    { label: 'FRONTEND OPTIMIZADO', sub: 'React, Tailwind CSS, Carga Rápida', color: 'border-[#2598ff] bg-[#2598ff]/15 text-[#2598ff]' },
    { label: 'CAPA DE API & SERVICIOS', sub: 'Autenticación, Pagos, Notificaciones', color: 'border-violet-500/40 bg-violet-500/10' },
    { label: 'BASE DE DATOS SEGURA', sub: 'Almacenamiento cifrado y respaldos', color: 'border-emerald-500/40 bg-emerald-500/10' }
  ];

  return (
    <div className="glass-card grid-bg rounded-2xl p-5 sm:p-7">
      <p className="text-center font-mono text-xs font-bold tracking-widest text-[#2598ff] mb-6">
        ARQUITECTURA MODERNA Y ESCALABLE
      </p>

      <div className="mx-auto flex max-w-md flex-col items-center gap-2">
        {layers.map((layer, i) => (
          <div key={layer.label} className="w-full flex flex-col items-center">
            <div className={`w-full rounded-xl border p-3.5 text-center ${layer.color}`}>
              <p className="text-xs font-bold tracking-wider">{layer.label}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">{layer.sub}</p>
            </div>
            {i < layers.length - 1 && (
              <ArrowDown size={16} className="text-[#2598ff] my-1" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function UXVisual() {
  return (
    <div className="glass-card overflow-hidden rounded-2xl">
      <div className="grid grid-cols-2 border-b border-white/10 font-mono text-xs font-bold">
        <div className="p-3.5 text-center text-slate-400 bg-black/20">WIREFRAME INICIAL</div>
        <div className="p-3.5 text-center text-[#2598ff] border-l border-white/10 bg-[#2598ff]/10">
          DISEÑO FINAL UI
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5">
        {/* Wireframe Mockup */}
        <div className="rounded-xl border border-dashed border-white/20 bg-black/30 p-4 space-y-3">
          <div className="h-4 w-1/3 rounded bg-white/20" />
          <div className="h-16 rounded bg-white/10" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-8 rounded bg-white/10" />
            <div className="h-8 rounded bg-white/10" />
          </div>
          <div className="h-3 w-3/4 rounded bg-white/10" />
        </div>

        {/* Final UI Mockup */}
        <div className="rounded-xl border border-[#2598ff]/40 bg-[#061224] p-4 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-white">Tu Negocio Online</span>
            <span className="h-2 w-2 rounded-full bg-[#2598ff] animate-ping" />
          </div>
          <div className="h-16 rounded-lg bg-gradient-to-r from-[#2598ff]/40 via-blue-600/30 to-indigo-600/40 p-2 flex flex-col justify-center">
            <span className="text-[11px] font-bold text-white">Aumenta tus ventas</span>
            <span className="text-[9px] text-slate-200">Solución web lista</span>
          </div>
          <div className="mt-3 flex gap-2">
            <span className="rounded bg-[#2598ff] px-2.5 py-1 text-[10px] font-bold text-[#040c17]">
              Cotizar
            </span>
            <span className="rounded border border-white/15 px-2.5 py-1 text-[10px] text-slate-300">
              Servicios
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CodeVisual() {
  return (
    <div className="glass-card overflow-hidden rounded-2xl">
      <div className="flex items-center gap-2 border-b border-white/10 bg-black/40 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        <span className="ml-3 font-mono text-[11px] text-slate-400">SolucionWeb.tsx</span>
      </div>

      <div className="p-5 font-mono text-xs leading-relaxed text-slate-300 bg-[#05080e] overflow-x-auto">
        <div><span className="text-violet-400">export const</span> <span className="text-blue-400">PlataformaEmpresarial</span> = () =&gt; &#123;</div>
        <div className="text-slate-500 pl-4">// Rendimiento ultra rápido & 100% responsive</div>
        <div className="pl-4"><span className="text-violet-400">return</span> (</div>
        <div className="pl-8">&lt;<span className="text-[#2598ff]">SolucionDigital</span></div>
        <div className="pl-12">rendimiento={<span className="text-emerald-400">"100%"</span>}</div>
        <div className="pl-12">adaptable=&#123;<span className="text-amber-300">true</span>&#125;</div>
        <div className="pl-12">seguridad={<span className="text-emerald-400">"SSL/HTTPS"</span>}</div>
        <div className="pl-12">retornoInversion={<span className="text-emerald-400">"Garantizado"</span>}</div>
        <div className="pl-8">/&gt;</div>
        <div className="pl-4">);</div>
        <div>&#123;;</div>
      </div>

      <div className="border-t border-white/10 bg-white/[0.02] p-4">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="text-[10px] font-bold text-[#2598ff]">FRONTEND</p>
            <p className="text-[10px] text-slate-400">React + Tailwind</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-violet-400">BACKEND</p>
            <p className="text-[10px] text-slate-400">APIs & Servicios</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-emerald-400">OPTIMIZACIÓN</p>
            <p className="text-[10px] text-slate-400">SEO & Core Vitals</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function IntegrationVisual() {
  const integrations = [
    { name: 'WhatsApp API', desc: 'Atención y ventas directas' },
    { name: 'Pasarelas de Pago', desc: 'Tarjetas, Transferencias, PSE' },
    { name: 'Base de Datos Cloud', desc: 'Almacenamiento seguro 24/7' },
    { name: 'Notificaciones Email', desc: 'Alertas automáticas de pedidos' }
  ];

  return (
    <div className="glass-card grid-bg rounded-2xl p-5 sm:p-7">
      <p className="font-mono text-xs font-bold tracking-widest text-[#2598ff] mb-4">
        ECOSISTEMA DE CONEXIONES
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {integrations.map((item) => (
          <div key={item.name} className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 p-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2598ff]/10 text-[#2598ff]">
              <Zap size={18} />
            </div>
            <div>
              <p className="text-xs font-bold text-white">{item.name}</p>
              <p className="text-[10px] text-slate-400">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QAVisual() {
  return (
    <div className="glass-card rounded-2xl p-5 sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
        <h4 className="text-sm font-bold text-white">Auditoría Multiplataforma</h4>
        <span className="rounded bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300">
          ✓ 100% PASSED
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
        {[
          'iPhone / Safari',
          'Android / Chrome',
          'Tablets / iPad',
          'Laptops / Mac / PC',
          'Formularios seguros',
          'Velocidad de carga'
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-2.5 text-slate-300"
          >
            <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
            <span className="text-[11px] font-medium">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeployVisual() {
  const steps = [
    { label: '1. Build Optimizado', status: 'Listo' },
    { label: '2. Servidor Cloud', status: 'Activo' },
    { label: '3. Dominio Propio', status: 'Conectado' },
    { label: '4. Certificado SSL', status: 'HTTPS Seguro' }
  ];

  return (
    <div className="glass-card grid-bg rounded-2xl p-5 sm:p-7">
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-xs font-bold text-[#2598ff]">
          PIPELINE DE DESPLIEGUE CONTINUO
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400 font-bold">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          ONLINE
        </span>
      </div>

      <div className="space-y-2.5">
        {steps.map((st) => (
          <div
            key={st.label}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-xs"
          >
            <span className="font-medium text-slate-200">{st.label}</span>
            <span className="rounded bg-[#2598ff]/15 px-2.5 py-0.5 font-bold text-[#2598ff]">
              {st.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EvolutionVisual() {
  return (
    <div className="glass-card rounded-2xl p-5 sm:p-7">
      <p className="font-mono text-xs font-bold tracking-widest text-[#2598ff] mb-4">
        ACOMPAÑAMIENTO Y ESCALABILIDAD
      </p>
      <div className="space-y-3">
        {[
          { title: '1. Capacitación de Uso', desc: 'Te enseñamos a administrar tu contenido' },
          { title: '2. Garantía y Respaldos', desc: 'Copias de seguridad periódicas' },
          { title: '3. Medición de Métricas', desc: 'Google Analytics y conversiones' },
          { title: '4. Nuevas Funcionalidades', desc: 'Escalamos a medida que tu negocio crezca' }
        ].map((item) => (
          <div key={item.title} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <TrendingUp size={16} className="text-[#2598ff] mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold text-white">{item.title}</p>
              <p className="text-[11px] text-slate-400">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const visualComponents = {
  descubrimiento: <BriefVisual />,
  investigacion: <ResearchVisual />,
  requerimientos: <RequirementsVisual />,
  arquitectura: <ArchitectureVisual />,
  'ux-ui': <UXVisual />,
  desarrollo: <CodeVisual />,
  integracion: <IntegrationVisual />,
  pruebas: <QAVisual />,
  despliegue: <DeployVisual />,
  entrega: <EvolutionVisual />
};

function StepDetail({ step }) {
  const Icon = step.icon;
  const visual = visualComponents[step.id];

  return (
    <section id={step.id} className="scroll-mt-24 border-t border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:items-start">
          {/* Left Column Info */}
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#2598ff]/30 bg-[#2598ff]/10 text-[#2598ff]">
                <Icon size={24} />
              </div>
              <span className="font-mono text-xs font-black tracking-widest text-[#2598ff]">
                ETAPA {step.n} · {step.category.toUpperCase()}
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              {step.title}
            </h2>

            <p className="mt-3 text-base sm:text-lg font-medium text-slate-300">
              {step.tagline}
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-400">
              {step.copy}
            </p>

            {/* Deliverable Result Box */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#2598ff]/30 bg-[#2598ff]/[0.07] p-4 shadow-inner">
              <CheckCircle2 className="mt-0.5 shrink-0 text-[#2598ff]" size={20} />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#2598ff]">
                  Entregable de esta etapa
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-slate-200">
                  {step.result}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column Interactive Visual */}
          <div className="w-full">{visual}</div>
        </div>
      </div>
    </section>
  );
}

function DeliveryPackage() {
  const items = [
    { title: 'Código Fuente Completo', desc: 'Repositorio limpio y documentado listo para cualquier desarrollador.' },
    { title: 'Archivos de Diseño Figma', desc: 'Diseños originales, paleta de colores y componentes visuales.' },
    { title: 'Dominio y Hosting Configurados', desc: 'Tu sitio web activo en producción con certificado SSL HTTPS.' },
    { title: 'Capacitación Personalizada', desc: 'Sesión para enseñarte a ti y a tu equipo cómo gestionar la web.' },
    { title: 'Optimización de Velocidad', desc: 'Garantizamos que cargue rápido en celulares con datos móviles.' },
    { title: 'Garantía Post-Entrega', desc: 'Soporte y corrección inmediata de cualquier detalle sin costo.' }
  ];

  return (
    <section id="entrega" className="relative border-t border-white/10 bg-[#060a12] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          centered
          badge="ENTREGA PROFESIONAL"
          title="¿Qué recibes exactamente al finalizar?"
          subtitle="Transparencia total. Cuando completamos el proyecto recibes el paquete digital completo de tu empresa, sin letras pequeñas."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 backdrop-blur-sm transition hover:border-[#2598ff]/50 hover:bg-[#2598ff]/[0.04]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2598ff]/10 text-[#2598ff] mb-4">
                <Check size={20} />
              </div>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faqs" className="relative border-t border-white/10 py-20 sm:py-28 bg-[#04060a]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          centered
          badge="DUDAS HABITUALES"
          title="Preguntas frecuentes de empresas y PYMES"
          subtitle="Resolvemos tus inquietudes para que tomes la mejor decisión para tu negocio con total tranquilidad."
        />

        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-white hover:text-[#2598ff] focus:outline-none"
                >
                  <span className="pr-4">{faq.q}</span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#2598ff] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-5 pb-5 pt-3 text-xs sm:text-sm leading-relaxed text-slate-400">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const whatsappNumber = '573000000000';
  const whatsappMessage = encodeURIComponent(
    'Hola Atlas Squad, vengo de la sección de Proceso de Trabajo. Me gustaría cotizar el desarrollo de un proyecto web/software para mi empresa.'
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section id="contacto" className="noise-ambient relative overflow-hidden border-t border-white/10 py-24 sm:py-32 text-center">
      <div className="grid-bg absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionBadge>¿LISTO PARA COMENZAR?</SectionBadge>

        <h2 className="mt-2 text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
          Hagamos realidad el proyecto de tu empresa.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">
          Cuéntanos qué idea o necesidad tiene tu negocio y recorreremos juntos este proceso para crear una solución digital rápida, profesional y rentable.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Button href={whatsappUrl} className="w-full sm:w-auto">
            <MessageCircle size={18} />
            Escribir por WhatsApp
          </Button>
          <Button href="mailto:contacto@softwareatlas.pro" secondary className="w-full sm:w-auto">
            Enviar un Correo
          </Button>
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Respuesta garantizada en menos de 24 horas hábiles · Sin compromiso
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#020407] py-12 text-slate-400 text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="h-10 w-10 overflow-hidden rounded-full border border-white/20 bg-white p-0.5">
              <img src={logo} alt="Atlas Squad" className="h-full w-full object-contain" />
            </div>
            <div>
              <p className="font-bold tracking-widest text-white">ATLAS SQUAD</p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Desarrollo Web · Soluciones de Software · Crecimiento PYME
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 font-medium">
            <a href="#inicio" className="hover:text-[#2598ff]">Inicio</a>
            <a href="#filosofia" className="hover:text-[#2598ff]">Filosofía</a>
            <a href="#proceso" className="hover:text-[#2598ff]">10 Etapas</a>
            <a href="#faqs" className="hover:text-[#2598ff]">Preguntas</a>
            <a href="#contacto" className="hover:text-[#2598ff]">Contacto</a>
          </div>

          <div className="text-slate-500 text-[11px]">
            © {new Date().getFullYear()} Atlas Squad. Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeCategory, setActiveCategory] = useState('Todos');

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#04060a] text-slate-100 flex flex-col selection:bg-[#2598ff] selection:text-[#04060a]">
      {/* Top Scroll Indicator Bar */}
      <div
        className="fixed left-0 top-0 z-[60] h-1 bg-[#2598ff] transition-all duration-75 ease-out shadow-[0_0_12px_#2598ff]"
        style={{ width: `${scrollProgress}%` }}
      />

      <Navbar />

      <main className="flex-1">
        <Hero />
        <Philosophy />
        <TimelineHub
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        {steps.map((s) => (
          <StepDetail key={s.id} step={s} />
        ))}
        <DeliveryPackage />
        <FAQSection />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
