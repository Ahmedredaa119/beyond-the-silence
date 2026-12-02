import * as THREE from 'three';
import { useEffect, useState } from 'react';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildModel } from './models.js';

// Renders each 3D model once into a transparent PNG so cards and timeline
// nodes get real spacecraft images without loading a WebGL scene per card.

const urls = new Map();
const listeners = new Set();
const queue = [];
let renderer, scene, camera, busy = false;

const VIEWS = {
  voyager: [0.5, 0.35, 1],
  hubble: [0.6, 0.35, 1],
  shuttle: [0.75, 0.5, 1],
  lunarModule: [0.6, 0.25, 1],
  curiosity: [0.9, 0.35, 1],
  rover: [0.9, 0.45, 1],
  cassini: [0.6, 0.25, 1],
  newHorizons: [0.4, 0.45, 1],
  jwst: [0.7, 0.3, 1],
  rocket: [0.3, 0.1, 1],
  astronaut: [0.4, 0.15, 1],
  shuttleStack: [0.9, 0.1, 1],
};

const setup = () => {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(480, 360, false);
  renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.6;
  const key = new THREE.DirectionalLight(0xffffff, 2.8);
  key.position.set(5, 6, 6);
  const rim = new THREE.DirectionalLight(0x45dfff, 2.4);
  rim.position.set(-6, 2, -5);
  scene.add(key, rim, new THREE.AmbientLight(0x334466, 0.8));
  camera = new THREE.PerspectiveCamera(30, 480 / 360, 0.1, 100);
};

const renderOne = (key) => {
  if (!renderer) setup();
  const model = buildModel(key);
  scene.add(model);
  const sphere = new THREE.Box3().setFromObject(model).getBoundingSphere(new THREE.Sphere());
  const dir = new THREE.Vector3(...(VIEWS[key] || [0.5, 0.3, 1])).normalize();
  const dist = (sphere.radius / Math.sin(THREE.MathUtils.degToRad(15))) * 0.98;
  camera.position.copy(dir.multiplyScalar(dist).add(sphere.center));
  camera.lookAt(sphere.center);
  renderer.render(scene, camera);
  const url = renderer.domElement.toDataURL('image/png');
  scene.remove(model);
  model.traverse((o) => o.isMesh && o.geometry.dispose());
  return url;
};

const pump = () => {
  if (busy || !queue.length) return;
  busy = true;
  const run = () => {
    const key = queue.shift();
    if (key && !urls.has(key)) {
      try {
        urls.set(key, renderOne(key));
      } catch (e) {
        console.warn('Thumbnail failed for', key, e);
        urls.set(key, null);
      }
      listeners.forEach((l) => l());
    }
    if (queue.length) setTimeout(run, 16);
    else busy = false;
  };
  setTimeout(run, 0);
};

export const requestThumb = (key) => {
  if (!key || urls.has(key) || queue.includes(key)) return;
  queue.push(key);
  pump();
};

export const preloadThumbs = (keys) => keys.forEach(requestThumb);

export const useThumbnail = (key) => {
  const [url, setUrl] = useState(() => urls.get(key));
  useEffect(() => {
    const update = () => setUrl(urls.get(key));
    listeners.add(update);
    requestThumb(key);
    update();
    return () => listeners.delete(update);
  }, [key]);
  return url;
};
