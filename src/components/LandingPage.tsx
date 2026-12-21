import GaleriaTrabajo from './GaleriaTrabajo';
import RedesSociales from './RedesSociales';
import { useState, useEffect } from 'react';
import { api, type Estadisticas } from '../services/api';
import { VARIEDADES, LOGO_URL } from '../data/variedades';
import ContactoSection from './ContactoSection';
import ThemeToggle from '../theme/ThemeToggle';
import PoliticaPrivacidad, { abrirPrivacidad } from './PoliticaPrivacidad';

interface LandingPageProps {
  onLogin: () => void;
}

function Navbar({ onLogin }: { onLogin: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#inicio', label: 'Inicio', icon: 'bi-house-door' },
    { href: '#galeria', label: 'Galería', icon: 'bi-images' },
    { href: '#trabajo', label: 'Trabajo', icon: 'bi-camera-reels' },
    { href: '#nosotros', label: 'Nosotros', icon: 'bi-info-circle' },
    { href: '#productos', label: 'Productos', icon: 'bi-basket3' },
    { href: '#beneficios', label: 'Beneficios', icon: 'bi-star' },
    { href: '#contacto', label: 'Contacto', icon: 'bi-chat-heart' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/98 shadow-xl backdrop-blur-md py-2' 
        : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <img
              src={LOGO_URL}
              alt="Logo AsoManPesc"
              className="w-14 h-14 rounded-full object-cover shadow-lg ring-2 ring-amber-400 transition-all duration-300 group-hover:scale-110"
            />
            <div className="hidden sm:block">
              <h1 className={`text-xl font-bold transition-colors ${scrolled ? 'text-green-800' : 'text-white'}`}>
                AsoManPesc
              </h1>
              <p className={`text-[10px] font-medium transition-colors ${scrolled ? 'text-amber-600' : 'text-amber-200'}`}>
                Asociación de Productores de Mango de Pescadero
              </p>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 flex items-center gap-2 group ${
                  scrolled
                    ? 'text-gray-700 hover:text-green-700 hover:bg-green-50'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                <i className={`bi ${link.icon} text-xs opacity-0 group-hover:opacity-100 transition-opacity`}></i>
                {link.label}
              </a>
            ))}
            <ThemeToggle className="ml-3" />
            <button
              onClick={onLogin}
              className={`ml-3 px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105 ${
                scrolled
                  ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800'
                  : 'bg-white text-green-800 hover:bg-amber-50'
              }`}
            >
              <i className="bi bi-box-arrow-in-right"></i>
              Iniciar Sesión
            </button>
          </div>

          {/* Mobile: tema + menú */}
          <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle compacto />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-xl transition-all ${
              scrolled ? 'text-green-800 hover:bg-green-50' : 'text-white hover:bg-white/10'
            }`}
          >
            <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-list'} text-2xl`}></i>
          </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 mt-4' : 'max-h-0'
        }`}>
          <div className={`rounded-2xl p-4 space-y-1 backdrop-blur-md ${
            scrolled ? 'bg-white shadow-xl border border-gray-100' : 'bg-black/40 border border-white/10'
          }`}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                  scrolled
                    ? 'text-gray-700 hover:text-green-700 hover:bg-green-50'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <i className={`bi ${link.icon}`}></i>
                {link.label}
              </a>
            ))}
            <button
              onClick={() => { onLogin(); setIsOpen(false); }}
              className="w-full mt-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-3 rounded-xl font-bold flex items-center justify-center gap-2"
            >
              <i className="bi bi-box-arrow-in-right"></i>
              Iniciar Sesión
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Cifras reales que se actualizan solas (al cargar, cada 30 s y al volver a la pestaña)
function useEstadisticas() {
  const [est, setEst] = useState<Estadisticas | null>(null);
  useEffect(() => {
    let vivo = true;
    const cargar = () => api.getEstadisticas().then(d => { if (vivo) setEst(d); }).catch(() => { /* sin conexión: se mantiene lo último */ });
    cargar();
    const t = setInterval(cargar, 30000);
    const alVolver = () => { if (!document.hidden) cargar(); };
    document.addEventListener('visibilitychange', alVolver);
    return () => { vivo = false; clearInterval(t); document.removeEventListener('visibilitychange', alVolver); };
  }, []);
  return est;
}

// Número que sube con animación cuando cambia
function Contador({ valor }: { valor: number | undefined }) {
  const [mostrado, setMostrado] = useState(0);
  useEffect(() => {
    if (valor === undefined) return;
    const desde = mostrado, pasos = 20;
    if (desde === valor) return;
    let i = 0;
    const t = setInterval(() => {
      i++;
      setMostrado(Math.round(desde + (valor - desde) * (i / pasos)));
      if (i >= pasos) clearInterval(t);
    }, 30);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valor]);
  return <>{valor === undefined ? '–' : mostrado.toLocaleString('es-CO')}</>;
}

function Hero({ onLogin }: { onLogin: () => void }) {
  const est = useEstadisticas();
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-green-950 via-green-800 to-amber-700"></div>
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-green-400/20 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-500/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-lg">
              <i className="bi bi-patch-check-fill"></i>
              Frescura Natural del Campo a Tu Mesa
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Aso<span className="text-amber-400">ManPesc</span>
            </h1>
            <p className="text-xl sm:text-2xl font-semibold text-amber-300 mb-6">
              Asociación de Productores de Mango de Pescadero
            </p>
            <p className="text-lg sm:text-xl text-gray-200 mb-8 leading-relaxed">
              Trabajamos unidos para llevar la calidad y frescura del mango de Dilasa a cada hogar,
              con el compromiso y el desarrollo de nuestra comunidad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#productos" className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 shadow-xl flex items-center justify-center gap-2">
                <i className="bi bi-basket3-fill"></i>
                Ver Productos
              </a>
              <button onClick={onLogin} className="border-2 border-white text-white hover:bg-white hover:text-green-800 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
                <i className="bi bi-box-arrow-in-right"></i>
                Iniciar Sesión
              </button>
            </div>
            <div className="lg:hidden grid grid-cols-3 gap-3 mt-8 text-white">
              {[
                { v: est?.usuarios, l: 'Usuarios' },
                { v: est?.productores, l: 'Productores' },
                { v: est?.resenas, l: 'Reseñas' },
              ].map(c => (
                <div key={c.l} className="bg-white/10 border border-white/20 rounded-xl py-3">
                  <p className="text-2xl font-bold"><Contador valor={c.v} /></p>
                  <p className="text-xs text-white/70">{c.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-center gap-6">
            <img
              src={LOGO_URL}
              alt="Logo de la Asociación de Productores de Mango de Pescadero"
              className="w-64 h-64 rounded-full object-cover shadow-2xl ring-4 ring-amber-400/80"
            />
          {/* Cifras en vivo */}
          <div className="grid grid-cols-2 gap-4 w-full">
            {[
              { icon: 'bi-person-check-fill', v: est?.usuarios, label: 'Usuarios registrados' },
              { icon: 'bi-people-fill', v: est?.productores, label: 'Productores asociados' },
            ].map(c => (
              <div key={c.label} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white">
                <i className={`bi ${c.icon} text-3xl text-amber-400 mb-2`}></i>
                <p className="text-3xl font-bold"><Contador valor={c.v} /></p>
                <p className="text-sm text-white/70">{c.label}</p>
              </div>
            ))}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white">
              <i className="bi bi-chat-heart-fill text-3xl text-amber-400 mb-2"></i>
              <p className="text-3xl font-bold"><Contador valor={est?.resenas} /></p>
              <p className="text-sm text-white/70">
                Reseñas{est?.promedio != null && <span className="text-amber-300"> · {est.promedio.toLocaleString('es-CO')} <i className="bi bi-star-fill text-xs"></i></span>}
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white">
              <i className="bi bi-arrow-repeat text-3xl text-amber-400 mb-2"></i>
              <p className="text-2xl font-bold">Precio</p>
              <p className="text-sm text-white/70">Variable diario</p>
            </div>
          </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <i className="bi bi-chevron-double-down text-white text-2xl"></i>
      </div>
    </section>
  );
}

function Gallery() {
  const galleryItems = [
    {
      title: 'Mangos Frescos del Día',
      description: 'Selección diaria de mangos maduros, listos para disfrutar.',
      icon: 'bi-sun',
      color: 'from-amber-400 to-orange-500'
    },
    {
      title: 'Buenas Prácticas Agrícolas',
      description: 'Cuidamos el suelo, el agua y el medio ambiente en cada etapa del cultivo.',
      icon: 'bi-tree',
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Cosecha Manual',
      description: 'Cada mango es cosechado a mano para garantizar la mejor calidad.',
      icon: 'bi-hand-index',
      color: 'from-rose-400 to-pink-500'
    },
    {
      title: 'Empaque Cuidadoso',
      description: 'Preparamos cada canasta con cuidado para que llegue perfecta.',
      icon: 'bi-box-seam',
      color: 'from-blue-400 to-indigo-500'
    },
    {
      title: 'Entrega Rápida',
      description: 'Del campo a tu mesa en menos de 24 horas.',
      icon: 'bi-truck',
      color: 'from-purple-400 to-violet-500'
    },
    {
      title: 'Comunidad Unida',
      description: 'Familias campesinas trabajando juntas por la excelencia.',
      icon: 'bi-people',
      color: 'from-teal-400 to-cyan-500'
    }
  ];

  return (
    <section id="galeria" className="py-20 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-amber-600 font-semibold text-sm uppercase tracking-wider bg-amber-50 px-4 py-1.5 rounded-full">
            <i className="bi bi-camera-fill"></i>
            Nuestra Galería
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mt-4 mb-4">
            El Proceso de Nuestros Mangos
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Conoce cada etapa del proceso, desde el cultivo hasta tu mesa.
          </p>
          <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className={`bg-gradient-to-br ${item.color} p-8 h-64 flex flex-col justify-between text-white`}>
                <div className="flex justify-between items-start">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <i className={`bi ${item.icon} text-2xl`}></i>
                  </div>
                  <span className="text-6xl opacity-20 group-hover:opacity-40 transition-opacity">
                    {['🥭', '🌱', '🤲', '📦', '🚚', '👨‍🌾'][index]}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-white/90 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Texto de la Misión y la Visión (edítalo aquí cuando quieras)
const MISION = 'Producir y comercializar mangos Dilasa frescos y de excelente calidad, cultivados con prácticas sostenibles y fertilizantes orgánicos, llevando el fruto directo del productor al cliente a un precio justo y fortaleciendo el bienestar de las familias campesinas asociadas de Pescadero.';
const VISION = 'Ser reconocidos como la asociación de productores de mango más confiable y organizada de la región, referente en calidad, comercio justo y cuidado del campo, con una producción que crece cada temporada y llega a más hogares y mercados del país.';
const VALORES = [
  { icon: 'bi-people-fill', t: 'Unión', d: 'Crecemos juntos como familias productoras.' },
  { icon: 'bi-hand-thumbs-up-fill', t: 'Honestidad', d: 'Precios claros y trato justo con cada cliente.' },
  { icon: 'bi-flower1', t: 'Cuidado del campo', d: 'Cultivo sostenible y respeto por la tierra.' },
  { icon: 'bi-award-fill', t: 'Calidad', d: 'Solo mango fresco y bien seleccionado.' },
];

function MisionVision() {
  return (
    <section id="mision-vision" className="py-20 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-amber-600 font-semibold text-sm uppercase tracking-wider bg-amber-50 px-4 py-1.5 rounded-full">
            <i className="bi bi-compass-fill"></i>
            Nuestro Norte
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mt-4 mb-4">Misión y Visión</h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <article className="bg-white rounded-3xl p-8 shadow-lg border-t-4 border-green-600 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center mb-3 shadow-md">
              <i className="bi bi-bullseye text-white text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-green-800 mb-3">Misión</h3>
            <p className="text-gray-600 leading-relaxed">{MISION}</p>
          </article>

          <article className="bg-white rounded-3xl p-8 shadow-lg border-t-4 border-amber-500 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center mb-3 shadow-md">
              <i className="bi bi-eye-fill text-white text-2xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-green-800 mb-3">Visión</h3>
            <p className="text-gray-600 leading-relaxed">{VISION}</p>
          </article>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {VALORES.map(v => (
            <div key={v.t} className="bg-white/80 rounded-2xl p-5 text-center border border-green-100">
              <i className={`bi ${v.icon} text-amber-500 text-2xl`}></i>
              <h4 className="font-bold text-green-800 mt-2">{v.t}</h4>
              <p className="text-xs text-gray-500 mt-1">{v.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const est = useEstadisticas();
  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-amber-600 font-semibold text-sm uppercase tracking-wider bg-amber-50 px-4 py-1.5 rounded-full">
            <i className="bi bi-info-circle-fill"></i>
            Quiénes Somos
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mt-4 mb-4">Nuestra Historia</h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-green-800 mb-4 flex items-center gap-2">
              <i className="bi bi-patch-check-fill text-amber-500"></i>
              Tradición y Calidad en Cada Mango
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              <strong>AsoManPesc</strong> es una asociación de productores y comerciantes dedicados a la venta 
              de mangos de la más alta calidad. Nacimos de la unión de familias que comparten la pasión por 
              el cultivo y comercialización de esta deliciosa fruta tropical.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Nuestro compromiso es ofrecer mangos frescos, seleccionados cuidadosamente, garantizando 
              el mejor sabor y la mayor frescura en cada entrega. Trabajamos de la mano con nuestros 
              agricultores para asegurar prácticas sostenibles y un comercio justo.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: <Contador valor={est?.usuarios} />, label: 'Usuarios registrados', icon: 'bi-person-check' },
                { value: <Contador valor={est?.productores} />, label: 'Productores asociados', icon: 'bi-people' },
                { value: <Contador valor={est?.resenas} />, label: 'Reseñas de clientes', icon: 'bi-chat-heart' },
                { value: '100%', label: 'Mangos naturales', icon: 'bi-patch-check' }
              ].map((stat, i) => (
                <div key={i} className="bg-gradient-to-br from-green-50 to-amber-50 p-4 rounded-xl border border-green-100">
                  <i className={`bi ${stat.icon} text-amber-500 text-xl mb-1`}></i>
                  <div className="text-2xl font-bold text-green-700">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-green-100 to-amber-50 rounded-3xl p-8 shadow-xl">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: 'bi-tree', title: 'Buenas Prácticas Agrícolas', color: 'bg-green-500' },
                  { icon: 'bi-handshake', title: 'Comercio Justo', color: 'bg-amber-500' },
                  { icon: 'bi-trophy', title: 'Calidad Premium', color: 'bg-rose-500' },
                  { icon: 'bi-truck', title: 'Entrega Directa', color: 'bg-blue-500' }
                ].map((item, i) => (
                  <div key={i} className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-shadow">
                    <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                      <i className={`bi ${item.icon} text-white text-xl`}></i>
                    </div>
                    <h4 className="font-bold text-green-800 text-sm">{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Products() {
  const product = VARIEDADES[0];

  return (
    <section id="productos" className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-amber-600 font-semibold text-sm uppercase tracking-wider bg-amber-50 px-4 py-1.5 rounded-full">
            <i className="bi bi-basket3-fill"></i>
            Nuestro Producto
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mt-4 mb-4">Mango de Dilasa</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-4">
            Nos enfocamos en un solo mango: el de Dilasa, cultivado en Pescadero con el cuidado de nuestros productores asociados.
          </p>
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium">
            <i className="bi bi-tag-fill"></i>
            Precio variable según disponibilidad y temporada
          </div>
          <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 md:grid md:grid-cols-2">
          <div className={`min-h-[240px] bg-gradient-to-br ${product.color} flex items-center justify-center relative`}>
            <span className="text-9xl group-hover:scale-110 transition-transform duration-500">{product.emoji}</span>
            <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-xl shadow-lg text-xs font-bold text-amber-600 flex items-center gap-1">
              <i className="bi bi-arrow-repeat"></i>
              Precio Variable
            </div>
          </div>

          <div className="p-8 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-green-800 mb-3">{product.name}</h3>
            <p className="text-gray-600 mb-5 leading-relaxed">{product.description}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {product.characteristics.map((char, i) => (
                <span key={i} className="text-sm bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-100">{char}</span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-gray-100">
              <span className="text-sm bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full font-medium flex items-center gap-1">
                <i className="bi bi-calendar3"></i>
                {product.season}
              </span>
              <a
                href="https://wa.me/573242030867?text=Hola, me interesa conocer el precio actual del mango de Dilasa"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto bg-green-700 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-green-800 flex items-center gap-2 transition-all"
              >
                <i className="bi bi-whatsapp"></i>
                Consultar precio
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <i className="bi bi-info-circle-fill text-2xl text-amber-600"></i>
            </div>
            <div>
              <h4 className="font-bold text-amber-900 mb-2">Precios Variables Según Disponibilidad</h4>
              <p className="text-sm text-amber-800 leading-relaxed mb-3">
                El precio de nuestras canastas de mango de Dilasa varía según la disponibilidad, calidad, temporada y demanda del mercado. No tenemos precios fijos publicados.
              </p>
              <p className="text-sm text-amber-800 leading-relaxed">
                <strong>¿Cómo conocer el precio actual?</strong> Contáctanos directamente por WhatsApp al
                <a href="https://wa.me/573242030867" target="_blank" rel="noopener noreferrer" className="text-green-700 font-bold hover:underline mx-1">
                  +57 324 203 0867
                </a>
                y con gusto te informaremos el precio del día.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const benefits = [
    { icon: "bi-patch-check-fill", title: "Cultivo Cuidado", description: "Fertilizantes orgánicos, insecticidas y fungicidas, respetando la naturaleza y tu salud.", color: "bg-green-500" },
    { icon: "bi-truck", title: "Entrega Fresca", description: "Del campo a tu mesa en tiempo récord.", color: "bg-blue-500" },
    { icon: "bi-cash-stack", title: "Precios Justos", description: "Sin intermediarios, los mejores precios del mercado.", color: "bg-amber-500" },
    { icon: "bi-trophy-fill", title: "Calidad Garantizada", description: "Riguroso proceso de selección en cada mango.", color: "bg-rose-500" },
    { icon: "bi-globe-americas", title: "Comercio Responsable", description: "Prácticas agrícolas sostenibles y bienestar comunitario.", color: "bg-teal-500" },
    { icon: "bi-box-seam-fill", title: "Mayor y Detal", description: "Atendemos pedidos pequeños y grandes volúmenes.", color: "bg-purple-500" }
  ];

  return (
    <section id="beneficios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-amber-600 font-semibold text-sm uppercase tracking-wider bg-amber-50 px-4 py-1.5 rounded-full">
            <i className="bi bi-star-fill"></i>
            ¿Por Qué Elegirnos?
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mt-4 mb-4">Nuestros Beneficios</h2>
          <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200 text-center group hover:-translate-y-1">
              <div className={`w-16 h-16 ${benefit.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                <i className={`bi ${benefit.icon} text-white text-2xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-green-800 mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ onLogin }: { onLogin: () => void }) {
  return (
    <footer className="bg-green-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={LOGO_URL} alt="Logo AsoManPesc" className="w-16 h-16 rounded-full object-cover shadow-lg ring-2 ring-amber-400" />
              <div>
                <h3 className="text-xl font-bold">AsoManPesc</h3>
                <p className="text-amber-400 text-xs">Asociación de Productores de Mango de Pescadero</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed max-w-md mb-4">
              Somos una asociación comprometida con llevar los mejores mangos frescos 
              del campo a tu mesa. Calidad, frescura y sabor en cada fruta.
            </p>
            <button onClick={onLogin} className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-xl font-medium transition-colors flex items-center gap-2">
              <i className="bi bi-box-arrow-in-right"></i>
              Acceder al Sistema
            </button>
          </div>

          <div>
            <h4 className="font-bold text-amber-400 mb-4 flex items-center gap-2">
              <i className="bi bi-link-45deg"></i> Enlaces Rápidos
            </h4>
            <ul className="space-y-2">
              <li><a href="#inicio" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><i className="bi bi-chevron-right text-xs"></i>Inicio</a></li>
              <li><a href="#trabajo" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><i className="bi bi-chevron-right text-xs"></i>Nuestro trabajo</a></li>
              <li><a href="#galeria" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><i className="bi bi-chevron-right text-xs"></i>Galería</a></li>
              <li><a href="#nosotros" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><i className="bi bi-chevron-right text-xs"></i>Nosotros</a></li>
              <li><a href="#productos" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><i className="bi bi-chevron-right text-xs"></i>Productos</a></li>
              <li><a href="#beneficios" className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"><i className="bi bi-chevron-right text-xs"></i>Beneficios</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-amber-400 mb-4 flex items-center gap-2">
              <i className="bi bi-telephone-fill"></i> Contacto
            </h4>
            <ul className="space-y-3">
              <li className="text-gray-300 flex items-center gap-2">
                <i className="bi bi-whatsapp text-green-400"></i>
                +57 324 203 0867
              </li>
              <li className="text-gray-300 flex items-center gap-2">
                <i className="bi bi-envelope-fill text-amber-400"></i>
                ventas@asomanpesc.com
              </li>
              <li className="text-gray-300 flex items-center gap-2">
                <i className="bi bi-geo-alt-fill text-rose-400"></i>
                Mercado Central, Local 45-46
              </li>
              <li className="text-gray-300 flex items-center gap-2">
                <i className="bi bi-clock-fill text-blue-400"></i>
                Lun-Sáb 6AM-5PM
              </li>
            </ul>
            <RedesSociales className="mt-4" />
          </div>
        </div>

        <div className="border-t border-green-700 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 AsoManPesc - Asociación de Productores de Mango de Pescadero. Todos los derechos reservados.
          </p>
          <p className="mt-2">
            <button onClick={abrirPrivacidad} className="text-gray-300 hover:text-white text-sm underline underline-offset-2">
              <i className="bi bi-shield-check me-1"></i>Política de privacidad
            </button>
          </p>
          <p className="text-gray-500 text-xs mt-2 flex items-center justify-center gap-2">
            <i className="bi bi-heart-fill text-rose-500"></i>
            Hecho con amor por nuestros asociados
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage({ onLogin }: LandingPageProps) {
  return (
    <div className="min-h-screen font-sans">
      <Navbar onLogin={onLogin} />
      <Hero onLogin={onLogin} />
      <Gallery />
      <GaleriaTrabajo />
      <About />
      <MisionVision />
      <Products />
      <Benefits />
      <ContactoSection />
      <PoliticaPrivacidad />
      <Footer onLogin={onLogin} />
    </div>
  );
}
