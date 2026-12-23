import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/**
 * One canvas, two acts.
 * Act 0: the hero. A glass body volume under a single studio rig.
 * Act 1: the colourway lab. The same object docks into the vitrine element.
 * Everything is procedural: no HDR file, no GLB, no external asset.
 */

export type StageOptions = {
  host: HTMLElement;
  canvas: HTMLCanvasElement;
  labRect: () => DOMRect | null;
  heroEl: HTMLElement | null;
  labEl: HTMLElement | null;
  onProgress?: (value: number) => void;
  onReady?: () => void;
  onColorway?: (
    base: string,
    distance: string,
    core: string,
  ) => void;
};

const COLORWAYS = [
  { tint: 0x8d1f28, core: 0xd8343f, name: "scarlet" },
  { tint: 0x101114, core: 0x2a2f3a, name: "obsidian" },
  { tint: 0x4a5464, core: 0x8fa6c8, name: "storm" },
  { tint: 0x53381f, core: 0xc08a4e, name: "umber" },
];

function backdropTexture() {
  const c = document.createElement("canvas");
  c.width = 16;
  c.height = 512;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, "#0c0e13");
  g.addColorStop(0.45, "#08090c");
  g.addColorStop(1, "#050506");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 512);
  const r = ctx.createRadialGradient(11, 210, 0, 11, 210, 260);
  r.addColorStop(0, "rgba(48,104,214,0.42)");
  r.addColorStop(0.55, "rgba(30,64,132,0.12)");
  r.addColorStop(1, "rgba(30,64,132,0)");
  ctx.fillStyle = r;
  ctx.fillRect(0, 0, 16, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

function studioEnvironment(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x040507);

  const panel = (
    w: number,
    h: number,
    pos: [number, number, number],
    rot: [number, number, number],
    rgb: [number, number, number],
  ) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }),
    );
    m.material.color.setRGB(rgb[0], rgb[1], rgb[2], THREE.LinearSRGBColorSpace);
    m.position.set(pos[0], pos[1], pos[2]);
    m.rotation.set(rot[0], rot[1], rot[2]);
    scene.add(m);
    return m;
  };

  // softbox above
  panel(9, 3.2, [0, 7, 0.6], [-Math.PI / 2, 0, 0], [1.6, 1.7, 1.9]);
  // blue rims, right and behind
  panel(4.4, 8, [6.4, 0.4, -1.2], [0, -Math.PI / 2, 0], [0.16, 0.38, 1.35]);
  panel(3.2, 5.4, [-0.4, 0.6, -7], [0, 0, 0], [0.1, 0.24, 0.9]);
  // cool fill, left
  panel(3.6, 5.6, [-6.2, 0.2, 0.8], [0, Math.PI / 2, 0], [0.42, 0.46, 0.55]);
  // floor bounce
  panel(16, 16, [0, -5.6, 0], [-Math.PI / 2, 0, 0], [0.04, 0.045, 0.06]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const target = pmrem.fromScene(scene, 0.02, 0.2, 40);
  pmrem.dispose();

  scene.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    }
  });

  return target.texture;
}

export type StageHandle = {
  setColorway: (index: number) => void;
  dispose: () => void;
};

