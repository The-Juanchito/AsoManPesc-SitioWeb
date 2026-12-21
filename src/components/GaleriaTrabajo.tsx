import { useCallback, useEffect, useState } from 'react';
import { GALERIA, ItemGaleria } from '../data/galeria';
import RedesSociales from './RedesSociales';

type Filtro = 'todo' | 'foto' | 'video';
const esVideo = (i: ItemGaleria) => i.tipo !== 'foto';
const miniatura = (i: ItemGaleria) =>
  i.tipo === 'foto' ? i.src : i.tipo === 'youtube' ? `https://img.youtube.com/vi/${i.id}/hqdefault.jpg` : i.poster;

export default function GaleriaTrabajo() {
  const [filtro, setFiltro] = useState<Filtro>('todo');
  const [abierto, setAbierto] = useState<number | null>(null);

  const fotos = GALERIA.filter(i => !esVideo(i)).length;
  const videos = GALERIA.length - fotos;
  const lista = GALERIA.filter(i => filtro === 'todo' || (filtro === 'video' ? esVideo(i) : !esVideo(i)));

  const mover = useCallback((d: number) => {
    setAbierto(a => (a === null ? a : (a + d + lista.length) % lista.length));
  }, [lista.length]);

  useEffect(() => {
    if (abierto === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAbierto(null);
      if (e.key === 'ArrowRight') mover(1);
      if (e.key === 'ArrowLeft') mover(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [abierto, mover]);

  const actual = abierto !== null ? lista[abierto] : null;
  const tabs: { id: Filtro; label: string; icon: string; n: number }[] = [
    { id: 'todo', label: 'Todo', icon: 'bi-grid-fill', n: GALERIA.length },
    { id: 'foto', label: 'Fotos', icon: 'bi-image-fill', n: fotos },
    { id: 'video', label: 'Videos', icon: 'bi-play-circle-fill', n: videos },
  ];

  return (
    <section id="trabajo" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-green-700 font-semibold text-sm uppercase tracking-wider bg-green-50 px-4 py-1.5 rounded-full">
            <i className="bi bi-camera-reels-fill"></i>
            Nuestro trabajo
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mt-4 mb-4">Lo que hemos hecho en el campo</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Fotos y videos de nuestros jóvenes y productores en acción, y de las obras que mejoran el camino del mango de Pescadero.
          </p>
          <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="flex justify-center gap-2 mb-8 flex-wrap" role="tablist">
          {tabs.map(t => (
            <button key={t.id} role="tab" aria-selected={filtro === t.id} onClick={() => setFiltro(t.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition-all border ${
                filtro === t.id ? 'bg-green-700 text-white border-green-700 shadow-md' : 'bg-white text-green-800 border-green-200 hover:bg-green-50'
              }`}>
              <i className={`bi ${t.icon}`}></i>{t.label}
              <span className={`text-xs px-1.5 rounded-full ${filtro === t.id ? 'bg-white/25' : 'bg-green-100 text-green-700'}`}>{t.n}</span>
            </button>
          ))}
        </div>

        {lista.length === 0 ? (
          <div className="text-center py-14 border-2 border-dashed border-green-200 rounded-2xl text-gray-500">
            <i className="bi bi-camera-video text-4xl text-green-600"></i>
            <p className="mt-3 font-medium text-green-900">Pronto subiremos videos y testimonios.</p>
            <p className="text-sm">Vuelve a visitarnos.</p>
          </div>
        ) : (
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4">
            {lista.map((item, i) => (
              <button key={`${item.titulo}-${i}`} onClick={() => setAbierto(i)}
                className="group relative block w-full mb-3 sm:mb-4 overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow break-inside-avoid bg-green-50 text-left"
                aria-label={`Ver ${item.titulo}`}>
                {miniatura(item) ? (
                  <img src={miniatura(item)} alt={item.titulo} loading="lazy" className="w-full h-auto block group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className={`aspect-video flex items-center justify-center ${item.tipo === 'facebook' ? 'bg-gradient-to-br from-[#1877F2] to-[#0b4fb3]' : 'bg-gradient-to-br from-green-700 to-green-900'}`}>
                    {item.tipo === 'facebook' && <i className="bi bi-facebook text-white/30 text-7xl"></i>}
                  </div>
                )}
                {esVideo(item) && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-white/90 text-green-700 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <i className="bi bi-play-fill text-3xl ml-0.5"></i>
                    </span>
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 p-3 pt-10 bg-gradient-to-t from-black/75 to-transparent text-white">
                  <span className="block text-sm font-semibold leading-tight">{item.titulo}</span>
                  {item.autor && <span className="block text-xs text-white/80 mt-0.5"><i className="bi bi-person-fill me-1"></i>{item.autor}</span>}
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <p className="text-gray-600 mb-3 text-sm">Síguenos para ver más videos y novedades:</p>
          <RedesSociales conTexto className="justify-center" />
        </div>
      </div>

      {actual && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={() => setAbierto(null)} role="dialog" aria-modal="true" aria-label={actual.titulo}>
          <button onClick={() => setAbierto(null)} aria-label="Cerrar" className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center">
            <i className="bi bi-x-lg text-xl"></i>
          </button>
          {lista.length > 1 && (
            <>
              <button onClick={e => { e.stopPropagation(); mover(-1); }} aria-label="Anterior" className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center">
                <i className="bi bi-chevron-left text-xl"></i>
              </button>
              <button onClick={e => { e.stopPropagation(); mover(1); }} aria-label="Siguiente" className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center">
                <i className="bi bi-chevron-right text-xl"></i>
              </button>
            </>
          )}
          <figure className="max-w-5xl w-full max-h-full flex flex-col items-center" onClick={e => e.stopPropagation()}>
            {actual.tipo === 'foto' && <img src={actual.src} alt={actual.titulo} className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain" />}
            {actual.tipo === 'youtube' && (
              <iframe key={actual.id} className="w-full aspect-video max-h-[75vh] rounded-xl" src={`https://www.youtube-nocookie.com/embed/${actual.id}?autoplay=1&rel=0`}
                title={actual.titulo} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen></iframe>
            )}
            {actual.tipo === 'facebook' && (
              <iframe key={actual.url} className="w-full aspect-video max-h-[75vh] rounded-xl bg-black border-0"
                src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(actual.url)}&show_text=false&autoplay=true&width=960`}
                title={actual.titulo} allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen" allowFullScreen></iframe>
            )}
            {actual.tipo === 'video' && <video key={actual.src} src={actual.src} poster={actual.poster} controls autoPlay playsInline className="max-h-[75vh] max-w-full rounded-xl bg-black"></video>}
            <figcaption className="text-center text-white mt-4 px-2">
              <p className="font-bold text-lg">{actual.titulo}</p>
              {actual.detalle && <p className="text-white/80 text-sm mt-1">{actual.detalle}</p>}
              {actual.autor && <p className="text-amber-300 text-sm mt-1"><i className="bi bi-chat-quote-fill me-1"></i>{actual.autor}</p>}
              <p className="text-white/50 text-xs mt-2">{(abierto ?? 0) + 1} / {lista.length}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
