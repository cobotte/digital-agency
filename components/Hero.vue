<template>
  <section class="hero">
    <div class="glow-orb glow-1"></div>
    <div class="glow-orb glow-2"></div>
    <div class="content">
      <span class="badge">Bespoke Design & Engineering</span>
      <h1>We shape interfaces<br />with <em>intent</em></h1>
      <p class="sub">Verso is an independent design studio crafting opinionated software interfaces, brand identities, and high-fidelity interactive platforms.</p>
      <div class="actions">
        <NuxtLink to="/work" class="btn">Explore Work</NuxtLink>
        <NuxtLink to="/#contact" class="link">Start Brief →</NuxtLink>
      </div>
    </div>
    <div class="visual" ref="visualContainer">
      <canvas
        ref="canvasRef"
        class="cursor-grab"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointerleave="onPointerUp"
      ></canvas>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const visualContainer = ref<HTMLDivElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);

const rotY = ref(0.4);
const rotX = ref(0.3);
const drag = ref({
  active: false,
  startX: 0,
  startY: 0,
  startRotY: 0,
  startRotX: 0,
});
let animId: number = 0;
let time = 0;

const DEFAULT_MARKERS = [
  { lat: 37.78, lng: -122.42, label: "San Francisco" },
  { lat: 51.51, lng: -0.13, label: "London" },
  { lat: 35.68, lng: 139.69, label: "Tokyo" },
  { lat: -33.87, lng: 151.21, label: "Sydney" },
  { lat: 1.35, lng: 103.82, label: "Singapore" },
  { lat: 55.76, lng: 37.62, label: "Moscow" },
  { lat: -23.55, lng: -46.63, label: "São Paulo" },
  { lat: 19.43, lng: -99.13, label: "Mexico City" },
  { lat: 28.61, lng: 77.21, label: "Delhi" },
  { lat: 36.19, lng: 44.01, label: "Erbil" },
];

const DEFAULT_CONNECTIONS: { from: [number, number]; to: [number, number] }[] = [
  { from: [37.78, -122.42], to: [51.51, -0.13] },
  { from: [51.51, -0.13], to: [35.68, 139.69] },
  { from: [35.68, 139.69], to: [-33.87, 151.21] },
  { from: [37.78, -122.42], to: [1.35, 103.82] },
  { from: [51.51, -0.13], to: [28.61, 77.21] },
  { from: [37.78, -122.42], to: [-23.55, -46.63] },
  { from: [1.35, 103.82], to: [-33.87, 151.21] },
  { from: [28.61, 77.21], to: [36.19, 44.01] },
  { from: [51.51, -0.13], to: [36.19, 44.01] },
];

function latLngToXYZ(
  lat: number,
  lng: number,
  radius: number
): [number, number, number] {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return [
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  ];
}

function rotateY(
  x: number,
  y: number,
  z: number,
  angle: number
): [number, number, number] {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [x * cos + z * sin, y, -x * sin + z * cos];
}

function rotateX(
  x: number,
  y: number,
  z: number,
  angle: number
): [number, number, number] {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [x, y * cos - z * sin, y * sin + z * cos];
}

function project(
  x: number,
  y: number,
  z: number,
  cx: number,
  cy: number,
  fov: number
): [number, number, number] {
  const scale = fov / (fov + z);
  return [x * scale + cx, y * scale + cy, z];
}

const onPointerDown = (e: PointerEvent) => {
  drag.value = {
    active: true,
    startX: e.clientX,
    startY: e.clientY,
    startRotY: rotY.value,
    startRotX: rotX.value,
  };
  if (canvasRef.value) {
    canvasRef.value.setPointerCapture(e.pointerId);
  }
};

const onPointerMove = (e: PointerEvent) => {
  if (!drag.value.active) return;
  const dx = e.clientX - drag.value.startX;
  const dy = e.clientY - drag.value.startY;
  rotY.value = drag.value.startRotY + dx * 0.005;
  rotX.value = Math.max(-1, Math.min(1, drag.value.startRotX + dy * 0.005));
};

const onPointerUp = () => {
  drag.value.active = false;
};

