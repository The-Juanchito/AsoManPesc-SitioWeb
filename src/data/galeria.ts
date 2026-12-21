// ============================================================
//  GALERÍA "NUESTRO TRABAJO"  (fotos, videos y testimonios)
//  Para agregar algo nuevo, copia una línea y cámbiale los datos.
//
//  FOTO:   { tipo: 'foto', src: '/galeria/mi-foto.jpg', titulo: '...', detalle: '...' }
//          -> guarda la imagen en la carpeta  public/galeria/
//  VIDEO de YouTube (recomendado, no pesa en la página):
//          { tipo: 'youtube', id: 'dQw4w9WgXcQ', titulo: '...', detalle: '...' }
//          -> "id" es lo que va después de  watch?v=  en el enlace
//  VIDEO de Facebook (debe ser PÚBLICO; pega el enlace completo del video):
//          { tipo: 'facebook', url: 'https://www.facebook.com/tupagina/videos/123456789', titulo: '...' }
//  VIDEO propio (.mp4 corto, máx. ~20 MB):
//          { tipo: 'video', src: '/galeria/mi-video.mp4', poster: '/galeria/portada.jpg', titulo: '...' }
//  Opcional en cualquiera: autor: 'Nombre de quien da el testimonio'
// ============================================================

export type ItemGaleria =
  | { tipo: 'foto'; src: string; titulo: string; detalle?: string; autor?: string }
  | { tipo: 'youtube'; id: string; titulo: string; detalle?: string; autor?: string }
  | { tipo: 'facebook'; url: string; poster?: string; titulo: string; detalle?: string; autor?: string }
  | { tipo: 'video'; src: string; poster?: string; titulo: string; detalle?: string; autor?: string };

export const GALERIA: ItemGaleria[] = [
  { tipo: 'foto', src: '/galeria/obra-04.jpg', titulo: 'Maquinaria abriendo camino', detalle: 'La máquina adecúa la vía que comunica las fincas de la vereda.' },
  { tipo: 'foto', src: '/galeria/obra-05.jpg', titulo: 'Avance en el monte', detalle: 'Se despeja la maleza para que el camino quede transitable.' },
  { tipo: 'foto', src: '/galeria/obra-01.jpg', titulo: 'Camino ya nivelado', detalle: 'Así queda la vía después del paso de la maquinaria.' },
  { tipo: 'foto', src: '/galeria/obra-10.jpg', titulo: 'Entrada a la finca', detalle: 'Se mejora el acceso para sacar la fruta con mayor facilidad.' },
  { tipo: 'foto', src: '/galeria/obra-02.jpg', titulo: 'Vía lista para el transporte', detalle: 'Un camino firme ayuda a sacar el mango sin maltratarlo.' },
  { tipo: 'foto', src: '/galeria/obra-08.jpg', titulo: 'Trabajo en equipo', detalle: 'Operario y comunidad trabajando juntos por la vereda.' },
  { tipo: 'foto', src: '/galeria/obra-11.jpg', titulo: 'Camino terminado', detalle: 'Tramo ya afirmado, listo para el paso de vehículos.' },
  { tipo: 'foto', src: '/galeria/obra-06.jpg', titulo: 'Despeje de vegetación', detalle: 'Se abre espacio para ampliar la vía.' },
  { tipo: 'foto', src: '/galeria/obra-03.jpg', titulo: 'Nivelación del terreno', detalle: 'La cuchilla deja el piso parejo.' },
  { tipo: 'foto', src: '/galeria/obra-07.jpg', titulo: 'Subiendo la ladera', detalle: 'Trabajo en tramo de pendiente.' },
  { tipo: 'foto', src: '/galeria/obra-09.jpg', titulo: 'Nuevo trazado', detalle: 'El camino queda más amplio y seguro.' },

  // ↓↓ Agrega aquí fotos y videos de jóvenes en producción y testimonios ↓↓
  // { tipo: 'youtube', id: 'XXXXXXXXXXX', titulo: 'Jóvenes en la cosecha', detalle: 'Testimonio de ...' },
  // { tipo: 'foto', src: '/galeria/jovenes-01.jpg', titulo: 'Jóvenes en producción', autor: 'Nombre' },
];
