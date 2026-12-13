import * as THREE from 'three';

export function createCurvedPetalGeometry(
  length = 1.45,
  width = 0.72,
  cup = 0.28
): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(width * 0.55, length * 0.25, width * 0.65, length * 0.78, 0, length);
  shape.bezierCurveTo(-width * 0.65, length * 0.78, -width * 0.55, length * 0.25, 0, 0);

  const geometry = new THREE.ShapeGeometry(shape, 18);
  const positions = geometry.attributes.position;

  for (let index = 0; index < positions.count; index++) {
    const x = positions.getX(index);
    const y = positions.getY(index);
    const t = THREE.MathUtils.clamp(y / length, 0, 1);
    const normalizedX = width > 0 ? x / (width * 0.55) : 0;

    const bowl =
      (1 - Math.min(1, normalizedX * normalizedX)) * Math.sin(t * Math.PI) * cup;
    const arch = Math.sin(t * Math.PI * 0.85) * 0.22 - Math.pow(t, 2.2) * 0.28;
    positions.setZ(index, bowl + arch);
  }

  geometry.computeVertexNormals();
  return geometry;
}
