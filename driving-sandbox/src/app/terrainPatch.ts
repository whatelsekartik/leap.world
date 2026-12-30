import type { Vec3 } from '../physics/protocol';

/**
 * Synthetic heightfield patch used until the DEM streamer (M2) lands. Heights are
 * a function of world (Mercator) metres so the physics and render copies agree.
 */
export interface Patch {
  /** Samples per side. */
  n: number;
  /** Patch edge length in metres. */
  size: number;
  /** World (float64) centre of the patch. */
  centerWorld: Vec3;
  /** Row-major heights, row = z (south), col = x (east), metres. */
  heights: Float32Array;
}

export function makeSyntheticPatch(centerWorld: Vec3, n = 129, size = 256): Patch {
  const heights = new Float32Array(n * n);
  const step = size / (n - 1);
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const wx = centerWorld.x - size / 2 + c * step;
      const wz = centerWorld.z - size / 2 + r * step;
      heights[r * n + c] = 2.5 * Math.sin(wx / 40) + 1.8 * Math.cos(wz / 55) + 0.02 * (wx - centerWorld.x);
    }
  }
  return { n, size, centerWorld, heights };
}
