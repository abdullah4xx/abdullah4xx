import * as THREE from 'three';

/**
 * A dashed chalk icosahedron that the visitor can spin.
 * Everything is drawn with flat materials: no lights, no textures,
 * so the budget stays small and the look matches the rest of the page.
 */
export function mountChalk(root: HTMLElement | null): void {
  if (!root) return;

  const canvas = root.querySelector<HTMLCanvasElement>('canvas');
  const fallback = root.querySelector<HTMLElement>('[data-stage-fallback]');
  if (!canvas) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    root.classList.add('is-flat');
    if (fallback) fallback.hidden = false;
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 5.6);

  const solid = new THREE.Group();
  scene.add(solid);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.78, 0),
    new THREE.MeshBasicMaterial({ color: 0x080808 }),
  );
  solid.add(core);

  const edgeGeometry = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.8, 0));
  const edges = new THREE.LineSegments(
    edgeGeometry,
    new THREE.LineDashedMaterial({
      color: 0xefedf8,
      transparent: true,
      opacity: 0.62,
      dashSize: 0.11,
      gapSize: 0.075,
    }),
  );
  edges.computeLineDistances();
  solid.add(edges);

  const vertexGeometry = new THREE.BufferGeometry();
  const outer = new THREE.IcosahedronGeometry(1.8, 0);
  vertexGeometry.setAttribute('position', outer.getAttribute('position').clone());
  const vertices = new THREE.Points(
    vertexGeometry,
    new THREE.PointsMaterial({
      color: 0xe6e865,
      size: 0.085,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.95,
    }),
  );
  solid.add(vertices);

  const dustCount = window.innerWidth < 700 ? 130 : 240;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i += 1) {
    const radius = 2.7 + Math.random() * 2.6;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    dustPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    dustPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    dustPositions[i * 3 + 2] = radius * Math.cos(phi);
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dust = new THREE.Points(
    dustGeometry,
    new THREE.PointsMaterial({
      color: 0xefedf8,
      size: 0.032,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.4,
    }),
  );
  scene.add(dust);

  solid.rotation.set(-0.28, 0.5, 0.1);
  dust.rotation.set(0.4, 0.2, 0);

  const resize = (): void => {
    const width = root.clientWidth;
    const height = root.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const radius = 1.95;
    const half = Math.tan((camera.fov * Math.PI) / 360);
    const vertical = radius / half;
    const horizontal = radius / (half * Math.max(camera.aspect, 0.2));
    camera.position.z = Math.max(vertical, horizontal) * 1.18;
    camera.updateProjectionMatrix();
  };
  resize();

  const observer = new ResizeObserver(resize);
  observer.observe(root);

  let velocityX = 0;
  let velocityY = 0;
  let dragging = false;
  let pointerX = 0;
  let pointerY = 0;
  let visible = true;

  const onDown = (event: PointerEvent): void => {
    dragging = true;
    pointerX = event.clientX;
    pointerY = event.clientY;
    canvas.setPointerCapture(event.pointerId);
    root.classList.add('is-grabbing');
  };

  const onMove = (event: PointerEvent): void => {
    if (!dragging) return;
    const dx = event.clientX - pointerX;
    const dy = event.clientY - pointerY;
    pointerX = event.clientX;
    pointerY = event.clientY;
    solid.rotation.y += dx * 0.007;
    solid.rotation.x += dy * 0.007;
    velocityY = dx * 0.004;
    velocityX = dy * 0.004;
  };

  const onUp = (event: PointerEvent): void => {
    dragging = false;
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    root.classList.remove('is-grabbing');
  };

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  const intersection = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    },
    { rootMargin: '120px' },
  );
  intersection.observe(root);

  let frame = 0;
  let previous = performance.now();

  const render = (now: number): void => {
    frame = requestAnimationFrame(render);
    const delta = Math.min((now - previous) / 16.67, 2.4);
    previous = now;
    if (!visible || document.hidden) return;

    if (!dragging) {
      solid.rotation.y += velocityY * delta;
      solid.rotation.x += velocityX * delta;
      velocityX *= 0.94;
      velocityY *= 0.94;
      if (!reduce) solid.rotation.y += 0.0026 * delta;
    }
    dust.rotation.y += (reduce ? 0 : 0.0004) * delta;

    renderer.render(scene, camera);
  };
  frame = requestAnimationFrame(render);

  window.addEventListener('pagehide', () => cancelAnimationFrame(frame), { once: true });
}
