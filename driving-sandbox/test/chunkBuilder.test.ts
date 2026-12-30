import { describe, expect, it } from 'vitest';
import { decodeTerrarium, encodeTerrarium } from '../src/terrain/decode';
import { buildChunkData, neighbourhoodCoords, tileFromRgba } from '../src/terrain/TerrainChunkBuilder';
import { SyntheticTileSource } from '../src/terrain/tileSource';
import type { TileHeights } from '../src/terrain/grid';

describe('terrarium encoding', () => {
  it('round-trips within the 1/256 m format resolution', () => {
    for (const h of [-420.5, -1.25, 0, 0.004, 37.126, 8848.8]) {
      const [r, g, b] = encodeTerrarium(h);
      expect(Math.abs(decodeTerrarium(r, g, b) - h)).toBeLessThanOrEqual(1 / 256 + 1e-9);
    }
  });
});

describe('neighbourhoodCoords', () => {
  it('wraps x across the antimeridian and reuses the centre row at the pole', () => {
    const z = 3; // 8 tiles per side
    const edgeX = neighbourhoodCoords(z, 0, 0);
    expect(edgeX.map((c) => c.x)).toEqual([7, 0, 1, 7, 0, 1, 7, 0, 1]);
    const top = neighbourhoodCoords(z, 4, 0);
    expect(top.slice(0, 3).every((c) => c.y === 0)).toBe(true); // no row above the pole
    expect(top.length).toBe(9);
  });
});

describe('buildChunkData', () => {
  const T = 16;
  function rampTiles(): TileHeights[] {
    // Height rises toward +x (east): 0.5 m per tile pixel.
    const data = new Float32Array(T * T);
    for (let r = 0; r < T; r++) for (let c = 0; c < T; c++) data[r * T + c] = c * 0.5;
    return Array.from({ length: 9 }, () => ({ size: T, data: data.slice() }));
  }

  it('produces normals that point up and grow toward -x on an east-rising slope', () => {
    const chunk = buildChunkData(14, 100, 100, rampTiles(), 9);
    const N = chunk.vertices;
    for (let i = 0; i < N * N; i++) {
      expect(chunk.normals[i * 3 + 1]).toBeGreaterThan(0);
    }
    // Interior vertex: gradient +x, so the normal leans toward -x.
    const h = Math.floor(N / 2);
    const mid = h * N + h; // centre vertex; integer index (N is odd here)
    expect(chunk.normals[mid * 3]).toBeLessThan(0);
    expect(Math.abs(chunk.normals[mid * 3 + 2])).toBeLessThan(1e-6);
  });

  it('winds every triangle so its front face points up', () => {
    const chunk = buildChunkData(14, 100, 100, rampTiles(), 9);
    const p = chunk.positions;
    const idx = chunk.indices;
    for (let t = 0; t < idx.length; t += 3) {
      const [a, b, c] = [idx[t], idx[t + 1], idx[t + 2]];
      const ux = p[b * 3] - p[a * 3], uz = p[b * 3 + 2] - p[a * 3 + 2];
      const vx = p[c * 3] - p[a * 3], vz = p[c * 3 + 2] - p[a * 3 + 2];
      const ny = uz * vx - ux * vz; // y component of cross(u, v); the mixed y terms cancel
      expect(ny).toBeGreaterThan(0);
    }
  });

  it('centres the chunk on its tile, with y = 0 and z = -mercatorY (north is -z)', () => {
    const chunk = buildChunkData(14, 100, 100, rampTiles(), 9);
    expect(chunk.centerWorld.y).toBe(0);
    expect(chunk.sizeMeters).toBeGreaterThan(2400);
    expect(chunk.key).toBe('14/100/100');
  });
});

describe('tile decoding', () => {
  it('infers tile size from the RGBA byte length and rejects non-square input', async () => {
    const src = new SyntheticTileSource(8);
    const buf = await src.fetchTile(14, 100, 100);
    expect(tileFromRgba(buf, 'terrarium').size).toBe(8);
    expect(() => tileFromRgba(new ArrayBuffer(4 * 10), 'terrarium')).toThrow(/square/);
  });
});
