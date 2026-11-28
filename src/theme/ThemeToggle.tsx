import { useSyncExternalStore } from 'react';

// Tema claro / oscuro: se guarda la elección y se aplica la clase "dark" en <html>
export type Tema = 'light' | 'dark';
const KEY = 'asomanpesc-tema';

const leer = (): Tema => {
  try { const v = localStorage.getItem(KEY); if (v === 'dark' || v === 'light') return v; } catch { /* sin almacenamiento */ }
  return 'light';
};

let actual: Tema = typeof document !== 'undefined' && document.documentElement.classList.contains('dark') ? 'dark' : leer();
const oyentes = new Set<() => void>();

const aplicar = (t: Tema) => {
  document.documentElement.classList.toggle('dark', t === 'dark');
  document.documentElement.style.colorScheme = t;
  document.documentElement.setAttribute('data-bs-theme', t);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#0b1210' : '#166534');
};
if (typeof document !== 'undefined') aplicar(actual);

export function cambiarTema(t: Tema) {
  actual = t;
  try { localStorage.setItem(KEY, t); } catch { /* sin almacenamiento */ }
  aplicar(t);
  oyentes.forEach(f => f());
}

export function useTema(): Tema {
  return useSyncExternalStore(
    f => { oyentes.add(f); return () => { oyentes.delete(f); }; },
    () => actual,
    () => 'light' as Tema,
  );
}

// Interruptor con sol y luna. "compacto" = solo el botón redondo con un icono.
export default function ThemeToggle({ compacto = false, className = '' }: { compacto?: boolean; className?: string }) {
  const tema = useTema();
  const oscuro = tema === 'dark';
  const alternar = () => cambiarTema(oscuro ? 'light' : 'dark');
  const etiqueta = oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

  if (compacto) {
    return (
      <button type="button" onClick={alternar} aria-label={etiqueta} title={etiqueta}
        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors bg-green-900/70 hover:bg-green-900 text-amber-300 ${className}`}>
        <i className={`bi ${oscuro ? 'bi-sun-fill' : 'bi-moon-stars-fill'} text-lg`}></i>
      </button>
    );
  }

  return (
    <button type="button" role="switch" aria-checked={oscuro} onClick={alternar} aria-label={etiqueta} title={etiqueta}
      className={`relative shrink-0 w-[68px] h-9 rounded-full bg-green-900/80 border border-green-300/30 shadow-inner transition-colors ${className}`}>
      <i className="bi bi-sun-fill absolute left-2.5 top-1/2 -translate-y-1/2 text-amber-300 text-sm"></i>
      <i className="bi bi-moon-stars-fill absolute right-2.5 top-1/2 -translate-y-1/2 text-sky-200 text-sm"></i>
      <span className={`absolute top-1 left-1 w-7 h-7 rounded-full shadow-md flex items-center justify-center transition-transform duration-300 ${oscuro ? 'translate-x-[32px] bg-slate-700 text-sky-200' : 'translate-x-0 bg-amber-300 text-amber-900'}`}>
        <i className={`bi ${oscuro ? 'bi-moon-stars-fill' : 'bi-sun-fill'} text-sm`}></i>
      </span>
    </button>
  );
}
