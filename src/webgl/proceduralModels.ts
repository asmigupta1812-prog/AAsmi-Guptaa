import * as THREE from 'three';
import type {ProgramArtifactType} from '../data/pioneerData';

export interface CitadelResult {
  group: THREE.Group;
  beaconCore: THREE.Mesh;
  outerRing: THREE.Mesh;
}

export function createIceSurfaceBumpTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 650; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 4 + Math.random() * 18;
      const v = Math.floor(110 + Math.random() * 55);
      ctx.fillStyle = `rgba(${v},${v},${v},0.16)`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      6,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0, 'rgba(20, 28, 46, 0.55)');
    grad.addColorStop(0.55, 'rgba(20, 28, 46, 0.18)');
    grad.addColorStop(1, 'rgba(20, 28, 46, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildGlacialCitadel(bumpMap: THREE.Texture): CitadelResult {
  const group = new THREE.Group();
  group.name = 'GlacialCitadel';

  // 1. Stepped crisp white stone plinth
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0xf4f4f6,
    roughness: 0.72,
    metalness: 0.08,
    bumpMap,
    bumpScale: 0.04,
    flatShading: true,
  });
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 3.1, 0.42, 10), plinthMat);
  plinth.position.y = 0.21;
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  group.add(plinth);

  // 2. Faceted geodesic white pearl dome shell
  const iceShellMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.24,
    metalness: 0.06,
    clearcoat: 0.85,
    clearcoatRoughness: 0.18,
    flatShading: true,
    bumpMap,
    bumpScale: 0.025,
  });
  const domeGeo = new THREE.IcosahedronGeometry(2.05, 1);
  // Flatten bottom half gently above y=0
  const posAttr = domeGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const y = posAttr.getY(i);
    if (y < -0.1) {
      posAttr.setY(i, -0.1);
    }
  }
  domeGeo.computeVertexNormals();
  const dome = new THREE.Mesh(domeGeo, iceShellMat);
  dome.position.y = 0.48;
  dome.castShadow = true;
  dome.receiveShadow = true;
  group.add(dome);

  // 3. Structural crimson wireframe cage ribs
  const cageMat = new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    roughness: 0.32,
    metalness: 0.68,
    wireframe: true,
  });
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(2.14, 1), cageMat);
  cage.position.y = 0.48;
  group.add(cage);

  // 4. Entrance vestibule arch
  const archGroup = new THREE.Group();
  const archMat = new THREE.MeshStandardMaterial({
    color: 0xfafafb,
    roughness: 0.55,
    metalness: 0.12,
    flatShading: true,
  });
  const leftJamb = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.95, 0.75), archMat);
  leftJamb.position.set(-0.48, 0.88, 1.85);
  leftJamb.castShadow = true;
  const rightJamb = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.95, 0.75), archMat);
  rightJamb.position.set(0.48, 0.88, 1.85);
  rightJamb.castShadow = true;
  const lintel = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.78, 6, 1, false, 0, Math.PI), archMat);
  lintel.rotation.z = Math.PI / 2;
  lintel.rotation.y = Math.PI / 2;
  lintel.position.set(0, 1.32, 1.85);
  archGroup.add(leftJamb, rightJamb, lintel);
  group.add(archGroup);

  // 5. Ruby crimson inner beacon core (#DC2626)
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xb91c1c,
    emissiveIntensity: 1.5,
    roughness: 0.22,
    metalness: 0.55,
  });
  const beaconCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.48, 0), beaconMat);
  beaconCore.position.set(0, 1.25, 0.35);
  group.add(beaconCore);

  // 6. Floating crimson orbital collar around the citadel
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0xb91c1c,
    roughness: 0.25,
    metalness: 0.78,
  });
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.04, 10, 48), collarMat);
  outerRing.rotation.x = Math.PI / 2.25;
  outerRing.position.y = 1.15;
  group.add(outerRing);

  return {group, beaconCore, outerRing};
}

