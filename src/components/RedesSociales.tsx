import { REDES_LISTA } from '../data/redes';

// Botones redondos hacia las redes de la asociación (solo los que tengan enlace).
export default function RedesSociales({ conTexto = false, className = '' }: { conTexto?: boolean; className?: string }) {
  if (REDES_LISTA.length === 0) return null;
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {REDES_LISTA.map(r => (
        <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`AsoManPesc en ${r.label}`} title={r.label}
          className={`${r.color} text-white ${conTexto ? 'px-4 h-10 gap-2' : 'w-10 h-10'} rounded-full inline-flex items-center justify-center font-semibold text-sm shadow hover:scale-105 hover:shadow-lg transition-all`}>
          <i className={`bi ${r.icon} text-lg`}></i>
          {conTexto && <span>{r.label}</span>}
        </a>
      ))}
    </div>
  );
}
