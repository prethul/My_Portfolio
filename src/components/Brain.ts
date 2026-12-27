// Two folded hemispheres, viewed from above. Project the mesh into the
// carousel's canvas so pause, touch, reduced motion and visibility stay in sync.
export function createBrain(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const c = ctx;
  const tau = 2 * Math.PI;
  const mobile = canvas.clientWidth < 440;
  const rows = mobile ? 30 : 48, cols = mobile ? 38 : 64;
  const vertices: {
    x: number; y: number; z: number; side: number;
    ridge: number; i: number; j: number;
    px: number; py: number; depth: number;
  }[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i <= rows; i++) {
      const lat = Math.PI * (i / rows - 0.5);
      const v = Math.sin(lat), r = Math.cos(lat);
      for (let j = 0; j < cols; j++) {
        const angle = tau * j / cols;
        const u = Math.cos(angle) * r, w = Math.sin(angle) * r;
        const fold = Math.sin(13 * u + 3 * Math.cos(6 * v) + 5 * w + side)
          + Math.sin(21 * v + 2 * Math.sin(7 * u + 2 * w));
        const ridge = 1 - 0.15 * Math.exp(-3 * fold * fold);
        vertices.push({
          x: side * (6 + (1 + Math.cos(angle)) * 103 * ridge * (0.96 - 0.09 * v) * Math.pow(r, .78)),
          y: 214 * v * (.92 + .08 * ridge),
          z: 142 * w * ridge,
          ridge, side, i, j, px: 0, py: 0, depth: 0,
        });
      }
    }
  }
  return (time: number, mx: number, my: number, size: number) => {
    const pixels = Math.round(size * Math.min(1.75, devicePixelRatio));
    if (canvas.width !== pixels || canvas.height !== pixels)
      canvas.width = canvas.height = pixels;
    c.setTransform(pixels / 620, 0, 0, pixels / 620, pixels / 2, pixels / 2);
    c.clearRect(-310, -310, 620, 620);
    c.rotate(.18);
    const yaw = .28 * Math.sin(time * .74) + mx * .65, tilt = my * .48 - .18;
    const ca = Math.cos(yaw), sa = Math.sin(yaw), cb = Math.cos(tilt), sb = Math.sin(tilt);
    for (const p of vertices) {
      const z = p.z * ca - p.x * sa;
      p.depth = z * cb + p.y * sb;
      const k = 960 / (960 - p.depth);
      p.px = (p.x * ca + p.z * sa) * k;
      p.py = (p.y * cb - z * sb) * k;
    }
    c.globalCompositeOperation = "lighter";
    for (let n = 0; n < vertices.length; n++) {
      const p = vertices[n];
      if (p.i === rows) continue;
      const next = vertices[n + (p.j === cols - 1 ? 1 - cols : 1)];
      const down = vertices[n + cols];
      const wave = Math.pow(Math.max(0, Math.cos(p.y * .026 + p.x * .012 - time * 2.5)), 12);
      const light = Math.max(.08, (p.depth + 75) / 225) * (p.ridge - .78) * 4;
      c.strokeStyle = c.fillStyle = p.side === 1 ? "#a59aff" : "#54ffdc";
      c.globalAlpha = Math.min(.9, light * (.55 + wave));
      c.lineWidth = mobile ? 1.45 : 1;
      c.beginPath();
      c.moveTo(next.px, next.py);
      c.lineTo(p.px, p.py);
      c.lineTo(down.px, down.py);
      c.stroke();
      if (n % 5 === 0) {
        const radius = 1 + wave * 2;
        c.globalAlpha = Math.min(1, light * 2);
        c.fillRect(p.px - radius, p.py - radius, radius * 2, radius * 2);
      }
    }
    for (const sign of [-1, 1]) {
      c.strokeStyle = c.fillStyle = sign > 0 ? "#85ffe0" : "#b69eff";
      c.globalAlpha = .38;
      c.beginPath();
      c.ellipse(0, 0, 284, 103, sign * .56, 0, tau);
      c.stroke();
      const a = time * .68 + sign * 1.6;
      c.save();
      c.rotate(sign * .56);
      c.globalAlpha = 1;
      c.beginPath();
      c.arc(284 * Math.cos(a), 103 * Math.sin(a), 4, 0, tau);
      c.fill();
      c.restore();
    }
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 1;
  };
}