export function buildAlpineRange(bumpMap: THREE.Texture): THREE.Group {
  const range = new THREE.Group();
  range.name = 'AlpineRange';

  // Crisp alabaster white ground plane
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0xf1f1f4,
    roughness: 0.88,
    metalness: 0.04,
    bumpMap,
    bumpScale: 0.08,
    flatShading: true,
  });
  const groundGeo = new THREE.CircleGeometry(42, 36);
  groundGeo.rotateX(-Math.PI / 2);
  const pos = groundGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const dist = Math.hypot(x, z);
    if (dist > 4.2) {
      const ripple = Math.sin(x * 0.28) * Math.cos(z * 0.24) * 0.45;
      pos.setY(i, ripple + Math.min(2.4, (dist - 4.2) * 0.04));
    }
  }
  groundGeo.computeVertexNormals();
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.receiveShadow = true;
  range.add(ground);

  // Ring of faceted white & warm architectural peaks framing the horizon
  const peakMat = new THREE.MeshStandardMaterial({
    color: 0xd9d6db,
    roughness: 0.78,
    metalness: 0.06,
    flatShading: true,
  });
  const snowCapMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.58,
    metalness: 0.04,
    flatShading: true,
  });

  const peakCount = 14;
  for (let i = 0; i < peakCount; i++) {
    const angle = (i / peakCount) * Math.PI * 2 + 0.25;
    const radius = 14 + (i % 3) * 4.5;
    const height = 4.2 + ((i * 37) % 5) * 1.4;
    const baseRadius = 2.8 + ((i * 19) % 3) * 0.9;

    const peakGroup = new THREE.Group();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(baseRadius, height, 6), peakMat);
    cone.position.y = height * 0.5 - 0.3;
    cone.rotation.y = i * 0.7;
    peakGroup.add(cone);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(baseRadius * 0.42, height * 0.4, 6), snowCapMat);
    cap.position.y = height * 0.8 - 0.26;
    cap.rotation.y = i * 0.7;
    peakGroup.add(cap);

    peakGroup.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    range.add(peakGroup);
  }

  return range;
}

export function buildProgramArtifact(
  type: ProgramArtifactType,
  isSoftwareGl: boolean,
): THREE.Group {
  const root = new THREE.Group();

  // Outer faceted crystal cube shell with crisp red-white bevel edges
  const cubeShellMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.14,
    metalness: 0.06,
    transparent: true,
    opacity: isSoftwareGl ? 0.22 : 0.24,
    transmission: isSoftwareGl ? 0 : 0.72,
    ior: 1.45,
    thickness: 0.9,
    clearcoat: 1.0,
    depthWrite: false,
  });
  const outerCube = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.15, 2.15), cubeShellMat);
  outerCube.renderOrder = 3;
  root.add(outerCube);

  const edgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.16, 2.16, 2.16));
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0xfca5a5,
    transparent: true,
    opacity: 0.65,
  });
  root.add(new THREE.LineSegments(edgeGeo, edgeMat));

  // Inner 3–6 part composite artifact (White Pearl + Crimson Red + Graphite)
  const innerGroup = new THREE.Group();
  innerGroup.name = 'InnerArtifact';

  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.18,
    metalness: 0.85,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0x991b1b,
    emissiveIntensity: 0.75,
    roughness: 0.24,
    metalness: 0.78,
  });
  const slateMat = new THREE.MeshStandardMaterial({
    color: 0xfef2f2,
    roughness: 0.35,
    metalness: 0.45,
  });

  if (type === 'orbital') {
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 1), goldMat);
    innerGroup.add(core);
    const tilts = [
      [0.5, 0.2, 0],
      [-0.6, 0.8, 0.4],
      [0.15, -0.7, 1.1],
    ];
    for (const [rx, ry, rz] of tilts) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.032, 12, 42), metalMat);
      ring.rotation.set(rx, ry, rz);
      innerGroup.add(ring);

      const electron = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), goldMat);
      electron.position.set(0.76, 0, 0).applyEuler(new THREE.Euler(rx, ry, rz));
      innerGroup.add(electron);
    }
  } else if (type === 'truss') {
    const coreOct = new THREE.Mesh(new THREE.OctahedronGeometry(0.56, 0), slateMat);
    innerGroup.add(coreOct);
    const frameIco = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.78, 0),
      new THREE.MeshStandardMaterial({
        color: 0xcda05e,
        roughness: 0.25,
        metalness: 0.9,
        wireframe: true,
      }),
    );
    innerGroup.add(frameIco);
    const gimbal1 = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.036, 10, 40), goldMat);
    gimbal1.rotation.x = Math.PI / 3;
    const gimbal2 = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.03, 10, 40), metalMat);
    gimbal2.rotation.y = Math.PI / 2.5;
    innerGroup.add(gimbal1, gimbal2);
  } else {
    // 'compass'
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 16), slateMat);
    hub.rotation.x = Math.PI / 2;
    innerGroup.add(hub);

    const northCone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.78, 4), goldMat);
    northCone.position.y = 0.42;
    const southCone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.78, 4), metalMat);
    southCone.rotation.z = Math.PI;
    southCone.position.y = -0.42;
    const eastCone = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.54, 4), metalMat);
    eastCone.rotation.z = -Math.PI / 2;
    eastCone.position.x = 0.34;
    const westCone = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.54, 4), metalMat);
    westCone.rotation.z = Math.PI / 2;
    westCone.position.x = -0.34;

    const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.04, 12, 48), goldMat);
    innerGroup.add(northCone, southCone, eastCone, westCone, bezel);
  }

  root.add(innerGroup);
  return root;
}

