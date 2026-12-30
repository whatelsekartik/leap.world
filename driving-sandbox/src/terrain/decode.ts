/**
 * Elevation RGB decoders. Inputs are 8-bit RGB(A) bytes from a PNG tile.
 * Metres out. Both formulas are the published encodings; check the provider's
 * docs if you swap sources.
 */
export type TerrainEncoding = 'terrarium' | 'mapbox-terrain-rgb';

/** Terrarium (AWS Terrain Tiles): h = R*256 + G + B/256 - 32768 */
export function decodeTerrarium(r: number, g: number, b: number): number {
  return r * 256 + g + b / 256 - 32768;
}

/** Mapbox Terrain-RGB: h = -10000 + (R*65536 + G*256 + B) * 0.1 */
export function decodeMapboxTerrainRgb(r: number, g: number, b: number): number {
  return -10000 + (r * 65536 + g * 256 + b) * 0.1;
}

/** Decode an RGBA byte buffer (4 bytes per pixel) into one height per pixel. */
export function decodeRgbaToHeights(rgba: Uint8Array | Uint8ClampedArray, encoding: TerrainEncoding): Float32Array {
  const n = rgba.length / 4;
  const out = new Float32Array(n);
  const fn = encoding === 'terrarium' ? decodeTerrarium : decodeMapboxTerrainRgb;
  for (let i = 0, o = 0; i < n; i++, o += 4) {
    out[i] = fn(rgba[o], rgba[o + 1], rgba[o + 2]);
  }
  return out;
}

/**
 * Inverse of decodeTerrarium, quantised to 1/256 m (the format's own resolution).
 * Returns [R, G, B] bytes.
 */
export function encodeTerrarium(h: number): [number, number, number] {
  const t = Math.min(Math.max(Math.round((h + 32768) * 256), 0), 0xffffff);
  return [Math.floor(t / 65536), Math.floor(t / 256) % 256, t % 256];
}
