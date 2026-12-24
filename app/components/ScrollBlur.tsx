"use client";

import { useEffect, useRef } from "react";

export default function ScrollBlur() {
  const overlayRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!media.matches) return;
    const overlay = overlayRef.current;
    if (!overlay) return;
    let lastY = window.scrollY;
    let lastScroll = 0;
    let velocity = 0;
    let frame = 0;
    const animate = () => {
      const currentY = window.scrollY;
      const target = Math.min(Math.abs(currentY - lastY) * 1.8, 10);
      velocity += (target - velocity) * 0.16;
      overlay.style.opacity = String(Math.min(velocity * 0.012, 0.13));
      overlay.style.backdropFilter = `blur(${velocity}px)`;
      lastY = currentY;
      if (velocity > 0.05 || performance.now() - lastScroll < 100) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = 0;
        overlay.style.opacity = "0";
        overlay.style.backdropFilter = "none";
      }
    };
    const onScroll = () => {
      lastScroll = performance.now();
      if (!frame) frame = requestAnimationFrame(animate);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return <div ref={overlayRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[999] hidden opacity-0 lg:block" />;
}