export function generateParticleTargets(count: number): {
  atom: Float32Array;
  prism: Float32Array;
  compass: Float32Array;
} {
  const atom = new Float32Array(count * 3);
  const prism = new Float32Array(count * 3);
  const compass = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const idx = i * 3;
    const t = i / count;

    // 1. Atom orbital rings + central nucleus
    if (i < count * 0.18) {
      const u = Math.random() * Math.PI * 2;
      const v = Math.acos(2 * Math.random() - 1);
      const r = 0.65 * Math.cbrt(Math.random());
      atom[idx] = r * Math.sin(v) * Math.cos(u);
      atom[idx + 1] = r * Math.sin(v) * Math.sin(u);
      atom[idx + 2] = r * Math.cos(v);
    } else {
      const ringIdx = i % 3;
      const theta = t * Math.PI * 2 * 17 + Math.random() * 0.12;
      const r = 2.4 + (Math.random() - 0.5) * 0.16;
      const x = Math.cos(theta) * r;
      const y = (Math.random() - 0.5) * 0.14;
      const z = Math.sin(theta) * r;
      const tilt = ringIdx === 0 ? 0.6 : ringIdx === 1 ? -0.6 : 1.3;
      const yaw = ringIdx * 1.05;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const y1 = y * cosT - z * sinT;
      const z1 = y * sinT + z * cosT;
      atom[idx] = x * Math.cos(yaw) - z1 * Math.sin(yaw);
      atom[idx + 1] = y1;
      atom[idx + 2] = x * Math.sin(yaw) + z1 * Math.cos(yaw);
    }

    // 2. Precision Pyramid / Prism Lattice
    const vertices: [number, number, number][] = [
      [0, 2.2, 0],
      [-2.1, -1.35, 2.1],
      [2.1, -1.35, 2.1],
      [2.1, -1.35, -2.1],
      [-2.1, -1.35, -2.1],
    ];
    const edges: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4],
      [1, 2], [2, 3], [3, 4], [4, 1],
      [1, 3], [2, 4],
    ];
    const edge = edges[i % edges.length];
    const a = vertices[edge[0]];
    const b = vertices[edge[1]];
    const s = Math.random();
    const jitter = 0.08;
    prism[idx] = a[0] + (b[0] - a[0]) * s + (Math.random() - 0.5) * jitter;
    prism[idx + 1] = a[1] + (b[1] - a[1]) * s + (Math.random() - 0.5) * jitter;
    prism[idx + 2] = a[2] + (b[2] - a[2]) * s + (Math.random() - 0.5) * jitter;

    // 3. Compass Star + Outer Horizon Ring
    if (i < count * 0.45) {
      const ang = (i % 8) * (Math.PI / 4);
      const len = (i % 2 === 0 ? 2.65 : 1.55) * Math.random();
      compass[idx] = Math.cos(ang) * len + (Math.random() - 0.5) * 0.09;
      compass[idx + 1] = Math.sin(ang) * len + (Math.random() - 0.5) * 0.09;
      compass[idx + 2] = (Math.random() - 0.5) * 0.25;
    } else {
      const ang = Math.random() * Math.PI * 2;
      const rad = 2.45 + (Math.random() - 0.5) * 0.16;
      compass[idx] = Math.cos(ang) * rad;
      compass[idx + 1] = Math.sin(ang) * rad;
      compass[idx + 2] = (Math.random() - 0.5) * 0.2;
    }
  }

  return {atom, prism, compass};
}
