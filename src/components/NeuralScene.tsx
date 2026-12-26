// The carousel supplies time and pointer coordinates, including during redraws while paused.
export function createNetwork(el:HTMLCanvasElement,light:boolean){
 const ctx=el.getContext("2d");
 if(!ctx)return ()=>{};
 const c=ctx;
     const tau = Math.PI * 2;
    const mint = light ? "#07876a" : "#9fffe1",
      amber = light ? "#b75310" : "#ffa855",
      white = light ? "#164b43" : "#faffff";
    // Stable distribution across theme changes and resizes.
    let seed = 137;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    const nodes = Array.from({ length: 108 }, (_, i) => ({
      a: random() * tau,
      y: random() * 2 - 1,
      r: i % 5 === 0 ? 110 + random() * 66 : 183 + random() * 59,
      radius:
        i % 13 === 2
          ? 5.8
          : i % 11 === 0
            ? 7 + random() * 3
            : 1 + random() * 3.6,
      color: i % 13 === 2 ? amber : i % 8 === 0 ? white : mint,
    }));
    const dust = Array.from({ length: 560 }, () => ({
      a: random() * tau,
      r: 65 + random() * 220,
      s: random() * 1.25,
    }));
    function dot(
      x: number,
      y: number,
      r: number,
      fill: string | CanvasGradient,
    ) {
      c.beginPath();
      c.arc(x, y, r, 0, tau);
      c.fillStyle = fill;
      c.fill();
    }
    function glow(x: number, y: number, r: number, color: string) {
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, color);
      g.addColorStop(1, color + "00");
      dot(x, y, r, g);
    }
    return function draw(t:number,mx:number,my:number,size:number){
 const pixels=Math.round(size*Math.min(1.75,window.devicePixelRatio));
 if(el.width!==pixels||el.height!==pixels){
 el.width=el.height=pixels;
 c.setTransform(pixels/620,0,0,pixels/620,pixels/2,pixels/2);
 }
 const near=mx!==0||my!==0;
 const mobile=size<440,
        spin = t * 0.068 + mx * 0.21,
        tilt = 0.27 * Math.sin(t * 0.24) + my * 0.22;
      const cos = Math.cos(tilt),
        sin = Math.sin(tilt);
      c.clearRect(-340, -340, 680, 680);
      c.save();
      c.translate(mx * 10, my * 10);
      const scale = 1 + 0.018 * Math.sin(t * 1.3);
      c.scale(scale, scale);
      c.globalAlpha = 0.23;
      glow(0, 0, 266, light ? "#45dca9" : "#0aa77d");
      for (let i = 0; i < (mobile ? 230 : dust.length); i++) {
        const d = dust[i],
          a = d.a + t * 0.016,
          r = d.r + 4 * Math.sin(t + d.a * 5);
        c.globalAlpha = 0.35 + 0.28 * Math.sin(i + t);
        dot(r * Math.cos(a), r * Math.sin(a), d.s, i % 6 ? white : amber);
      }
      for (let i = 0; i < 5; i++) {
        c.beginPath();
        c.ellipse(
          0,
          0,
          269 - i * 8,
          54 + i * 17,
          i * 1.22 + spin * 0.43,
          0,
          tau,
        );
        c.strokeStyle = i % 2 ? amber : mint;
        c.lineWidth = 0.95;
        c.globalAlpha = 0.33;
        c.stroke();
      }
      // Rotate in world space, project through a perspective camera, then sort back to front.
      const points = nodes
        .slice(0, mobile ? 68 : 108)
        .map((n, i) => {
          const a = n.a + spin + 0.055 * Math.sin(i + t * 0.66),
            r = n.r + 7 * Math.sin(t * 0.8 + i),
            ring = Math.sqrt(1 - n.y * n.y) * r;
          const depth = ring * Math.sin(a),
            z = depth * cos + n.y * r * sin,
            k = 850 / (850 - z);
          let x = ring * Math.cos(a) * k,
            y = (n.y * r * cos - depth * sin) * k;
          const dx = x - mx * 310,
            dy = y - my * 310,
            force = near ? 0.17 * Math.max(0, 1 - Math.hypot(dx, dy) / 110) : 0;
          x += dx * force;
          y += dy * force;
          return { ...n, x, y, z, k };
        })
        .sort((a, b) => a.z - b.z);
      const limit = mobile ? 182 : 153;
      c.lineWidth = 1;
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j],
            dz = b.z - a.z;
          if (dz > limit) break;
          const dist = Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2 + dz * dz);
          if (dist >= limit) continue;
          c.strokeStyle = a.color;
          c.globalAlpha = (1 - dist / limit) * 0.72 * a.k;
          c.beginPath();
          c.moveTo(a.x, a.y);
          c.lineTo(b.x,b.y);
 c.stroke();
 if((i*7+j)%31===0){
 const phase=(t*.65+i*.31)%1;
 c.globalAlpha=Math.sin(phase*Math.PI)*.95;
 dot(a.x+(b.x-a.x)*phase,a.y+(b.y-a.y)*phase,2,white);
 }
        }
        if (i % 3 === 0) {
          c.globalAlpha = 0.22;
          c.strokeStyle = a.color;
          c.beginPath();
          c.moveTo(a.x, a.y);
          c.lineTo(a.x * 0.36, a.y * 0.36);
          c.stroke();
        }
      }
      for (const { x, y, k, color, radius } of points) {
        const r = radius * k * k;
        c.globalAlpha = Math.min(1, k * k);
        if (r > 4) {
          c.globalAlpha *= 0.25;
          glow(x, y, r * 3, color);
          c.globalAlpha = Math.min(1, k * k);
        }
        dot(x, y, r, color);
        if (r > 5) {
          c.globalAlpha = 0.65;
          dot(x - r * 0.32, y - r * 0.38, r * 0.28, white);
        }
      }
      c.globalAlpha = 0.48;
      glow(0, 0, 140, "#2dffb5");
      const g = c.createRadialGradient(-21, -30, 1, 0, 0, 75);
      g.addColorStop(0, "#ebfff9");
      g.addColorStop(0.19, "#76ffd2");
      g.addColorStop(0.59, "#10be8c");
      g.addColorStop(0.85, "#008868");
      g.addColorStop(0.97, "#73ffce");
      g.addColorStop(1, "#ecfff8");
      c.globalAlpha = 0.97;
      dot(0, 0, 75, g);
      // Counter-rotating facets and highlights on the core.
      for (let j = 0; j < 3; j++) {
        c.beginPath();
        for (let i = 0; i <= 14; i++) {
          const a = spin * (j === 1 ? -1 : 1) + (i * tau) / 14 + j * 0.42,
            r = j === 2 ? 97 : 74 + j * 12;
          const x = r * Math.cos(a),
            y = r * Math.sin(a);
          c.globalAlpha = 0.8;
          dot(x, y, 1.7, j === 2 ? amber : "#fff");
        }
        c.beginPath();
        for (let i = 0; i <= 14; i++) {
          const a =
              spin * (j === 1 ? -1 : 1) +
              ((i * tau) / 14) * (j === 0 ? 4 : 3) +
              j * 0.42,
            r = j === 2 ? 97 : 74 + j * 12;
          c.lineTo(r * Math.cos(a), r * Math.sin(a));
        }
        c.globalAlpha = j === 0 ? 0.26 : 0.45;
        c.strokeStyle = j === 2 ? amber : "#c6fff0";
        c.stroke();
      }
      c.restore();
    }

}
