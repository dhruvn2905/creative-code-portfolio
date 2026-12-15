import { useEffect, useRef } from "react";
import * as THREE from "three";
import { profile, projects } from "@/content/portfolio";

type Props = { onSelect: (i: number) => void; onHover: (i: number | null) => void };

export function Space({ onSelect, onHover }: Props) {
  const mount = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLButtonElement | null)[]>([]);
  const starLabel = useRef<HTMLDivElement>(null);
  const cb = useRef({ onSelect, onHover });
  cb.current = { onSelect, onHover };

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05060f, 0.025);
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 300);
    camera.position.set(0, 4, 18);

    // stars
    const n = 3000, pos = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) pos[i] = (Math.random() - 0.5) * 200;
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0x9fb4ff, size: 0.15 }));
    scene.add(stars);

    // core
    const core = new THREE.Group();
    const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2, 1), new THREE.MeshBasicMaterial({ color: 0x5eead4, wireframe: true }));
    const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4, 0), new THREE.MeshStandardMaterial({ color: 0x111827, emissive: 0x7c3aed, emissiveIntensity: 0.6, flatShading: true }));
    core.add(wire, inner);
    scene.add(core);
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const pl = new THREE.PointLight(0xffffff, 60);
    scene.add(pl);

    const planets = projects.map((p, i) => {
      const r = 5 + i * 1.8;
      const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.01, r + 0.01, 128), new THREE.MeshBasicMaterial({ color: 0x334155, side: THREE.DoubleSide, transparent: true, opacity: 0.5 }));
      ring.rotation.x = Math.PI / 2;
      scene.add(ring);
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.45, 32, 32), new THREE.MeshStandardMaterial({ color: p.color, emissive: p.color, emissiveIntensity: 0.5 }));
      m.userData = { i, r, speed: 0.25 / (1 + i * 0.4), phase: i * 1.3 };
      scene.add(m);
      return m;
    });

    const mouse = new THREE.Vector2(9, 9), target = { x: 0, y: 0 };
    const ray = new THREE.Raycaster();
    let hovered: number | null = null;
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      mouse.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
      target.x = mouse.x; target.y = mouse.y;
    };
    const click = () => { if (hovered !== null) cb.current.onSelect(hovered); };
    el.addEventListener("pointermove", move);
    el.addEventListener("click", click);

    const resize = () => {
      renderer.setSize(el.clientWidth, el.clientHeight);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    const clock = new THREE.Clock();
    const v = new THREE.Vector3();
    let raf = 0;
    const tick = () => {
      const t = clock.getElapsedTime();
      core.rotation.y = t * 0.3; core.rotation.x = t * 0.15;
      inner.rotation.y = -t * 0.6;
      wire.scale.setScalar(1 + Math.sin(t * 2) * 0.04);
      stars.rotation.y = t * 0.01;
      planets.forEach((m) => {
        const { r, speed, phase, i } = m.userData as { r: number; speed: number; phase: number; i: number };
        const a = t * speed + phase;
        m.position.set(Math.cos(a) * r, Math.sin(a * 2) * 0.4, Math.sin(a) * r);
        m.scale.setScalar(hovered === i ? 1.6 : 1);
        const lab = labels.current[i];
        if (lab) {
          v.copy(m.position).project(camera);
          lab.style.transform = `translate(${(v.x * 0.5 + 0.5) * el.clientWidth}px, ${(-v.y * 0.5 + 0.5) * el.clientHeight + 22}px) translateX(-50%)`;
          lab.style.opacity = v.z < 1 ? "1" : "0";
        }
      });
      camera.position.x += (target.x * 6 - camera.position.x) * 0.03;
      camera.position.y += (4 + target.y * 4 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);
      camera.updateMatrixWorld();
      if (starLabel.current) {
        v.copy(camera.up).applyQuaternion(camera.quaternion).multiplyScalar(-3).project(camera);
        starLabel.current.style.transform = `translate(${(v.x * 0.5 + 0.5) * el.clientWidth}px, ${(-v.y * 0.5 + 0.5) * el.clientHeight}px) translateX(-50%)`;
      }
      ray.setFromCamera(mouse, camera);
      const hit = ray.intersectObjects(planets)[0];
      const h = hit ? (hit.object.userData as { i: number }).i : null;
      if (h !== hovered) { hovered = h; cb.current.onHover(h); el.style.cursor = h === null ? "default" : "pointer"; }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("click", click);
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div ref={mount} className="absolute inset-0">
      <div ref={starLabel} className="pointer-events-none absolute left-0 top-0 whitespace-nowrap font-display text-lg font-bold uppercase tracking-[0.3em] text-primary [text-shadow:0_0_12px_currentColor]">
        {profile.starName}
      </div>
      {projects.map((p, i) => (
        <button
          key={p.title}
          ref={(b) => { labels.current[i] = b; }}
          onClick={(e) => { e.stopPropagation(); onSelect(i); }}
          className="absolute left-0 top-0 whitespace-nowrap rounded-full border border-border bg-background/60 px-3 py-1 font-mono text-xs text-foreground backdrop-blur-sm transition-colors hover:border-primary hover:text-primary"
        >
          {p.title}
        </button>
      ))}
    </div>
  );
}
