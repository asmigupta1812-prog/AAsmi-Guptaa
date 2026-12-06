import {useEffect, useRef} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import type {ProgramArtifactType} from '../data/pioneerData';
import {buildProgramArtifact} from './proceduralModels';

interface ArtifactPreviewCanvasProps {
  artifact: ProgramArtifactType;
  size?: 'card' | 'detail';
}

function isSoftwareRenderer(): boolean {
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

export function ArtifactPreviewCanvas({
  artifact,
  size = 'card',
}: ArtifactPreviewCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const testCanvas = document.createElement('canvas');
    if (!testCanvas.getContext('webgl2') && !testCanvas.getContext('webgl')) {
      return;
    }

    const isSoftwareGl = isSoftwareRenderer();
    const width = container.clientWidth || (size === 'detail' ? 420 : 280);
    const height = container.clientHeight || (size === 'detail' ? 380 : 220);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.65, 5.2);
    camera.lookAt(0, 0, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0xffffff, 0x7f1d1d, 1.15);
    const key = new THREE.DirectionalLight(0xfff5f5, 1.75);
    key.position.set(4, 6, 5);
    const rim = new THREE.DirectionalLight(0xfca5a5, 0.95);
    rim.position.set(-5, -2, -4);
    scene.add(hemi, key, rim);

    const cubeGroup = buildProgramArtifact(artifact, isSoftwareGl);
    scene.add(cubeGroup);

    const pointerTarget = {x: 0, y: 0};
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerTarget.x = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointerTarget.y = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || width;
      const h = container.clientHeight || height;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    container.addEventListener('pointermove', onPointerMove, {passive: true});
    window.addEventListener('resize', onResize);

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
            frameId = window.setTimeout(cb, 90);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      cubeGroup.rotation.y += dt * 0.42;
      cubeGroup.rotation.x = THREE.MathUtils.damp(
        cubeGroup.rotation.x,
        0.24 + pointerTarget.y * 0.25,
        5,
        dt,
      );
      cubeGroup.rotation.z = THREE.MathUtils.damp(
        cubeGroup.rotation.z,
        -pointerTarget.x * 0.16,
        5,
        dt,
      );

      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    renderer.render(scene, camera);
    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      container.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [artifact, size]);

  return (
    <div
      ref={mountRef}
      data-testid={`artifact-canvas-${artifact}-${size}`}
      aria-hidden="true"
      className="w-full h-full"
    />
  );
}
