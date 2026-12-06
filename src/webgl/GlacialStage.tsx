import {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {
  buildAlpineRange,
  buildGlacialCitadel,
  createContactShadowTexture,
  createIceSurfaceBumpTexture,
  generateParticleTargets,
} from './proceduralModels';

interface GlacialStageProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activePillarIndex: number;
  onSceneReady: () => void;
}

const SKY_GLACIAL = new THREE.Color('#F5F5F7');
const CAVERN_DEEP = new THREE.Color('#23070C');
const SCRATCH_BG = new THREE.Color();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function GlacialStage({
  scrollProgressRef,
  activePillarIndex,
  onSceneReady,
}: GlacialStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pillarRef = useRef(activePillarIndex);
  const readyCallbackRef = useRef(onSceneReady);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    pillarRef.current = activePillarIndex;
  }, [activePillarIndex]);

  useEffect(() => {
    readyCallbackRef.current = onSceneReady;
  }, [onSceneReady]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const testCanvas = document.createElement('canvas');
    if (!testCanvas.getContext('webgl2') && !testCanvas.getContext('webgl')) {
      setWebglUnavailable(true);
      readyCallbackRef.current();
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = SKY_GLACIAL.clone();
    scene.fog = new THREE.FogExp2('#F5F5F7', 0.03);

    const camera = new THREE.PerspectiveCamera(
      34,
      window.innerWidth / window.innerHeight,
      0.1,
      140,
    );
    camera.position.set(-7.5, 3.6, 11.5);
    camera.lookAt(0, 1.3, 0);

    // Mandatory studio environment map for crystalline & metallic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Crisp daylight hemisphere + warm-white key light + ruby rim light
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x991b1b, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5f5, 1.65);
    keyLight.position.set(8, 13, 9);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.left = -8;
      keyLight.shadow.camera.right = 8;
      keyLight.shadow.camera.top = 8;
      keyLight.shadow.camera.bottom = -8;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xfca5a5, 0.8);
    rimLight.position.set(-10, 5, -9);
    scene.add(rimLight);

    const warmBeaconLight = new THREE.PointLight(0xef4444, 2.4, 8);
    warmBeaconLight.position.set(0, 1.4, 0.8);
    scene.add(warmBeaconLight);

    // Procedural textures & Act 1 Citadel / Mountains
    const bumpTex = createIceSurfaceBumpTexture();
    const shadowTex = createContactShadowTexture();

    const act1Group = new THREE.Group();
    const alpineRange = buildAlpineRange(bumpTex);
    const citadel = buildGlacialCitadel(bumpTex);
    const contactShadow = new THREE.Mesh(
      new THREE.CircleGeometry(3.45, 32),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.55,
      }),
    );
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = 0.015;
    act1Group.add(alpineRange, contactShadow, citadel.group);
    scene.add(act1Group);

    // Floating crystalline snow particles across the viewport
    const snowCount = isSoftwareGl ? 180 : 320;
    const snowPositions = new Float32Array(snowCount * 3);
    for (let i = 0; i < snowCount; i++) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 28;
      snowPositions[i * 3 + 1] = Math.random() * 14;
      snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 24;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
    const snowMat = new THREE.PointsMaterial({
      color: 0xdc2626,
      size: 0.075,
      transparent: true,
      opacity: 0.55,
    });
    const snowPoints = new THREE.Points(snowGeo, snowMat);
    scene.add(snowPoints);

    // Act 3 Morphing Particle Constellation (positioned below in deep crimson space)
    const portalCount = isSoftwareGl ? 1200 : 2200;
    const targets = generateParticleTargets(portalCount);
    const portalPositions = new Float32Array(targets.atom);
    const portalGeo = new THREE.BufferGeometry();
    portalGeo.setAttribute('position', new THREE.BufferAttribute(portalPositions, 3));
    const portalMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.07,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const portalMesh = new THREE.Points(portalGeo, portalMat);
    portalMesh.position.set(0, -14.5, 0);
    scene.add(portalMesh);

    const portalFloorRing = new THREE.Mesh(
      new THREE.RingGeometry(2.8, 2.88, 64),
      new THREE.MeshBasicMaterial({
        color: 0xef4444,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      }),
    );
    portalFloorRing.rotation.x = -Math.PI / 2;
    portalFloorRing.position.set(0, -17.2, 0);
    scene.add(portalFloorRing);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const mouseTarget = {x: 0, y: 0};
    const mouseDamped = {x: 0, y: 0};
    let smoothScroll = scrollProgressRef.current;
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      mouseTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseTarget.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };

    const handleContextRestored = () => {
      tick();
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    window.addEventListener('resize', handleResize);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const elapsed = now * 0.001;

      smoothScroll = THREE.MathUtils.damp(smoothScroll, scrollProgressRef.current, 10, dt);
      mouseDamped.x = THREE.MathUtils.damp(mouseDamped.x, mouseTarget.x, 4, dt);
      mouseDamped.y = THREE.MathUtils.damp(mouseDamped.y, mouseTarget.y, 4, dt);

      // Interpolate background & fog early from #A0A5B1 (Act 1) to #09121F (Act 2/3/4)
      const bgMix = THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.16);
      SCRATCH_BG.copy(SKY_GLACIAL).lerp(CAVERN_DEEP, bgMix);
      if (scene.background instanceof THREE.Color) {
        scene.background.copy(SCRATCH_BG);
      }
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(SCRATCH_BG);
        scene.fog.density = THREE.MathUtils.lerp(0.032, 0.046, bgMix);
      }

      // Camera descends from Citadel peak through the particle portal, then past it for clean Act 4 legibility
      const descentA = THREE.MathUtils.smoothstep(smoothScroll, 0.04, 0.58);
      const descentB = THREE.MathUtils.smoothstep(smoothScroll, 0.68, 0.96);
      const camY = THREE.MathUtils.lerp(3.5, -14.4, descentA) - descentB * 9.5;
      const camX = THREE.MathUtils.lerp(-6.8, 0.0, THREE.MathUtils.smoothstep(smoothScroll, 0.0, 0.35));
      const camZ = THREE.MathUtils.lerp(11.4, 9.6, descentA);

      const parallaxX = prefersReducedMotion ? 0 : mouseDamped.x * 0.55;
      const parallaxY = prefersReducedMotion ? 0 : -mouseDamped.y * 0.32;

      camera.position.set(camX + parallaxX, camY + parallaxY, camZ);
      const lookY = THREE.MathUtils.lerp(1.25, -14.5, descentA) - descentB * 9.5;
      camera.lookAt(0, lookY, 0);

      // Fade particle portal smoothly when entering Centres & Counselling section
      const portalFade = 1 - THREE.MathUtils.smoothstep(smoothScroll, 0.66, 0.86);
      portalMat.opacity = 0.88 * portalFade;
      (portalFloorRing.material as THREE.MeshBasicMaterial).opacity = 0.36 * portalFade;

      // Animate Citadel core & orbital ring
      if (!prefersReducedMotion) {
        citadel.beaconCore.rotation.y = elapsed * 0.55;
        citadel.outerRing.rotation.z = elapsed * 0.22;

        // Snow drift
        const snowAttr = snowGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < snowCount; i++) {
          let sy = snowAttr.getY(i) - dt * 0.65;
          if (sy < -1) sy = 13;
          snowAttr.setY(i, sy);
        }
        snowAttr.needsUpdate = true;

        // Morph particle constellation toward active pillar target
        const targetArr =
          pillarRef.current === 0
            ? targets.atom
            : pillarRef.current === 1
              ? targets.prism
              : targets.compass;
        const pAttr = portalGeo.attributes.position as THREE.BufferAttribute;
        const arr = pAttr.array as Float32Array;
        const lerpRate = 1 - Math.exp(-4.2 * dt);
        for (let i = 0; i < arr.length; i++) {
          arr[i] += (targetArr[i] - arr[i]) * lerpRate;
        }
        pAttr.needsUpdate = true;
        portalMesh.rotation.y = elapsed * 0.22;
        portalFloorRing.rotation.z = -elapsed * 0.15;
      }

      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    // Perform immediate first frame and signal readiness
    renderer.render(scene, camera);
    readyCallbackRef.current();
    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      envTex.dispose();
      bumpTex.dispose();
      shadowTex.dispose();
      snowGeo.dispose();
      snowMat.dispose();
      portalGeo.dispose();
      portalMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-gradient-to-b from-[#FFFFFF] via-[#F5F5F7] to-[#23070C]"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="glacial-webgl-canvas"
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
