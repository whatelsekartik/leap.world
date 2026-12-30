import type { Vec3 } from '../core/vec';
import { buildChunkGrid, buildMosaic, type TileHeights } from './grid';
import { decodeRgbaToHeights, type TerrainEncoding } from './decode';
import { tileBounds, tileSizeMeters, wrapTileX } from './webMercator';

/** One streamed terrain chunk: a Web Mercator tile sampled on an N x N vertex grid. */
export interface ChunkData {
  key: string;
  z: number;
  x: number;
  y: number;
  /** Vertices per side (N). Cells per side = N - 1. */
  vertices: number;
  sizeMeters: number;
  /** World centre of the chunk, y = 0 (heights are absolute). */
  centerWorld: Vec3;
  /** Row-major absolute heights, row 0 = north. Shared edges match exactly across chunks. */
  heights: Float32Array;
  /** Render data, local to the chunk centre. Ready to assign to a BufferGeometry. */
  positions: Float32Array;
  normals: Float32Array;
  uvs: Float32Array;
  indices: Uint32Array;
}

/** Physics payload for PhysicsClient.addHeightfield. `heights` is owned by the receiver. */
export interface HeightfieldPayload {
  id: number;
  rows: number;
  cols: number;
  heights: Float32Array;
  /** Physics-local centre. Its y is the local y of world height 0, so heights stay absolute. */
  center: Vec3;
  size: { x: number; z: number };
}

export function chunkKey(z: number, x: number, y: number): string {
  return `${z}/${x}/${y}`;
}

/** RGBA8 tile bytes to a height array in metres. Tile size is inferred from the length. */
export function tileFromRgba(rgba: ArrayBuffer, encoding: TerrainEncoding): TileHeights {
  const px = Math.round(Math.sqrt(rgba.byteLength / 4));
  if (px * px * 4 !== rgba.byteLength) throw new Error(`tile is not square RGBA8 (${rgba.byteLength} bytes)`);
  return { size: px, data: decodeRgbaToHeights(new Uint8Array(rgba), encoding) };
}

/**
 * The 3 x 3 tiles a chunk needs, in row-major order (north row first). x wraps
 * around the antimeridian. Rows past the pole reuse the centre row, so the
 * build still works at the world's edge.
 */
export function neighbourhoodCoords(z: number, x: number, y: number): { x: number; y: number }[] {
  const n = 2 ** z;
  const out: { x: number; y: number }[] = [];
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const ty = y + dy;
      out.push({ x: wrapTileX(x + dx, z), y: ty < 0 || ty >= n ? y : ty });
    }
  }
  return out;
}

/**
 * Build one chunk from its 9 decoded tiles. Renderer buffers and the height
 * grid come from the same samples, so the mesh and the collider always agree.
 */
export function buildChunkData(z: number, x: number, y: number, tiles: TileHeights[], vertices: number): ChunkData {
  if (vertices < 2) throw new Error('vertices must be >= 2');
  const size = tileSizeMeters(z);
  const grid = buildChunkGrid(buildMosaic(tiles), vertices, size);
  const N = vertices;
  const h = grid.heights;
  const step = size / (N - 1);

  const positions = new Float32Array(N * N * 3);
  const normals = new Float32Array(N * N * 3);
  const uvs = new Float32Array(N * N * 2);
  for (let r = 0; r < N; r++) {
    const r0 = Math.max(r - 1, 0);
    const r1 = Math.min(r + 1, N - 1);
    for (let c = 0; c < N; c++) {
      const i = r * N + c;
      const c0 = Math.max(c - 1, 0);
      const c1 = Math.min(c + 1, N - 1);
      const x0 = -size / 2 + c * step;
      const z0 = -size / 2 + r * step;
      positions[i * 3] = x0;
      positions[i * 3 + 1] = h[i];
      positions[i * 3 + 2] = z0;
      // Central differences; the spacing is the actual distance between the samples used.
      const dhdx = (h[r * N + c1] - h[r * N + c0]) / ((c1 - c0) * step);
      const dhdz = (h[r1 * N + c] - h[r0 * N + c]) / ((r1 - r0) * step);
      const len = Math.hypot(dhdx, 1, dhdz);
      normals[i * 3] = -dhdx / len;
      normals[i * 3 + 1] = 1 / len;
      normals[i * 3 + 2] = -dhdz / len;
      uvs[i * 2] = c / (N - 1);
      uvs[i * 2 + 1] = r / (N - 1);
    }
  }

  // Two triangles per cell, wound so the front face points up (CCW seen from above).
  const indices = new Uint32Array((N - 1) * (N - 1) * 6);
  let k = 0;
  for (let r = 0; r < N - 1; r++) {
    for (let c = 0; c < N - 1; c++) {
      const a = r * N + c;
      const b = a + 1;
      const d = a + N;
      const e = d + 1;
      indices[k++] = a;
      indices[k++] = d;
      indices[k++] = b;
      indices[k++] = b;
      indices[k++] = d;
      indices[k++] = e;
    }
  }

  const bounds = tileBounds(z, x, y);
  return {
    key: chunkKey(z, x, y),
    z,
    x,
    y,
    vertices: N,
    sizeMeters: size,
    centerWorld: { x: (bounds.minX + bounds.maxX) / 2, y: 0, z: -(bounds.minY + bounds.maxY) / 2 },
    heights: h,
    positions,
    normals,
    uvs,
    indices,
  };
}

/** Physics payload for one chunk. Copies the heights, so the physics transfer never detaches chunk.heights. */
export function toHeightfieldPayload(chunk: ChunkData, id: number, centerLocal: Vec3): HeightfieldPayload {
  return {
    id,
    rows: chunk.vertices,
    cols: chunk.vertices,
    heights: chunk.heights.slice(),
    center: centerLocal,
    size: { x: chunk.sizeMeters, z: chunk.sizeMeters },
  };
}
