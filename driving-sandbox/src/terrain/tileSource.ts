import { encodeTerrarium, type TerrainEncoding } from './decode';
import { tileBounds } from './webMercator';

/**
 * Supplies raw RGBA8 elevation tiles. `fetchTile` returns square tile pixels as
 * 4 bytes per pixel, row 0 = north, already decoded from PNG if needed. The
 * `encoding` tells the builder how to turn RGB into metres.
 */
export interface TileSource {
  readonly encoding: TerrainEncoding;
  fetchTile(z: number, x: number, y: number, signal?: AbortSignal): Promise<ArrayBuffer>;
}

/**
 * Procedural test terrain in metres, as a function of Web Mercator metres.
 * Deliberately has no large linear term: at Mercator scale (x around 8e6 m) that
 * would add tens of kilometres of height.
 */
export function syntheticTerrain(mercX: number, mercY: number): number {
  return 18 * Math.sin(mercX / 160) + 12 * Math.cos(mercY / 230);
}

/** Offline tile source for dev and tests. Generates Terrarium-encoded tiles on demand. */
export class SyntheticTileSource implements TileSource {
  readonly encoding: TerrainEncoding = 'terrarium';

  constructor(
    private readonly tilePx = 256,
    private readonly fn: (mercX: number, mercY: number) => number = syntheticTerrain,
  ) {}

  async fetchTile(z: number, x: number, y: number): Promise<ArrayBuffer> {
    const T = this.tilePx;
    const b = tileBounds(z, x, y);
    const s = (b.maxX - b.minX) / T;
    const out = new Uint8Array(T * T * 4);
    for (let py = 0; py < T; py++) {
      for (let px = 0; px < T; px++) {
        const h = this.fn(b.minX + (px + 0.5) * s, b.maxY - (py + 0.5) * s);
        const [r, g, bl] = encodeTerrarium(h);
        const o = (py * T + px) * 4;
        out[o] = r;
        out[o + 1] = g;
        out[o + 2] = bl;
        out[o + 3] = 255;
      }
    }
    return out.buffer as ArrayBuffer;
  }
}

/**
 * HTTP tile source for live runs. `urlTemplate` uses {z} {x} {y}. Responses are
 * PNG and go through `decodeImage` (browser: `decodePngBrowser`) to RGBA bytes.
 * Check the provider's licence and attribution before using a public endpoint.
 */
export class HttpTileSource implements TileSource {
  constructor(
    private readonly urlTemplate: string,
    readonly encoding: TerrainEncoding,
    private readonly decodeImage: (bytes: ArrayBuffer) => Promise<ArrayBuffer>,
  ) {}

  async fetchTile(z: number, x: number, y: number, signal?: AbortSignal): Promise<ArrayBuffer> {
    const url = this.urlTemplate
      .replace('{z}', String(z))
      .replace('{x}', String(x))
      .replace('{y}', String(y));
    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error(`tile ${z}/${x}/${y}: HTTP ${res.status}`);
    return this.decodeImage(await res.arrayBuffer());
  }
}

/**
 * Browser PNG to RGBA8. Colour conversion and premultiplication are turned off:
 * elevation values live in the raw RGB bytes, so any colour management corrupts them.
 */
export async function decodePngBrowser(bytes: ArrayBuffer): Promise<ArrayBuffer> {
  const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }), {
    colorSpaceConversion: 'none',
    premultiplyAlpha: 'none',
  });
  const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('2d context unavailable for PNG decode');
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();
  const px = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  return px.buffer.slice(px.byteOffset, px.byteOffset + px.byteLength) as ArrayBuffer;
}
