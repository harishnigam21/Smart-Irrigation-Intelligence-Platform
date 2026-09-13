"use client";

import { useRef } from "react";

export function useSwipe({
  onSwipeLeft,
  onSwipeRight,
  threshold = 60,
  dragThreshold = 8,
}: {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number;
  dragThreshold?: number;
}) {
  const startX = useRef(0);
  const currentX = useRef(0);
  const dragging = useRef(false);
  const pointerId = useRef<number | null>(null);
  const captured = useRef(false);

  const onPointerDown = (e: React.PointerEvent) => {
    startX.current = e.clientX;
    currentX.current = e.clientX;

    dragging.current = true;
    captured.current = false;
    pointerId.current = e.pointerId;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;

    currentX.current = e.clientX;

    const distance = e.clientX - startX.current;

    // Only capture after actual movement
    if (
      Math.abs(distance) > dragThreshold &&
      !captured.current
    ) {
      e.currentTarget.setPointerCapture(e.pointerId);
      captured.current = true;
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragging.current) return;

    const distance = currentX.current - startX.current;

    if (distance > threshold) {
      onSwipeRight?.();
    } else if (distance < -threshold) {
      onSwipeLeft?.();
    }

    if (
      captured.current &&
      e.currentTarget.hasPointerCapture(e.pointerId)
    ) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    dragging.current = false;
    captured.current = false;
    pointerId.current = null;
  };

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
  };
}