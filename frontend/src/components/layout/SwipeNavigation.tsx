"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, type AnimationEvent, type ReactNode, type TouchEvent } from "react";

type SwipeNavigationProps = {
  children: ReactNode;
  currentPath: string;
  previousHref: string | null;
  nextHref: string | null;
};

const swipeThreshold = 56;
const transitionDuration = 200;

export default function SwipeNavigation({
  children,
  currentPath,
  previousHref,
  nextHref,
}: SwipeNavigationProps) {
  const router = useRouter();
  const container = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const navigationTimer = useRef<number | null>(null);
  const navigationStarted = useRef(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;

    navigationStarted.current = false;
    element.classList.remove("swipe-exit-left", "swipe-exit-right", "swipe-enter-left", "swipe-enter-right");
    const direction = sessionStorage.getItem(`menu-swipe:${currentPath}`);
    if (direction === "left" || direction === "right") {
      sessionStorage.removeItem(`menu-swipe:${currentPath}`);
      element.classList.add(`swipe-enter-${direction}`);
    }
  }, [currentPath]);

  useEffect(() => () => {
    if (navigationTimer.current !== null) window.clearTimeout(navigationTimer.current);
  }, []);

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    if (event.touches.length !== 1 || navigationStarted.current) return;
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || navigationStarted.current || event.changedTouches.length !== 1) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < swipeThreshold || Math.abs(deltaX) <= Math.abs(deltaY) * 1.25) return;

    const isForward = deltaX < 0;
    const destination = isForward ? nextHref : previousHref;
    if (!destination) return;

    const direction = isForward ? "left" : "right";
    const incomingDirection = isForward ? "right" : "left";
    sessionStorage.setItem(`menu-swipe:${destination}`, incomingDirection);
    navigationStarted.current = true;
    container.current?.classList.add(`swipe-exit-${direction}`);
    navigationTimer.current = window.setTimeout(() => router.push(destination), transitionDuration);
  }

  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (!event.animationName.startsWith("swipe-in-")) return;
    event.currentTarget.classList.remove("swipe-enter-left", "swipe-enter-right");
  }

  return (
    <div
      ref={container}
      className="swipe-navigation"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => { touchStart.current = null; }}
      onAnimationEnd={handleAnimationEnd}
    >
      {children}
    </div>
  );
}
