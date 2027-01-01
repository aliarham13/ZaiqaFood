"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type AnimationEvent, type ReactNode, type TouchEvent } from "react";
import { categories } from "@/data/menu";

type SwipeNavigationProps = {
  children: ReactNode;
  fixedOverlay?: ReactNode;
};

const swipeThreshold = 56;
const transitionDuration = 180;
const routes = ["/", ...categories.map((category) => `/menu/${category.slug}`)];

export default function SwipeNavigation({ children, fixedOverlay }: SwipeNavigationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const screen = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const lastDelta = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const isNavigating = useRef(false);
  const suppressClick = useRef(false);
  const navigationTimer = useRef<number | null>(null);
  const clickTimer = useRef<number | null>(null);
  const screenIndex = routes.indexOf(pathname);
  const previousHref = screenIndex > 0 ? routes[screenIndex - 1] : null;
  const nextHref = screenIndex >= 0 && screenIndex < routes.length - 1 ? routes[screenIndex + 1] : null;

  useEffect(() => {
    const element = screen.current;
    if (!element) return;

    isNavigating.current = false;
    isDragging.current = false;
    element.style.removeProperty("transform");
    element.style.removeProperty("opacity");
    element.style.removeProperty("transition");
    element.classList.remove("swipe-drag-active", "swipe-enter-left", "swipe-enter-right");

    const direction = sessionStorage.getItem(`menu-swipe:${pathname}`);
    if (direction === "left" || direction === "right") {
      sessionStorage.removeItem(`menu-swipe:${pathname}`);
      element.classList.add(`swipe-enter-${direction}`);
    }
  }, [pathname]);

  useEffect(() => () => {
    if (navigationTimer.current !== null) window.clearTimeout(navigationTimer.current);
    if (clickTimer.current !== null) window.clearTimeout(clickTimer.current);
  }, []);

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    if (screenIndex < 0 || event.touches.length !== 1 || isNavigating.current) return;
    const target = event.target;
    if (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable='true'], [role='dialog']")) return;

    if (navigationTimer.current !== null) {
      window.clearTimeout(navigationTimer.current);
      navigationTimer.current = null;
    }
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
    lastDelta.current = { x: 0, y: 0 };
    isDragging.current = false;
  }

  function handleTouchMove(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    if (!start || event.touches.length !== 1 || isNavigating.current) return;

    const touch = event.touches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    lastDelta.current = { x: deltaX, y: deltaY };
    if (Math.abs(deltaX) < 8 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.15) return;

    isDragging.current = true;
    suppressClick.current = true;
    if (clickTimer.current !== null) window.clearTimeout(clickTimer.current);
    clickTimer.current = window.setTimeout(() => {
      suppressClick.current = false;
      clickTimer.current = null;
    }, 350);
    const destination = deltaX < 0 ? nextHref : previousHref;
    const width = window.innerWidth || 1;
    const visibleDelta = destination ? deltaX : deltaX * 0.24;
    const element = screen.current;
    if (!element) return;

    element.classList.add("swipe-drag-active");
    element.style.transition = "none";
    element.style.transform = `translate3d(${visibleDelta}px, 0, 0)`;
    element.style.opacity = destination ? String(1 - Math.min(Math.abs(deltaX) / width * 0.12, 0.12)) : "1";
  }

  function resetScreen() {
    const element = screen.current;
    if (!element) return;

    element.style.transition = `transform ${transitionDuration}ms cubic-bezier(.2,0,0,1), opacity ${transitionDuration}ms ease`;
    element.style.transform = "translate3d(0, 0, 0)";
    element.style.opacity = "1";
    navigationTimer.current = window.setTimeout(() => {
      if (!isNavigating.current) {
        element.style.removeProperty("transform");
        element.style.removeProperty("opacity");
        element.style.removeProperty("transition");
        element.classList.remove("swipe-drag-active");
      }
      navigationTimer.current = null;
    }, transitionDuration);
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || !isDragging.current || isNavigating.current || event.changedTouches.length !== 1) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x || lastDelta.current.x;
    const deltaY = touch.clientY - start.y || lastDelta.current.y;
    isDragging.current = false;
    const isForward = deltaX < 0;
    const destination = isForward ? nextHref : previousHref;

    if (!destination || Math.abs(deltaX) < swipeThreshold || Math.abs(deltaX) <= Math.abs(deltaY) * 1.15) {
      resetScreen();
      return;
    }

    const incomingDirection = isForward ? "right" : "left";
    sessionStorage.setItem(`menu-swipe:${destination}`, incomingDirection);
    isNavigating.current = true;
    const element = screen.current;
    if (element) {
      const width = window.innerWidth || 1;
      element.style.transition = `transform ${transitionDuration}ms cubic-bezier(.2,0,0,1), opacity ${transitionDuration}ms ease`;
      element.style.transform = `translate3d(${isForward ? -width : width}px, 0, 0)`;
      element.style.opacity = ".6";
    }
    navigationTimer.current = window.setTimeout(() => {
      navigationTimer.current = null;
      router.push(destination);
    }, transitionDuration);
  }

  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (!event.animationName.startsWith("swipe-screen-in-")) return;
    event.currentTarget.classList.remove("swipe-enter-left", "swipe-enter-right");
  }

  return (
    <div
      className="swipe-gesture-root"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStart.current = null;
        isDragging.current = false;
        if (screen.current?.classList.contains("swipe-drag-active")) resetScreen();
      }}
      onClickCapture={(event) => {
        if (!suppressClick.current) return;
        suppressClick.current = false;
        if (clickTimer.current !== null) {
          window.clearTimeout(clickTimer.current);
          clickTimer.current = null;
        }
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      <div ref={screen} className="swipe-screen" onAnimationEnd={handleAnimationEnd}>
        {children}
      </div>
      {fixedOverlay}
    </div>
  );
}
