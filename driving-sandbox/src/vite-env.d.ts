/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_TERRAIN_SOURCE?: string;
  readonly VITE_TERRAIN_URL?: string;
  readonly VITE_TERRAIN_ENCODING?: string;
  readonly VITE_MAPBOX_TOKEN?: string;
  readonly VITE_PMTILES_URL?: string;
  readonly VITE_RELAY_URL?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
