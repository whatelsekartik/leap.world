import * as THREE from 'three';
import type { Vec3 } from '../core/vec';
import type { ChunkRenderer } from '../terrain/ChunkStreamer';
import type { ChunkData } from '../terrain/TerrainChunkBuilder';

/** Three.js side of the streamer: one mesh per chunk, positioned in physics-local space. */
export class MeshChunkRenderer implements ChunkRenderer {
  private readonly meshes = new Map<string, THREE.Mesh>();

  constructor(
    private readonly scene: THREE.Scene,
    private readonly material: THREE.Material,
  ) {}

  add(chunk: ChunkData, localCenter: Vec3): void {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(chunk.positions, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(chunk.normals, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(chunk.uvs, 2));
    geo.setIndex(new THREE.BufferAttribute(chunk.indices, 1));
    const mesh = new THREE.Mesh(geo, this.material);
    mesh.position.set(localCenter.x, localCenter.y, localCenter.z);
    this.scene.add(mesh);
    this.meshes.set(chunk.key, mesh);
  }

  /** Rebase: only the transform changes. Vertex buffers are not rebuilt. */
  move(key: string, localCenter: Vec3): void {
    this.meshes.get(key)?.position.set(localCenter.x, localCenter.y, localCenter.z);
  }

  remove(key: string): void {
    const mesh = this.meshes.get(key);
    if (!mesh) return;
    this.scene.remove(mesh);
    mesh.geometry.dispose();
    this.meshes.delete(key);
  }
}
