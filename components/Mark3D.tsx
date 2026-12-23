"use client";

import { useEffect, useRef } from "react";

/**
 * The JAOCA mark as a lacquered 3D object, for the hero.
 * - The three pieces (J, A, keystone) fly in and lock together on load.
 * - The light and the mark follow the pointer; dragging turns it, and it springs back.
 * - Hovering a piece lifts it toward you; the keystone glows.
 * - It only draws while something is moving, and stops when off screen.
 * With no WebGL, the flat SVG logo underneath stays visible. With reduced motion,
 * it appears assembled and does not follow the pointer.
 */

// Outlines in logo units (y down). The A is two halves that meet along its fold.
const OUTLINE = {
  j: "M601 191 L677 191 L470 470 Q458 486 440 486 L288 486 Q280 486 273 482 L240 462 Q229 455 229 443 Q229 419 246 419 L408 419 Q421 419 429 409 L588 199 Q594 191 601 191",
  l: "M500 486 L640 300 L688 349 L587 480 Q582 486 575 486 L500 486",
  r: "M640 300 L684 241 Q692 231 700 241 L880 486 L802 486 Q795 486 790 480 L688 349 L640 300",
  e: "M686 420 L734 486 L637 486 L686 420",
} as const;
type Piece = keyof typeof OUTLINE;
const PIECES = Object.keys(OUTLINE) as Piece[];

// Where each piece's own centre sits when assembled, and how it starts before assembling.
const HOME: Record<Piece, [number, number]> = { j: [-1.015, 0], l: [0.395, -0.545], r: [2.055, -0.22], e: [1.31, -1.145] };
const REST_Z: Record<Piece, number> = { j: 0, l: 0.12, r: 0.12, e: 0.3 };
// [x, y, z, turnX, turnY, turnZ]
const START: Record<Piece, number[]> = {
  j: [HOME.j[0] - 2.2, HOME.j[1] + 0.6, 2.4, 0, 1.1, 0.2],
  l: [HOME.l[0] - 0.4, HOME.l[1] - 2.2, 1.6, 0.9, 0, -0.3],
  r: [HOME.r[0] + 2.2, HOME.r[1] + 1.2, 1.2, 0, -1.1, 0.3],
  e: [HOME.e[0], HOME.e[1] - 1.4, 3.2, 0, 2.2, 0],
};

