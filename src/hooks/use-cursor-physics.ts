"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface CursorPoint {
  id: number;
  x: number;
  y: number;
  age: number;
}

export interface CursorPhysicsState {
  x: number;
  y: number;
  velocity: number;
  points: CursorPoint[];
}

const FRAME_MS = 16;

/* Smoothed cursor state with velocity and lightweight trail points */
export function useCursorPhysics(): CursorPhysicsState {
  const shouldReduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorPhysicsState>({
    x: 0,
    y: 0,
    velocity: 0,
    points: [],
  });

  const targetRef = useRef({ x: 0, y: 0 });
  const smoothRef = useRef({ x: 0, y: 0 });
  const prevRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef(0);
  const pointsRef = useRef<CursorPoint[]>([]);
  const nextPointIdRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const maxPointsRef = useRef(14);

  const interpolation = useMemo(() => (shouldReduce ? 1 : 0.18), [shouldReduce]);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setEnabled(!coarse && !shouldReduce);
  }, [shouldReduce]);

  useEffect(() => {
    const setMaxPoints = () => {
      const area = window.innerWidth * window.innerHeight;
      if (area < 500_000) maxPointsRef.current = 8;
      else if (area < 1_000_000) maxPointsRef.current = 12;
      else maxPointsRef.current = 16;
    };

    setMaxPoints();
    window.addEventListener("resize", setMaxPoints);
    return () => window.removeEventListener("resize", setMaxPoints);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: MouseEvent) => {
      targetRef.current.x = event.clientX;
      targetRef.current.y = event.clientY;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const tick = () => {
      if (document.visibilityState === "hidden") {
        frameRef.current = window.requestAnimationFrame(tick);
        return;
      }

      const sx = smoothRef.current.x;
      const sy = smoothRef.current.y;
      const tx = targetRef.current.x;
      const ty = targetRef.current.y;

      const nx = sx + (tx - sx) * interpolation;
      const ny = sy + (ty - sy) * interpolation;

      const dx = nx - prevRef.current.x;
      const dy = ny - prevRef.current.y;
      const speed = Math.sqrt(dx * dx + dy * dy);
      velocityRef.current = speed;

      smoothRef.current.x = nx;
      smoothRef.current.y = ny;
      prevRef.current.x = nx;
      prevRef.current.y = ny;

      const aged = pointsRef.current
        .map((point) => ({ ...point, age: point.age + FRAME_MS }))
        .filter((point) => point.age < 420);

      if (speed > 0.4) {
        aged.push({ id: nextPointIdRef.current++, x: nx, y: ny, age: 0 });
      }

      if (aged.length > maxPointsRef.current) {
        aged.splice(0, aged.length - maxPointsRef.current);
      }

      pointsRef.current = aged;

      setState({
        x: nx,
        y: ny,
        velocity: speed,
        points: aged,
      });

      frameRef.current = window.requestAnimationFrame(tick);
    };

    frameRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    };
  }, [enabled, interpolation]);

  return state;
}
