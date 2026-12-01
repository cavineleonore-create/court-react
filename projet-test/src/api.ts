// En ligne (et avec `netlify dev`), l'API tourne sur le même site, sous /api.
// Pour utiliser l'ancien json-server en local : VITE_API_URL=http://localhost:3001 npm run dev
export const API_BASE_URL: string = import.meta.env.VITE_API_URL ?? "/api";
