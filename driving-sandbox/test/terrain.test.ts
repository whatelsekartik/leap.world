import { describe, expect, it } from 'vitest';
import { lonLatToMerc, mercToLonLat, mercToTileFloat, tileBounds, tileSizeMeters, ORIGIN_SHIFT } from '../src/terrain/webMercator';
import { decodeMapboxTerrainRgb, decodeRgbaToHeights, decodeTerrarium } from '../src/terrain/decode';
import { buildChunkGrid, buildMosaic, heightAtChunkLocal, type TileHeights } from '../src/terrain/grid';

describe('web mercator', () => {
  it('round-trips lon/lat (Pune)', () => {
    const m = lonLatToMerc(73.8567, 18.5204);
    const ll = mercToLonLat(m);
    expect(ll.lon).toBeCloseTo(73.8567, 9);
    expect(ll.lat).toBeCloseTo(18.5204, 9);
  });

  it('places the origin and tile extents correctly', () => {
    const o = lonLatToMerc(0, 0);
    expect(Math.abs(o.x)).toBeLessThan(1e-6);
    expect(Math.abs(o.y)).toBeLessThan(1e-6);
    expect(tileSizeMeters(0)).toBeCloseTo(2 * ORIGIN_SHIFT, 3);
    const b = tileBounds(1, 0, 0); // north-west quadrant
    expect(b.minX).toBeCloseTo(-ORIGIN_SHIFT, 3);
    expect(b.maxY).toBeCloseTo(ORIGIN_SHIFT, 3);
    expect(b.maxX).toBeCloseTo(0, 3);
    expect(b.minY).toBeCloseTo(0, 3);
  });

  it('maps a point into the tile that contains it', () => {
    const m = lonLatToMerc(73.8567, 18.5204);
    const t = mercToTileFloat(14, m);
    const x = Math.floor(t.x);
    const y = Math.floor(t.y);
    const b = tileBounds(14, x, y);
    expect(m.x).toBeGreaterThanOrEqual(b.minX);
    expect(m.x).toBeLessThanOrEqual(b.maxX);
    expect(m.y).toBeGreaterThanOrEqual(b.minY);
    expect(m.y).toBeLessThanOrEqual(b.maxY);
  });
});

describe('elevation decoders', () => {
  it('decodes Terrarium', () => {
    expect(decodeTerrarium(128, 0, 0)).toBeCloseTo(0, 6);
    expect(decodeTerrarium(128, 200, 128)).toBeCloseTo(200.5, 6);
    expect(decodeTerrarium(130, 0, 0)).toBeCloseTo(512, 6);
  });

  it('decodes Mapbox Terrain-RGB', () => {
    expect(decodeMapboxTerrainRgb(0, 0, 0)).toBeCloseTo(-10000, 6);
    expect(decodeMapboxTerrainRgb(1, 134, 160)).toBeCloseTo(-10000 + (65536 + 134 * 256 + 160) * 0.1, 6);
  });

  it('decodes an RGBA buffer pixel by pixel', () => {
    const rgba = new Uint8Array([128, 0, 0, 255, 129, 0, 0, 255]);
    const h = decodeRgbaToHeights(rgba, 'terrarium');
    expect(Array.from(h)).toEqual([0, 256]);
  });
});

/** Synthetic world: height is an analytic function of Mercator metres. */
function analytic(x: number, y: number): number {
  return 100 * Math.sin((2 * Math.PI * x) / 2000) + 60 * Math.cos((2 * Math.PI * y) / 1300) + 0.01 * x;
}

/** Make a tile by sampling the analytic function at pixel centres. */
function makeTile(z: number, x: number, y: number, T: number): TileHeights {
  const b = tileBounds(z, x, y);
  const s = (b.maxX - b.minX) / T;
  const data = new Float32Array(T * T);
  for (let py = 0; py < T; py++) {
    for (let px = 0; px < T; px++) {
      data[py * T + px] = analytic(b.minX + (px + 0.5) * s, b.maxY - (py + 0.5) * s);
    }
  }
  return { size: T, data };
}

function chunkFor(z: number, x: number, y: number, T: number, N: number) {
  const hood: TileHeights[] = [];
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) hood.push(makeTile(z, x + dx, y + dy, T));
  return buildChunkGrid(buildMosaic(hood), N, tileSizeMeters(z));
}

describe('chunk height grid', () => {
  // Use a tile near Pune at a realistic zoom.
  const m = lonLatToMerc(73.8567, 18.5204);
  const z = 14;
  const f = mercToTileFloat(z, m);
  const tx = Math.floor(f.x);
  const ty = Math.floor(f.y);
  const T = 64; // small tiles keep the test fast; the production path uses 256/512 px
  const N = 33;

  it('matches the analytic surface at its vertices', () => {
    const grid = chunkFor(z, tx, ty, T, N);
    const b = tileBounds(z, tx, ty);
    const step = (b.maxX - b.minX) / (N - 1);
    let maxErr = 0;
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const x = b.minX + c * step;
        const y = b.maxY - r * step;
        maxErr = Math.max(maxErr, Math.abs(grid.heights[r * N + c] - analytic(x, y)));
      }
    }
    expect(maxErr).toBeLessThan(0.5); // metres; bilinear error on a 64px tile
  });

  it('agrees exactly across the shared edge of adjacent chunks (no seams)', () => {
    const a = chunkFor(z, tx, ty, T, N);
    const bChunk = chunkFor(z, tx + 1, ty, T, N);
    for (let r = 0; r < N; r++) {
      const east = a.heights[r * N + (N - 1)];
      const west = bChunk.heights[r * N + 0];
      expect(Math.abs(east - west)).toBeLessThan(1e-3);
    }
  });

  it('agrees across the north/south seam too', () => {
    const a = chunkFor(z, tx, ty, T, N);
    const south = chunkFor(z, tx, ty + 1, T, N);
    for (let c = 0; c < N; c++) {
      expect(Math.abs(a.heights[(N - 1) * N + c] - south.heights[c])).toBeLessThan(1e-3);
    }
  });

  it('interpolates heights at arbitrary chunk-local points', () => {
    const grid = chunkFor(z, tx, ty, T, N);
    const b = tileBounds(z, tx, ty);
    const half = grid.sizeMeters / 2;
    const cx = (b.minX + b.maxX) / 2;
    const cy = (b.minY + b.maxY) / 2;
    const local = { x: 0.31 * grid.sizeMeters - half, z: 0.77 * grid.sizeMeters - half };
    const worldX = cx + local.x;
    const worldY = cy - local.z; // z is south, y is north
    // Bilinear error on a 64 px tile over this surface (steep, ~100 m amplitude) is
    // roughly 0.7 m. The bound is set to that measured limit, not to a hopeful value.
    expect(Math.abs(heightAtChunkLocal(grid, local.x, local.z) - analytic(worldX, worldY))).toBeLessThan(1.0);
  });

  it('rejects malformed mosaics', () => {
    expect(() => buildMosaic([])).toThrow();
  });
});
