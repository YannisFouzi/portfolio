import {
  AmbientLight,
  Box3,
  DirectionalLight,
  Group,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

/**
 * Affiche un modèle .glb dans `host`, en rotation lente, manipulable au doigt ou à la souris.
 * Le rendu tourne uniquement quand le bloc est à l'écran et que l'onglet est visible.
 */
export async function mountModel(host: HTMLElement, url: string): Promise<void> {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    return; // pas de WebGL : l'image d'attente reste en place
  }

  const gltf = await new GLTFLoader().loadAsync(url);
  const model = gltf.scene;

  // recentre et met à l'échelle le modèle pour qu'il tienne dans le cadre, quelle que soit sa taille d'origine
  const box = new Box3().setFromObject(model);
  const size = box.getSize(new Vector3());
  model.position.sub(box.getCenter(new Vector3()));
  const pivot = new Group();
  pivot.add(model);
  pivot.scale.setScalar(2.6 / Math.max(size.x, size.y, size.z));

  const scene = new Scene();
  scene.add(pivot);
  scene.add(new AmbientLight(0xffffff, 2));
  const key = new DirectionalLight(0xffffff, 3);
  key.position.set(10, 10, 5);
  const rim = new DirectionalLight(0x4a90d9, 1.5);
  rim.position.set(-10, -10, -5);
  const front = new DirectionalLight(0xffffff, 2);
  front.position.set(0, 0, 10);
  scene.add(key, rim, front);

  const camera = new PerspectiveCamera(45, 16 / 9, 0.1, 100);
  camera.position.set(0, 0, 5);

  const canvas = renderer.domElement;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (w === 0 || h === 0) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(host);

  // rotation : automatique, puis à la main dès qu'on saisit l'objet
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  canvas.addEventListener('pointerdown', (event) => {
    dragging = true;
    lastX = event.clientX;
    lastY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    pivot.rotation.y += (event.clientX - lastX) * 0.01;
    pivot.rotation.x = Math.max(-0.6, Math.min(0.6, pivot.rotation.x + (event.clientY - lastY) * 0.005));
    lastX = event.clientX;
    lastY = event.clientY;
    if (reduceMotion) renderer.render(scene, camera);
  });
  const release = () => (dragging = false);
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

  let onScreen = false;
  let frame = 0;
  let previous = 0;
  const tick = (now: number) => {
    frame = 0;
    if (!onScreen || document.hidden) return;
    const delta = Math.min((now - previous) / 1000, 0.1);
    previous = now;
    if (!dragging) pivot.rotation.y += delta * 0.7;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(tick);
  };
  const start = () => {
    if (frame !== 0 || reduceMotion) return;
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  };
  new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? false;
    if (onScreen) start();
  }).observe(host);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) start();
  });

  renderer.render(scene, camera);
  host.querySelector('.model__poster')?.remove();
  host.append(canvas);
  const hint = host.querySelector<HTMLElement>('.model__hint');
  if (hint) hint.hidden = false;
}
