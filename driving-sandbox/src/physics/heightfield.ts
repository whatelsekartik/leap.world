/**
 * Rapier's heightfield wants column-major samples. Our grids are row-major
 * (row = z, col = x), so every heightfield path goes through this conversion.
 */
export function rowMajorToColumnMajor(rows: number, cols: number, src: Float32Array): Float32Array {
  const out = new Float32Array(rows * cols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) out[c * rows + r] = src[r * cols + c];
  }
  return out;
}