onMounted(() => {
  const canvas = canvasRef.value;
  const container = visualContainer.value;
  if (!canvas || !container) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dots: [number, number, number][] = [];
  const numDots = 1200;
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  for (let i = 0; i < numDots; i++) {
    const theta = (2 * Math.PI * i) / goldenRatio;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / numDots);
    const x = Math.cos(theta) * Math.sin(phi);
    const y = Math.cos(phi);
    const z = Math.sin(theta) * Math.sin(phi);
    dots.push([x, y, z]);
  }

  let width = 0;
  let height = 0;

  const resize = () => {
    width = container.clientWidth;
    height = container.clientHeight || 450;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
  };
  resize();
  window.addEventListener('resize', resize);

  const loop = () => {
    const cx = width / 2;
    const cy = height / 2;
    const radius = Math.min(width, height) * 0.38;
    const fov = 600;

    if (!drag.value.active) {
      rotY.value += 0.0015;
    }

    time += 0.015;

    ctx.clearRect(0, 0, width, height);

    const glowGrad = ctx.createRadialGradient(cx, cy, radius * 0.8, cx, cy, radius * 1.5);
    glowGrad.addColorStop(0, "rgba(0, 229, 153, 0.035)");
    glowGrad.addColorStop(1, "rgba(0, 229, 153, 0)");
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, width, height);

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(0, 229, 153, 0.06)";
    ctx.lineWidth = 1;
    ctx.stroke();

    const ry = rotY.value;
    const rx = rotX.value;

    for (let i = 0; i < dots.length; i++) {
      let [x, y, z] = dots[i];
      x *= radius;
      y *= radius;
      z *= radius;

      [x, y, z] = rotateX(x, y, z, rx);
      [x, y, z] = rotateY(x, y, z, ry);

      if (z > 0) continue;

      const [sx, sy] = project(x, y, z, cx, cy, fov);
      const depthAlpha = Math.max(0.1, 1 - (z + radius) / (2 * radius));
      const dotSize = 1 + depthAlpha * 0.8;

      ctx.beginPath();
      ctx.arc(sx, sy, dotSize, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 229, 153, ${depthAlpha.toFixed(2)})`;
      ctx.fill();
    }

    for (const conn of DEFAULT_CONNECTIONS) {
      const [lat1, lng1] = conn.from;
      const [lat2, lng2] = conn.to;

      let [x1, y1, z1] = latLngToXYZ(lat1, lng1, radius);
      let [x2, y2, z2] = latLngToXYZ(lat2, lng2, radius);

      [x1, y1, z1] = rotateX(x1, y1, z1, rx);
      [x1, y1, z1] = rotateY(x1, y1, z1, ry);
      [x2, y2, z2] = rotateX(x2, y2, z2, rx);
      [x2, y2, z2] = rotateY(x2, y2, z2, ry);

      if (z1 > radius * 0.3 && z2 > radius * 0.3) continue;

      const [sx1, sy1] = project(x1, y1, z1, cx, cy, fov);
      const [sx2, sy2] = project(x2, y2, z2, cx, cy, fov);

      const midX = (x1 + x2) / 2;
      const midY = (y1 + y2) / 2;
      const midZ = (z1 + z2) / 2;
      const midLen = Math.sqrt(midX * midX + midY * midY + midZ * midZ);
      const arcHeight = radius * 1.25;
      const elevX = (midX / midLen) * arcHeight;
      const elevY = (midY / midLen) * arcHeight;
      const elevZ = (midZ / midLen) * arcHeight;
      const [scx, scy] = project(elevX, elevY, elevZ, cx, cy, fov);

      ctx.beginPath();
      ctx.moveTo(sx1, sy1);
      ctx.quadraticCurveTo(scx, scy, sx2, sy2);
      ctx.strokeStyle = "rgba(0, 229, 153, 0.35)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const t = (Math.sin(time * 1.2 + lat1 * 0.1) + 1) / 2;
      const tx = (1 - t) * (1 - t) * sx1 + 2 * (1 - t) * t * scx + t * t * sx2;
      const ty = (1 - t) * (1 - t) * sy1 + 2 * (1 - t) * t * scy + t * t * sy2;

      ctx.beginPath();
      ctx.arc(tx, ty, 2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 229, 153, 1)";
      ctx.fill();
    }

    for (const marker of DEFAULT_MARKERS) {
      let [x, y, z] = latLngToXYZ(marker.lat, marker.lng, radius);
      [x, y, z] = rotateX(x, y, z, rx);
      [x, y, z] = rotateY(x, y, z, ry);

      if (z > radius * 0.1) continue;

      const [sx, sy] = project(x, y, z, cx, cy, fov);

      const pulse = Math.sin(time * 2 + marker.lat) * 0.5 + 0.5;
      ctx.beginPath();
      ctx.arc(sx, sy, 4 + pulse * 4, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 229, 153, ${0.2 + pulse * 0.15})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 229, 153, 1)";
      ctx.fill();

      if (marker.label) {
        ctx.font = "10px system-ui, sans-serif";
        ctx.fillStyle = "rgba(0, 229, 153, 0.6)";
        ctx.fillText(marker.label, sx + 8, sy + 3);
      }
    }

    animId = requestAnimationFrame(loop);
  };
  loop();

  onUnmounted(() => {
    window.removeEventListener('resize', resize);
    cancelAnimationFrame(animId);
  });
});
</script>

<style scoped>
.hero {
  min-height: 100vh; display: grid; grid-template-columns: 1.2fr 1fr; align-items: center; gap: 4rem;
  padding: 8rem 4rem 4rem 4rem; position: relative; background: var(--bg);
  overflow: hidden;
}
.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(140px);
  opacity: 0.45;
  z-index: 1;
  pointer-events: none;
}
.glow-1 {
  top: -10%;
  right: -5%;
  width: 50vw;
  height: 50vw;
  background: radial-gradient(circle, rgba(0, 229, 153, 0.15) 0%, transparent 70%);
}
.glow-2 {
  bottom: -15%;
  left: -5%;
  width: 60vw;
  height: 60vw;
  background: radial-gradient(circle, rgba(45, 90, 255, 0.08) 0%, transparent 70%);
}
.content { position: relative; z-index: 2; max-width: 680px; }
.badge {
  display: block; color: var(--accent);
  font-size: 0.72rem; letter-spacing: 0.18em; text-transform: uppercase;
  margin-bottom: 2.2rem; font-weight: 600;
}
.content h1 {
  font-family: var(--font-serif); font-size: clamp(2.8rem, 5.5vw, 4.2rem);
  font-weight: 800; line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 1.5rem; text-transform: uppercase;
}
.content h1 em { font-style: italic; color: var(--accent); font-weight: 400; }
.sub {
  font-size: 0.95rem; color: var(--muted); line-height: 1.8;
  margin-bottom: 3rem; max-width: 480px;
}
.actions { display: flex; gap: 2rem; align-items: center; }
.btn {
  background: rgba(0, 229, 153, 0.1); color: var(--accent); padding: 0.9rem 2.2rem;
  font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase;
  font-weight: 700; border-radius: 0; border: 1px solid rgba(0, 229, 153, 0.35);
  box-shadow: inset 0 0 0 1px rgba(0, 229, 153, 0.08), 0 0 24px rgba(0, 229, 153, 0.08);
  transition: background 0.25s, color 0.25s, transform 0.25s, box-shadow 0.25s;
}
.btn:hover {
  background: var(--accent);
  color: var(--text);
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(0, 229, 153, 0.18);
}
.link {
  font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--muted); transition: color 0.25s;
}
.link:hover { color: var(--accent); }

/* RHS Canvas Visualizer */
.visual {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 450px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}
.visual canvas {
  width: 100%;
  height: 100%;
  background: transparent;
  display: block;
}
.cursor-grab {
  cursor: grab;
}
.cursor-grab:active {
  cursor: grabbing;
}

@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; padding: 6rem 1.5rem 3rem 1.5rem; gap: 3.5rem; text-align: center; }
  .content { margin: 0 auto; }
  .actions { justify-content: center; }
  .visual { height: 350px; min-height: 350px; margin-top: 1rem; }
}
</style>
