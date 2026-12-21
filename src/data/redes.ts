// Redes sociales de AsoManPesc. Pega aquí los enlaces COMPLETOS.
// Si dejas uno vacío (''), su botón no se muestra.
export const REDES = {
  facebook: '',   // ej: 'https://www.facebook.com/asomanpesc'
  youtube: '',    // ej: 'https://www.youtube.com/@asomanpesc'
  instagram: '',  // ej: 'https://www.instagram.com/asomanpesc'
  tiktok: '',     // ej: 'https://www.tiktok.com/@asomanpesc'
};

export const REDES_LISTA = [
  { id: 'facebook', label: 'Facebook', icon: 'bi-facebook', color: 'bg-[#1877F2]', url: REDES.facebook },
  { id: 'youtube', label: 'YouTube', icon: 'bi-youtube', color: 'bg-[#FF0000]', url: REDES.youtube },
  { id: 'instagram', label: 'Instagram', icon: 'bi-instagram', color: 'bg-[#E1306C]', url: REDES.instagram },
  { id: 'tiktok', label: 'TikTok', icon: 'bi-tiktok', color: 'bg-black', url: REDES.tiktok },
].filter(r => r.url);
