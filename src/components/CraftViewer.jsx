import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SceneHost, makePlatform } from '../three/SceneHost.js';
import { buildModel } from '../three/models.js';

// Rotating 3D spacecraft on a glowing platform (drag to rotate).
export default function CraftViewer({ model, className = '', padding = 1.15 }) {
  const ref = useRef(null);
  const hostRef = useRef(null);
  const stateRef = useRef({});

  useEffect(() => {
    const host = new SceneHost(ref.current, { controls: true, autoRotate: true, fov: 32 });
    hostRef.current = host;
    const platform = makePlatform(2.4);
    platform.position.y = -1.9;
    host.scene.add(platform);
    host.controls.minPolarAngle = 0.5;
    host.controls.maxPolarAngle = 1.75;
    host.onFrame((dt, t) => {
      platform.userData.spin.rotation.z += dt * 0.6;
      const s = stateRef.current;
      if (s.current) {
        s.current.position.y = Math.sin(t * 1.2) * 0.08;
        const k = s.current.userData.intro;
        if (k < 1) {
          s.current.userData.intro = Math.min(1, k + dt * 2.2);
          const e = 1 - Math.pow(1 - s.current.userData.intro, 3);
          s.current.scale.setScalar(s.current.userData.fit * (0.6 + 0.4 * e));
          s.current.rotation.y = (1 - e) * -1.5;
        }
      }
    });
    return () => host.dispose();
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const s = stateRef.current;
    if (s.current) {
      host.scene.remove(s.current);
      s.current.traverse((o) => o.isMesh && o.geometry.dispose());
    }
    const m = buildModel(model);
    const box = new THREE.Box3().setFromObject(m);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    m.children[0].position.sub(center);
    const fit = 3.6 / Math.max(size.x, size.y, size.z);
    m.userData.fit = fit;
    m.userData.intro = 0;
    m.scale.setScalar(fit * 0.6);
    host.scene.add(m);
    s.current = m;
    host.camera.position.set(4.2, 1.6, 7.2).multiplyScalar(padding);
    host.controls.target.set(0, -0.2, 0);
  }, [model, padding]);

  return <div ref={ref} className={`craft-viewer ${className}`} />;
}
