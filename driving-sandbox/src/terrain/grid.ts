/**
 * Builds the N x N height grid for one terrain chunk (one Web Mercator tile).
 *
 * Input is the 3 x 3 neighbourhood of decoded tiles (centre tile plus its eight
 * neighbours) so that vertices on a chunk edge sample the same pixels as the
 * neighbouring chunk. That keeps adjacent chunks seamless without stitching.
 */
export interface TileHeights {
  /** Pixels per side of the (square) tile. */
  size: number;
  /** Row-major heights, row 0 = north. */
  data: Float32Array;
}

/**
 * Mosaic of 3 x 3 tiles, row-major, neighbourhood[ (dy+1)*3 + (dx+1) ] for dx,dy in {-1,0,1}.
 * Missing neighbours (beyond the top/bottom of the world) should be filled with the
 * nearest valid tile by the caller.
 */
export function buildMosaic(neighbourhood: TileHeights[]): TileHeights {
  if (neighbourhood.length !== 9) throw new Error('neighbourhood must have 9 tiles');
  const t = neighbourhood[4].size;
  for (const n of neighbourhood) if (n.size !== t) throw new Error('all tiles must share a size');
  const side = 3 * t;
  const data = new Float32Array(side * side);
  for (let ty = 0; ty < 3; ty++) {
    for (let tx = 0; tx < 3; tx++) {
      const src = neighbourhood[ty * 3 + tx].data;
      for (let py = 0; py < t; py++) {
        const dstRow = (ty * t + py) * side + tx * t;
        data.set(src.subarray(py * t, py * t + t), dstRow);
      }
    }
  }
  return { size: side, data };
}

/** Bilinear sample at continuous pixel coordinates where pixel centres are at +0.5. */
export function sampleBilinear(tile: TileHeights, u: number, v: number): number {
  const s = tile.size;
  const fx = Math.min(Math.max(u - 0.5, 0), s - 1);
  const fy = Math.min(Math.max(v - 0.5, 0), s - 1);
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const x1 = Math.min(x0 + 1, s - 1);
  const y1 = Math.min(y0 + 1, s - 1);
  const tx = fx - x0;
  const ty = fy - y0;
  const d = tile.data;
  const a = d[y0 * s + x0];
  const b = d[y0 * s + x1];
  const c = d[y1 * s + x0];
  const e = d[y1 * s + x1];
  return a + (b - a) * tx + ((c + (e - c) * tx) - (a + (b - a) * tx)) * ty;
}

export interface HeightGrid {
  /** Vertices per side (e.g. 513). Cells per side = vertices - 1. */
  vertices: number;
  /** Row-major, row 0 = north (smallest z in chunk-local space), col 0 = west. */
  heights: Float32Array;
  /** Chunk edge length in metres. */
  sizeMeters: number;
}

/**
 * Sample the centre tile of a mosaic onto an N x N vertex grid spanning exactly
 * the centre tile. Vertex (row r, col c) sits at pixel coordinate
 * (tileSize + c * tileSize/(N-1), tileSize + r * tileSize/(N-1)) in the mosaic.
 */
export function buildChunkGrid(mosaic: TileHeights, vertices: number, sizeMeters: number): HeightGrid {
  if (vertices < 2) throw new Error('vertices must be >= 2');
  const t = mosaic.size / 3;
  const heights = new Float32Array(vertices * vertices);
  const step = t / (vertices - 1);
  for (let r = 0; r < vertices; r++) {
    const v = t + r * step;
    for (let c = 0; c < vertices; c++) {
      const u = t + c * step;
      heights[r * vertices + c] = sampleBilinear(mosaic, u, v);
    }
  }
  return { vertices, heights, sizeMeters };
}

/** Bilinear height at chunk-local position (x east, z south, centred on the chunk). */
export function heightAtChunkLocal(grid: HeightGrid, x: number, z: number): number {
  const n = grid.vertices;
  const half = grid.sizeMeters / 2;
  const fc = Math.min(Math.max(((x + half) / grid.sizeMeters) * (n - 1), 0), n - 1);
  const fr = Math.min(Math.max(((z + half) / grid.sizeMeters) * (n - 1), 0), n - 1);
  const c0 = Math.min(Math.floor(fc), n - 2);
  const r0 = Math.min(Math.floor(fr), n - 2);
  const tx = fc - c0;
  const ty = fr - r0;
  const h = grid.heights;
  const a = h[r0 * n + c0];
  const b = h[r0 * n + c0 + 1];
  const c = h[(r0 + 1) * n + c0];
  const e = h[(r0 + 1) * n + c0 + 1];
  return a + (b - a) * tx + ((c + (e - c) * tx) - (a + (b - a) * tx)) * ty;
}
