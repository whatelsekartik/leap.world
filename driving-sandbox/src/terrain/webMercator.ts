import type { Vec3 } from '../core/vec';

/**
 * Spherical Web Mercator (EPSG:3857) helpers, float64 throughout.
 * Tile (z, x, y) uses the XYZ scheme: y = 0 at the north edge.
 */
export const EARTH_RADIUS = 6378137;
export const ORIGIN_SHIFT = Math.PI * EARTH_RADIUS;

export interface Merc {
  x: number;
  y: number;
}

export function lonLatToMerc(lon: number, lat: number): Merc {
  const clampedLat = Math.max(-85.05112878, Math.min(85.05112878, lat));
  return {
    x: (lon * Math.PI / 180) * EARTH_RADIUS,
    y: EARTH_RADIUS * Math.log(Math.tan(Math.PI / 4 + (clampedLat * Math.PI) / 360)),
  };
}

export function mercToLonLat(m: Merc): { lon: number; lat: number } {
  return {
    lon: (m.x / EARTH_RADIUS) * (180 / Math.PI),
    lat: (2 * Math.atan(Math.exp(m.y / EARTH_RADIUS)) - Math.PI / 2) * (180 / Math.PI),
  };
}

/** Side length of one tile in metres (tiles are square in Mercator space). */
export function tileSizeMeters(z: number): number {
  return (2 * ORIGIN_SHIFT) / 2 ** z;
}

export interface TileBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export function tileBounds(z: number, x: number, y: number): TileBounds {
  const s = tileSizeMeters(z);
  const minX = -ORIGIN_SHIFT + x * s;
  const maxY = ORIGIN_SHIFT - y * s;
  return { minX, maxX: minX + s, minY: maxY - s, maxY };
}

/** Fractional tile coordinates containing a Mercator point. */
export function mercToTileFloat(z: number, m: Merc): { x: number; y: number } {
  const s = tileSizeMeters(z);
  return { x: (m.x + ORIGIN_SHIFT) / s, y: (ORIGIN_SHIFT - m.y) / s };
}

export function wrapTileX(x: number, z: number): number {
  const n = 2 ** z;
  return ((x % n) + n) % n;
}

/**
 * World-space convention used by the whole sandbox (Three.js is y-up):
 *   world.x = Mercator x (east), world.z = -Mercator y (north is -z), world.y = height.
 * So the car's forward (+z) points south, and a chunk's row 0 is its northern edge.
 */
export function mercToWorld(m: Merc, height = 0): Vec3 {
  return { x: m.x, y: height, z: -m.y };
}

export function worldToMerc(p: Vec3): Merc {
  return { x: p.x, y: -p.z };
}