export function Mark3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement;
    if (!canvas || !stage) return;
    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      if (disposed) return;
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      } catch {
        return; // no WebGL: the flat logo stays
      }
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const scene = new THREE.Scene();
      const mark = new THREE.Group();
      const camera = new THREE.PerspectiveCamera(28, 1, 1, 60);
      camera.position.z = 16;
      scene.add(mark);

      // A small lit room for the lacquer to reflect.
      const room = new THREE.Scene();
      room.add(new THREE.Mesh(new THREE.BoxGeometry(40, 40, 40), new THREE.MeshBasicMaterial({ color: "#1a0a0d", side: THREE.BackSide })));
      const panel = (w: number, h: number, x: number, y: number, z: number, color: string, power: number) => {
        const m = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, 0.1),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power) }),
        );
        m.position.set(x, y, z);
        m.lookAt(0, 0, 0);
        room.add(m);
      };
      panel(12, 3, 0, 11, 5, "#fff1ea", 9);
      panel(2, 13, -11, 2, 6, "#fff1ea", 6);
      panel(2, 10, 12, 0, 3, "#ff5a5f", 5);
      panel(9, 1.2, 3, -9, 8, "#ff8d86", 2);
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envMap = pmrem.fromScene(room, 0.03).texture;
      scene.environment = envMap;

      const lacquer = (color: string, extra: Record<string, unknown> = {}) =>
        new THREE.MeshPhysicalMaterial({ color, roughness: 0.38, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.12, ...extra });
      // The J is ivory here, as in the site's header, so it reads on the dark hero.
      const paint: Record<Piece, InstanceType<typeof THREE.MeshPhysicalMaterial>> = {
        j: lacquer("#efe6dc", { roughness: 0.32 }),
        l: lacquer("#d01124"),
        r: lacquer("#a80a18"),
        e: lacquer("#530a10", { emissive: "#d80a1a", emissiveIntensity: 0 }),
      };

      const toShape = (d: string) => {
        const s = new THREE.Shape();
        for (const [, c, args] of d.matchAll(/([MLQ])([^MLQ]+)/g)) {
          const n = args.trim().split(/\s+/).map((v, i) => (i % 2 ? 338.5 - Number(v) : Number(v) - 554.5) / 100);
          if (c === "M") s.moveTo(n[0], n[1]);
          else if (c === "L") s.lineTo(n[0], n[1]);
          else s.quadraticCurveTo(n[0], n[1], n[2], n[3]);
        }
        return s;
      };

      const meshes = {} as Record<Piece, InstanceType<typeof THREE.Mesh>>;
      const state = {} as Record<Piece, number[]>;
      const lift: Record<Piece, number> = { j: 0, l: 0, r: 0, e: 0 };
      for (const k of PIECES) {
        const g = new THREE.ExtrudeGeometry(toShape(OUTLINE[k]), {
          depth: 0.62,
          curveSegments: 14,
          bevelThickness: 0.035,
          bevelSize: 0.035,
          bevelOffset: -0.035,
          bevelSegments: 4,
        });
        g.translate(-HOME[k][0], -HOME[k][1], -0.31);
        const m = new THREE.Mesh(g, paint[k]);
        m.castShadow = m.receiveShadow = true;
        m.userData.piece = k;
        mark.add(m);
        meshes[k] = m;
        state[k] = calm.matches ? [HOME[k][0], HOME[k][1], REST_Z[k], 0, 0, 0] : [...START[k]];
      }

      const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.ShadowMaterial({ color: "#14030a", opacity: 0.45 }));
      wall.position.z = -2.2;
      wall.receiveShadow = true;
      scene.add(wall);

      const lamp = new THREE.SpotLight("#fff0e8", 900, 0, 0.62, 0.6, 2);
      lamp.castShadow = true;
      lamp.shadow.mapSize.set(1024, 1024);
      lamp.shadow.radius = 7;
      lamp.shadow.bias = -0.0006;
      lamp.shadow.normalBias = 0.03;
      lamp.shadow.camera.near = 5;
      lamp.shadow.camera.far = 32;
      scene.add(lamp, lamp.target);

      const want = { x: -0.35, y: 0.35, spinX: 0, spinY: 0, hot: "" as Piece | "" };
      const now = { x: -0.35, y: 0.35, spinX: 0, spinY: 0, glow: 0 };
      let running = false;
      let visible = true;
      let last = 0;
      let born = 0;

      const size = () => {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        if (!w || !h) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const half = 16 * Math.tan((Math.PI * 14) / 180) * camera.aspect;
        mark.scale.setScalar(Math.min(1.1, (half * 2 * 0.66) / 6.6));
        wake();
      };

      const frame = (time: number) => {
        const dt = Math.min(0.05, (time - last) / 1000 || 0.016);
        last = time;
        if (!born) born = time;
        const slow = Math.min(1, 0.22 + (time - born) / 1800);
        const k = calm.matches ? 1 : 1 - Math.exp(-dt * 6 * slow);
        let moving = 0;
        const ease = (o: Record<string | number, number>, key: string | number, to: number) => {
          const d = to - o[key];
          o[key] = Math.abs(d) < 0.0004 ? to : o[key] + d * k;
          moving += Math.abs(to - o[key]);
        };
        for (const name of PIECES) {
          const v = state[name];
          const target = [HOME[name][0], HOME[name][1], REST_Z[name], 0, 0, 0];
          for (let n = 0; n < 6; n++) ease(v as unknown as Record<number, number>, n, target[n]);
          ease(lift, name, want.hot === name || (want.hot && (want.hot === "l" || want.hot === "r") && (name === "l" || name === "r")) ? 0.7 : 0);
          const m = meshes[name];
          m.position.set(v[0], v[1], v[2] + lift[name]);
          m.rotation.set(v[3], v[4], v[5]);
        }
        for (const key of ["x", "y", "spinX", "spinY"] as const) ease(now, key, want[key]);
        ease(now, "glow", want.hot === "e" ? 1.1 : 0.35);
        mark.rotation.set(0.1 + now.y * -0.14 + now.spinX, -0.3 + now.x * 0.32 + now.spinY, 0);
        lamp.position.set(now.x * 9, 5 + now.y * 5, 12);
        lamp.target.position.copy(mark.position);
        scene.environmentRotation.set(now.y * 0.25, now.x * 0.9, 0);
        paint.e.emissiveIntensity = now.glow;
        renderer.render(scene, camera);
        running = visible && moving > 0.002;
        if (running) requestAnimationFrame(frame);
      };
      const wake = () => {
        if (!running && visible) {
          running = true;
          last = performance.now();
          requestAnimationFrame(frame);
        }
      };

      // Pointing, hovering a piece, and dragging to turn the mark.
      const ray = new THREE.Raycaster();
      const at = new THREE.Vector2();
      const hit = (e: PointerEvent): Piece | "" => {
        const r = canvas.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return "";
        at.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
        ray.setFromCamera(at, camera);
        const h = ray.intersectObjects(mark.children)[0];
        return h ? (h.object.userData.piece as Piece) : "";
      };
      let grab: { x: number; y: number } | null = null;
      const onMove = (e: PointerEvent) => {
        if (grab) {
          want.spinY = (e.clientX - grab.x) * 0.009;
          want.spinX = e.pointerType === "mouse" ? Math.max(-0.7, Math.min(0.7, (e.clientY - grab.y) * 0.006)) : 0;
          wake();
          return;
        }
        if (e.pointerType !== "mouse" || calm.matches) return;
        const piece = hit(e);
        stage.classList.toggle("over", piece !== "");
        if (want.hot !== piece) want.hot = piece;
        want.x = (e.clientX / window.innerWidth) * 2 - 1;
        want.y = 1 - (e.clientY / window.innerHeight) * 2;
        wake();
      };
      const onDown = (e: PointerEvent) => {
        if (e.button) return;
        if (e.pointerType === "mouse") e.preventDefault();
        grab = { x: e.clientX, y: e.clientY };
        stage.setPointerCapture(e.pointerId);
        stage.classList.add("held");
      };
      const onUp = () => {
        if (!grab) return;
        grab = null;
        stage.classList.remove("held");
        want.spinX = want.spinY = 0;
        wake();
      };
      const onLeave = () => {
        want.hot = "";
        stage.classList.remove("over");
        wake();
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      stage.addEventListener("pointerdown", onDown);
      stage.addEventListener("pointerup", onUp);
      stage.addEventListener("pointercancel", onUp);
      stage.addEventListener("pointerleave", onLeave);
      const resizer = new ResizeObserver(size);
      resizer.observe(stage);
      const seen = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        wake();
      });
      seen.observe(stage);
      const lost = () => {
        visible = false;
        stage.classList.remove("gl");
      };
      canvas.addEventListener("webglcontextlost", lost);

      size();
      stage.classList.add("gl");

      cleanup = () => {
        window.removeEventListener("pointermove", onMove);
        stage.removeEventListener("pointerdown", onDown);
        stage.removeEventListener("pointerup", onUp);
        stage.removeEventListener("pointercancel", onUp);
        stage.removeEventListener("pointerleave", onLeave);
        canvas.removeEventListener("webglcontextlost", lost);
        resizer.disconnect();
        seen.disconnect();
        visible = false;
        mark.children.forEach((m) => (m as InstanceType<typeof THREE.Mesh>).geometry.dispose());
        Object.values(paint).forEach((p) => p.dispose());
        envMap.dispose();
        pmrem.dispose();
        renderer.dispose();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <canvas ref={canvasRef} className="mark3d-canvas" aria-hidden="true" />;
}