export function createStage(opts: StageOptions): StageHandle {
  const { host, canvas, labRect, heroEl, labEl, onProgress, onReady } = opts;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
    stencil: false,
    depth: true,
  });
  renderer.setClearColor(0x050506, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  (
    renderer as unknown as { transmissionResolutionScale?: number }
  ).transmissionResolutionScale = 0.5;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050506);
  scene.environment = studioEnvironment(renderer);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.set(0, 0, 6.2);

  // ---- backdrop --------------------------------------------------------
  const backdropMap = backdropTexture();
  const backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(48, 30),
    new THREE.MeshBasicMaterial({
      map: backdropMap ?? undefined,
      color: backdropMap ? 0xffffff : 0x08090c,
    }),
  );
  backdrop.position.set(0, 0, -7);
  scene.add(backdrop);

  // ---- lights ----------------------------------------------------------
  scene.add(new THREE.AmbientLight(0x0b1220, 1.1));
  const key = new THREE.DirectionalLight(0xf2f6ff, 2.1);
  key.position.set(-3.6, 5.2, 4.4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x3b7bff, 9);
  rim.position.set(4.6, 5.4, -3.2);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0x9fb6d6, 0.55);
  fill.position.set(-5.4, -2.4, 3.6);
  scene.add(fill);

  // ---- the form --------------------------------------------------------
  const group = new THREE.Group();
  group.rotation.z = 0.035;
  scene.add(group);

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdfe8f4,
    metalness: 0,
    roughness: 0.055,
    transmission: 1,
    thickness: 0.78,
    ior: 1.48,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.4,
    attenuationColor: new THREE.Color(0x2c4a7a),
    attenuationDistance: 2.8,
    specularIntensity: 1,
  });
  // The procedural lathe body is gone. The group holds nothing until the
  // client's own model arrives from /models/form.glb.
  const TARGET_HEIGHT = 3.4;
  // false = pour the studio glass over the model (old behaviour)
  const KEEP_OWN_MATERIALS = true;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  let loaded: THREE.Object3D | null = null;

  new GLTFLoader()
    .loadAsync("/models/form.glb")
    .then((gltf) => {
      if (disposed) return;
      const model = gltf.scene;

      model.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.frustumCulled = false;

        if (!KEEP_OWN_MATERIALS) {
          mesh.material = glassMat;
          return;
        }

        // Keep the model's own textures: just sharpen the maps and let the
        // studio environment light them.
        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        for (const entry of materials) {
          const mat = entry as THREE.MeshStandardMaterial;
          if (!mat) continue;
          mat.envMapIntensity = 1.15;
          const textured = mat as unknown as Record<
            string,
            THREE.Texture | undefined
          >;
          for (const slot of [
            "map",
            "normalMap",
            "roughnessMap",
            "metalnessMap",
            "emissiveMap",
            "aoMap",
          ]) {
            const tex = textured[slot];
            if (tex) {
              tex.anisotropy = maxAniso;
              tex.needsUpdate = true;
            }
          }
          mat.needsUpdate = true;
        }
      });

      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const scale = TARGET_HEIGHT / Math.max(size.x, size.y, size.z);
      model.scale.setScalar(scale);
      const centre = box.getCenter(new THREE.Vector3()).multiplyScalar(scale);
      model.position.sub(centre);

      group.add(model);
      loaded = model;
      renderer.render(scene, camera);
      onProgress?.(1);
    })
    .catch((error) => {
      // No model, no hero object: show the poster instead of an empty stage.
      console.error("[stage] /models/form.glb failed to load", error);
      host.style.opacity = "0";
      document.documentElement.dataset.stage = "off";
    });

  const baseAttenuation = new THREE.Color(0x2c4a7a);
  const targetAttenuation = baseAttenuation.clone();
  const baseRim = new THREE.Color(0x3b7bff);
  const targetRim = baseRim.clone();

  // blue inner light only; the glow sprite and core sphere died with the lathe
  const coreLight = new THREE.PointLight(0x3b7bff, 14, 5, 2);
  coreLight.position.set(0.9, 0.1, -0.8);
  group.add(coreLight);

  onProgress?.(0.45);

  // ---- state -----------------------------------------------------------
  let act = 0;
  let heroVisible = true;
  let labVisible = false;
  let running = false;
  let raf = 0;
  let disposed = false;

  const pointer = { x: 0, y: 0 };
  const smoothPointer = { x: 0, y: 0 };
  const targetPos = new THREE.Vector3();
  const currentPos = new THREE.Vector3();
  let targetScale = 0.72;
  let currentScale = 0.72;
  let colorway = 0;
  let scrollTurn = 0;
  let lastTime = 0;

  const clock = new THREE.Clock();

  const visibleHeight = () => {
    const h = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    return h;
  };

  function resize() {
    const w = host.clientWidth || window.innerWidth;
    const h = host.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    composeTargets(w, h);
  }

  function composeTargets(w: number, h: number) {
    const visibleH = visibleHeight();
    const visibleW = visibleH * (w / h);

    if (act === 0) {
      targetPos.set(visibleW * 0.245, -visibleH * 0.012, 0);
      targetScale = 0.66 * (visibleH / 3.32) * 1.02;
      return;
    }

    const rect = labRect();
    if (!rect) {
      targetPos.set(visibleW * 0.165, 0, 0);
      targetScale = 0.5;
      return;
    }
    // keep the object inside the vitrine's window area
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.46;
    const ndcX = (cx / w) * 2 - 1;
    const ndcY = -((cy / h) * 2 - 1);
    targetPos.set((ndcX * visibleW) / 2, (ndcY * visibleH) / 2, 0);
    const fraction = Math.min((rect.height * 0.72) / h, 0.8);
    targetScale = fraction * (visibleH / 3.32) * 0.96;
  }

  function paint(now: number) {
    if (disposed) return;
    const dt = Math.min((now - lastTime) / 1000 || 0.016, 0.05);
    lastTime = now;
    const t = clock.getElapsedTime();

    const damp = 1 - Math.exp(-dt * 5.2);
    smoothPointer.x += (pointer.x - smoothPointer.x) * (1 - Math.exp(-dt * 3.6));
    smoothPointer.y += (pointer.y - smoothPointer.y) * (1 - Math.exp(-dt * 3.6));

    scrollTurn = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4);

    composeTargets(host.clientWidth, host.clientHeight);
    currentPos.lerp(targetPos, damp);
    currentScale += (targetScale - currentScale) * damp;

    group.position.copy(currentPos);
    group.scale.setScalar(currentScale);

    const turn = smoothPointer.x * 0.34 + scrollTurn * 1.35 + t * 0.07;
    group.rotation.y = turn;
    group.rotation.x = smoothPointer.y * -0.1 + 0.02;

    glassMat.attenuationColor.lerp(targetAttenuation, 1 - Math.exp(-dt * 3));
    const targetCore = new THREE.Color(COLORWAYS[colorway].core);
    coreLight.color.lerp(targetCore, 1 - Math.exp(-dt * 4));
    if (KEEP_OWN_MATERIALS) {
      rim.color.lerp(targetRim, 1 - Math.exp(-dt * 3));
    }

    renderer.render(scene, camera);
    raf = requestAnimationFrame(paint);
  }

  function start() {
    if (running || disposed) return;
    running = true;
    lastTime = performance.now();
    raf = requestAnimationFrame(paint);
  }

  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function sync() {
    if (disposed) return;
    const prevAct = act;
    if (labVisible) {
      act = 1;
    } else if (heroVisible) {
      act = 0;
    }
    const show = heroVisible || labVisible;
    host.style.opacity = show ? "1" : "0";
    if (show) start();
    else stop();
    if (prevAct !== act) {
      lastTime = performance.now();
    }
  }

  resize();
  onProgress?.(0.75);

  const heroObs = new IntersectionObserver(
    (entries) => {
      heroVisible = entries[0]?.isIntersecting ?? false;
      sync();
    },
    { threshold: 0.02 },
  );
  const labObs = new IntersectionObserver(
    (entries) => {
      labVisible = entries[0]?.isIntersecting ?? false;
      sync();
    },
    { threshold: 0.12 },
  );
  if (heroEl) heroObs.observe(heroEl);
  if (labEl) labObs.observe(labEl);

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const onVisibility = () => {
    if (document.hidden) stop();
    else sync();
  };
  const ro = new ResizeObserver(() => {
    resize();
    if (!running) {
      renderer.render(scene, camera);
    }
  });
  ro.observe(host);

  window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);

  // first frame, then reveal
  renderer.render(scene, camera);
  onReady?.();
  onProgress?.(1);
  sync();
  start();

  return {
    setColorway(index: number) {
      colorway = Math.max(0, Math.min(COLORWAYS.length - 1, index));
      const c = COLORWAYS[colorway];
      targetAttenuation.copy(baseAttenuation).lerp(new THREE.Color(c.tint), 0.55);
      coreLight.color.setHex(c.core);
      targetRim.copy(baseRim).lerp(new THREE.Color(c.core), 0.6);
      if (!running) {
        renderer.render(scene, camera);
      }
    },
    dispose() {
      disposed = true;
      stop();
      heroObs.disconnect();
      labObs.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      loaded?.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry.dispose();
        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        for (const entry of materials) {
          const mat = entry as THREE.MeshStandardMaterial;
          if (!mat) continue;
          const textured = mat as unknown as Record<
            string,
            THREE.Texture | undefined
          >;
          for (const slot of Object.keys(textured)) {
            const tex = textured[slot];
            if (tex && (tex as THREE.Texture).isTexture) tex.dispose();
          }
          mat.dispose();
        }
      });
      glassMat.dispose();
      backdropMap?.dispose();
      (backdrop.geometry as THREE.BufferGeometry).dispose();
      (backdrop.material as THREE.Material).dispose();
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}
