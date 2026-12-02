import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const isMobile = () => window.matchMedia('(max-width: 768px)').matches;

// Small wrapper around a WebGL renderer: lighting, resize, pause when off-screen,
// optional orbit controls and a per-frame callback.
export class SceneHost {
  constructor(container, opts = {}) {
    const { fov = 35, controls = false, autoRotate = false, zoom = false, exposure = 1.1 } = opts;
    this.container = container;
    this.callbacks = new Set();
    this.clock = new THREE.Clock();
    this.visible = true;
    this.disposed = false;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile() ? 1.5 : 1.75));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = exposure;
    this.renderer.domElement.className = 'scene-canvas';
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.55;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 400);
    this.camera.position.set(0, 0.6, 9);

    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(5, 6, 6);
    const rim = new THREE.DirectionalLight(0x45dfff, 2.2);
    rim.position.set(-6, 2, -5);
    const fill = new THREE.DirectionalLight(0x087bff, 0.8);
    fill.position.set(-3, -4, 4);
    this.scene.add(key, rim, fill, new THREE.AmbientLight(0x223355, 0.6));
    this.keyLight = key;

    if (controls) {
      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.08;
      this.controls.enablePan = false;
      this.controls.enableZoom = zoom;
      this.controls.minDistance = 3.5;
      this.controls.maxDistance = 16;
      this.controls.autoRotate = autoRotate;
      this.controls.autoRotateSpeed = 1.2;
      this.controls.rotateSpeed = 0.8;
    }

    this.resize = this.resize.bind(this);
    this.loop = this.loop.bind(this);
    this.ro = new ResizeObserver(this.resize);
    this.ro.observe(container);
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      if (this.visible) this.start();
    }, { rootMargin: '120px' });
    this.io.observe(container);
    this.resize();
    this.start();
  }

  onFrame(fn) {
    this.callbacks.add(fn);
    return () => this.callbacks.delete(fn);
  }

  resize() {
    const w = this.container.clientWidth || 1, h = this.container.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.width = w;
    this.height = h;
    this.onResize?.(w, h);
  }

  start() {
    if (this.raf || this.disposed) return;
    this.clock.getDelta();
    this.raf = requestAnimationFrame(this.loop);
  }

  loop() {
    this.raf = null;
    if (this.disposed || !this.visible || document.hidden) {
      if (!this.disposed) setTimeout(() => this.start(), 400);
      return;
    }
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;
    this.callbacks.forEach((fn) => fn(dt, t));
    this.controls?.update();
    this.renderer.render(this.scene, this.camera);
    this.raf = requestAnimationFrame(this.loop);
  }

  // Place the camera so the object fills the view.
  frame(obj, padding = 1.25, dir = new THREE.Vector3(0.55, 0.32, 1)) {
    const box = new THREE.Box3().setFromObject(obj);
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    const fov = THREE.MathUtils.degToRad(this.camera.fov);
    const fit = Math.max(sphere.radius / Math.sin(fov / 2), sphere.radius / Math.sin(Math.atan(Math.tan(fov / 2) * this.camera.aspect)));
    const dist = fit * padding;
    const pos = dir.clone().normalize().multiplyScalar(dist).add(sphere.center);
    this.camera.position.copy(pos);
    this.camera.lookAt(sphere.center);
    if (this.controls) this.controls.target.copy(sphere.center);
    return { center: sphere.center, dist, pos };
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.io.disconnect();
    this.controls?.dispose();
    this.scene.traverse((o) => {
      if (o.isMesh) {
        o.geometry?.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m?.dispose());
      }
    });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}

// Glowing museum platform under a model.
export const makePlatform = (radius = 2.6) => {
  const g = new THREE.Group();
  const ringMat = (color, opacity) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const disc = new THREE.Mesh(new THREE.CircleGeometry(radius, 64), new THREE.MeshBasicMaterial({ color: 0x06244f, transparent: true, opacity: 0.55, depthWrite: false }));
  disc.rotation.x = -Math.PI / 2;
  g.add(disc);
  const rings = [
    [radius, radius * 1.02, 0x45dfff, 0.95],
    [radius * 0.78, radius * 0.785, 0x087bff, 0.7],
    [radius * 1.25, radius * 1.258, 0x00bfff, 0.45],
    [radius * 0.45, radius * 0.47, 0x45dfff, 0.5],
  ];
  rings.forEach(([a, b, c, o]) => {
    const r = new THREE.Mesh(new THREE.RingGeometry(a, b, 96), ringMat(c, o));
    r.rotation.x = -Math.PI / 2;
    g.add(r);
  });
  const dash = new THREE.Mesh(new THREE.RingGeometry(radius * 1.1, radius * 1.14, 64, 1, 0, Math.PI * 1.2), ringMat(0x45dfff, 0.8));
  dash.rotation.x = -Math.PI / 2;
  g.add(dash);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.98, radius, 2.2, 64, 1, true),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying float vy; void main(){ vy = uv.y; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader: 'varying float vy; void main(){ gl_FragColor = vec4(0.1,0.6,1.0, (1.0-vy)*0.18); }',
    })
  );
  beam.position.y = 1.1;
  g.add(beam);
  g.userData.spin = dash;
  return g;
};

export const makeStars = (count = 1500, radius = 120) => {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(radius * (0.6 + Math.random() * 0.4));
    pos.set([v.x, v.y, v.z], i * 3);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xcfe6ff, size: 0.35, sizeAttenuation: true, transparent: true, opacity: 0.85, depthWrite: false }));
};
