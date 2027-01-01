"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, type AnimationEvent, type PointerEvent, type ReactNode } from "react";
import { categories } from "@/data/menu";

type SwipeNavigationProps = {
  children: ReactNode;
  fixedOverlay?: ReactNode;
};

const swipeThreshold = 56;
const flickThreshold = 24;
const flickVelocity = 0.45;
const transitionDuration = 160;
const routes = ["/", ...categories.map((category) => `/menu/${category.slug}`)];

type PointerStart = {
  id: number;
  x: number;
  y: number;
  lastX: number;
  lastTime: number;
  velocityX: number;
};

export default function SwipeNavigation({ children, fixedOverlay }: SwipeNavigationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const screen = useRef<HTMLDivElement>(null);
  const pointerStart = useRef<PointerStart | null>(null);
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

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (screenIndex < 0 || !event.isPrimary || isNavigating.current) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const target = event.target;
    if (target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable='true'], [role='dialog']")) return;

    if (navigationTimer.current !== null) {
      window.clearTimeout(navigationTimer.current);
      navigationTimer.current = null;
    }
    pointerStart.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocityX: 0,
    };
    lastDelta.current = { x: 0, y: 0 };
    isDragging.current = false;
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current;
    if (!start || start.id !== event.pointerId || isNavigating.current) return;
    if (event.pointerType === "mouse" && event.buttons !== 1) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    const elapsed = Math.max(1, event.timeStamp - start.lastTime);
    start.velocityX = (event.clientX - start.lastX) / elapsed;
    start.lastX = event.clientX;
    start.lastTime = event.timeStamp;
    lastDelta.current = { x: deltaX, y: deltaY };
    if (Math.abs(deltaX) < 8 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.15) return;

    if (!isDragging.current) event.currentTarget.setPointerCapture(event.pointerId);
    isDragging.current = true;
    suppressClick.current = true;
    if (clickTimer.current !== null) window.clearTimeout(clickTimer.current);
    clickTimer.current = window.setTimeout(() => {
      suppressClick.current = false;
      clickTimer.current = null;
    }, 120);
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

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start || start.id !== event.pointerId || !isDragging.current || isNavigating.current) return;

    const deltaX = event.clientX - start.x || lastDelta.current.x;
    const deltaY = event.clientY - start.y || lastDelta.current.y;
    const elapsed = Math.max(1, event.timeStamp - start.lastTime);
    if (event.clientX !== start.lastX) start.velocityX = (event.clientX - start.lastX) / elapsed;
    isDragging.current = false;
    const isForward = deltaX < 0;
    const destination = isForward ? nextHref : previousHref;
    const isQuickFlick = Math.abs(deltaX) >= flickThreshold
      && Math.sign(start.velocityX) === Math.sign(deltaX)
      && Math.abs(start.velocityX) >= flickVelocity;

    if (
      !destination
      || (Math.abs(deltaX) < swipeThreshold && !isQuickFlick)
      || Math.abs(deltaX) <= Math.abs(deltaY) * 1.15
    ) {
      resetScreen();
      return;
    }

    const incomingDirection = isForward ? "right" : "left";
    sessionStorage.setItem(`menu-swipe:${destination}`, incomingDirection);
    isNavigating.current = true;
    const element = screen.current;
    const width = window.innerWidth || 1;
    const remainingDistance = Math.max(0, width - Math.abs(deltaX));
    const navigationDuration = Math.min(
      220,
      Math.max(100, remainingDistance / Math.max(Math.abs(start.velocityX), 1.3)),
    );
    if (element) {
      element.style.transition = `transform ${navigationDuration}ms cubic-bezier(.22,1,.36,1), opacity ${navigationDuration}ms ease`;
      element.style.transform = `translate3d(${isForward ? -width : width}px, 0, 0)`;
      element.style.opacity = ".6";
    }
    navigationTimer.current = window.setTimeout(() => {
      navigationTimer.current = null;
      router.push(destination);
    }, navigationDuration);
  }

  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (!event.animationName.startsWith("swipe-screen-in-")) return;
    event.currentTarget.classList.remove("swipe-enter-left", "swipe-enter-right");
  }

  function cancelPointer(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current?.id !== event.pointerId) return;
    pointerStart.current = null;
    isDragging.current = false;
    if (screen.current?.classList.contains("swipe-drag-active")) resetScreen();
  }

  return (
    <div
      className="swipe-gesture-root"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={cancelPointer}
      onDragStartCapture={(event) => event.preventDefault()}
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
