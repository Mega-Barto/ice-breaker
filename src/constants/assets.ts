/** Rutas públicas respetando `base` de Vite (p. ej. `/ice-breaker/`). */
const base = import.meta.env.BASE_URL;

export const FAVICON_SRC = `${base}favicon.svg`;

export const PARALLAX_BG = `${base}assets/parallax/bg.png`;
export const PARALLAX_FAR = `${base}assets/parallax/far-buildings.png`;
export const PARALLAX_BUILDINGS = `${base}assets/parallax/buildings.png`;
export const PARALLAX_FOREGROUND = `${base}assets/parallax/foreground.png`;
