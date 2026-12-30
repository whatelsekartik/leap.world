import * as THREE from 'three';
import type { Patch } from './terrainPatch';

/**
 * Render mesh for a heightfield patch. Vertex (r, c) is at x = -size/2 + c*step,
 * z = -size/2 + r*step, matching the physics heightfield layout. The mesh is
 * built in the patch's local frame and positioned each frame via the origin.
 */
export function makeTerrainMesh(patch: Patch): THREE.Mesh {
  const { n, size, heights } = patch;
  const step = size / (n - 1);
  const pos = new Float32Array(n * n * 3);
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const i = (r * n + c) * 3;
      pos[i] = -size / 2 + c * step;
      pos[i + 1] = heights[r * n + c];
      pos[i + 2] = -size / 2 + r * step;
    }
  }
  const idx: number[] = [];
  for (let r = 0; r < n - 1; r++) {
    for (let c = 0; c < n - 1; c++) {
      const a = r * n + c;
      const b = a + 1;
      const d = a + n;
      const e = d + 1;
      idx.push(a, d, b, b, d, e);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ color: 0x5b7f4a, roughness: 0.95, flatShading: false, wireframe: false });
  return new THREE.Mesh(geo, mat);
}
