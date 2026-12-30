import * as THREE from 'three';

/** Simple placeholder car: a box chassis and four wheel cylinders. */
export function makeCarMesh(): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.6, 4),
    new THREE.MeshStandardMaterial({ color: 0xe0503a, roughness: 0.5 }),
  );
  body.position.y = 0.0;
  g.add(body);
  const wheelGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.3, 16);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x202020 });
  for (const [x, z] of [[-0.95, 1.3], [0.95, 1.3], [-0.95, -1.3], [0.95, -1.3]]) {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.position.set(x, -0.35, z);
    g.add(w);
  }
  return g;
}
