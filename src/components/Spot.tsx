"use client";
export default function Spot({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`card ${className}`} onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect();
    const node = e.currentTarget;
    node.style.setProperty("--x", `${e.clientX - r.left}px`); node.style.setProperty("--y", `${e.clientY - r.top}px`);
    node.style.setProperty("--tilt-x", `${((e.clientY - r.top) / r.height - .5) * -3}deg`);
    node.style.setProperty("--tilt-y", `${((e.clientX - r.left) / r.width - .5) * 3}deg`);
  }} onMouseLeave={e => { e.currentTarget.style.setProperty("--tilt-x", "0deg"); e.currentTarget.style.setProperty("--tilt-y", "0deg"); }}>{children}</div>;
}
