"use client";

import { useRef } from "react";

export default function Magnetic({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  return <span ref={ref} className={`magnetic inline-flex ${className}`}
    onPointerMove={event => { const node = ref.current; if (!node) return; const r = node.getBoundingClientRect();
      node.style.setProperty("--mag-x", `${((event.clientX - r.left) / r.width - .5) * 10}px`);
      node.style.setProperty("--mag-y", `${((event.clientY - r.top) / r.height - .5) * 10}px`); }}
    onPointerLeave={() => { ref.current?.style.setProperty("--mag-x", "0px"); ref.current?.style.setProperty("--mag-y", "0px"); }}>
    {children}
  </span>;
}
