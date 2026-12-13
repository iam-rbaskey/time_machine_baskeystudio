"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollDepthRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export function ScrollDepthReveal({
  children,
  delayMs = 0,
  className = "",
}: ScrollDepthRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const rafId = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -48px 0px", threshold: 0.08 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`tm-reveal-3d ${className}`}
    >
      {children}
    </div>
  );
}

interface ParallaxFloatPlaneProps {
  children: ReactNode;
  speed?: number;
  tiltDeg?: number;
  depthZ?: number;
  className?: string;
}

export function ParallaxFloatPlane({
  children,
  speed = -0.08,
  tiltDeg = 0,
  depthZ = 0,
  className = "",
}: ParallaxFloatPlaneProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const node = ref.current;
      if (!node) return;
      const scrollY = window.scrollY;
      const clampedY = Math.max(-90, Math.min(90, scrollY * speed));
      const tilt = tiltDeg !== 0 ? tiltDeg + scrollY * (speed * 0.04) : 0;
      node.style.transform = `perspective(1100px) translate3d(0, ${clampedY.toFixed(1)}px, ${depthZ}px) rotate(${tilt.toFixed(2)}deg)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [speed, tiltDeg, depthZ]);

  return (
    <div
      ref={ref}
      style={{
        transform: `perspective(1100px) translate3d(0, 0px, ${depthZ}px) rotate(${tiltDeg}deg)`,
        willChange: "transform",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

interface Tilt3DFrameProps {
  children: ReactNode;
  maxTilt?: number;
  className?: string;
}

export function Tilt3DFrame({
  children,
  maxTilt = 7,
  className = "",
}: Tilt3DFrameProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    const rotateY = px * maxTilt * 2;
    const rotateX = -py * maxTilt * 2;

    node.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`;
  };

  const resetTilt = () => {
    const node = ref.current;
    if (!node) return;
    node.style.transform =
      "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        transform:
          "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
        transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </div>
  );
}
