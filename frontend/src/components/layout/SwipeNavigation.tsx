"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, type PointerEvent, type ReactNode } from "react";
import Header from "@/components/layout/Header";
import SiteFooter from "@/components/layout/SiteFooter";
import { CategoryMenuScreen, HomeMenuScreen } from "@/components/layout/MenuScreens";
import { categories } from "@/data/menu";

type SwipeNavigationProps = {
  children: ReactNode;
  fixedOverlay?: ReactNode;
};

const swipeThreshold = 56;
const flickThreshold = 24;
const flickVelocity = 0.45;
const resetDuration = 180;
const routes = ["/", ...categories.map((category) => `/menu/${category.slug}`)];

type PointerStart = {
  id: number;
  x: number;
  y: number;
  lastX: number;
  lastTime: number;
  velocityX: number;
};

function MenuScreenPreview({ href }: { href: string }) {
  const category = categories.find((item) => `/menu/${item.slug}` === href);
  const screen = href === "/"
    ? <HomeMenuScreen preview />
    : category
      ? <CategoryMenuScreen category={category} preview />
      : null;

  return screen;
}

function resetInlineStyles(element: HTMLElement | null) {
  if (!element) return;
  element.style.removeProperty("transform");
  element.style.removeProperty("transition");
  element.style.removeProperty("top");
}

export default function SwipeNavigation({ children, fixedOverlay }: SwipeNavigationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const screen = useRef<HTMLDivElement>(null);
  const previousPanel = useRef<HTMLDivElement>(null);
  const nextPanel = useRef<HTMLDivElement>(null);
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

  useLayoutEffect(() => {
    isNavigating.current = false;
    isDragging.current = false;
    resetInlineStyles(screen.current);
    for (const panel of [previousPanel.current, nextPanel.current]) {
      resetInlineStyles(panel);
      panel?.classList.remove("swipe-panel-visible");
    }
    screen.current?.classList.remove("swipe-drag-active");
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

    const isForward = deltaX < 0;
    const destination = isForward ? nextHref : previousHref;
    const width = screen.current?.getBoundingClientRect().width || window.innerWidth || 1;
    const visibleDelta = destination ? deltaX : deltaX * 0.24;
    const currentScreen = screen.current;
    const targetPanel = isForward ? nextPanel.current : previousPanel.current;
    const otherPanel = isForward ? previousPanel.current : nextPanel.current;
    if (!currentScreen) return;

    currentScreen.classList.add("swipe-drag-active");
    currentScreen.style.transition = "none";
    currentScreen.style.transform = `translate3d(${visibleDelta}px, 0, 0)`;

    otherPanel?.classList.remove("swipe-panel-visible");
    if (destination && targetPanel) {
      const startingOffset = isForward ? width : -width;
      targetPanel.classList.add("swipe-panel-visible");
      targetPanel.style.top = `${window.scrollY}px`;
      targetPanel.style.transition = "none";
      targetPanel.style.transform = `translate3d(${startingOffset + visibleDelta}px, 0, 0)`;
    }
  }

  function resetScreen() {
    const currentScreen = screen.current;
    const width = currentScreen?.getBoundingClientRect().width || window.innerWidth || 1;
    if (!currentScreen) return;

    currentScreen.style.transition = `transform ${resetDuration}ms cubic-bezier(.22,1,.36,1)`;
    currentScreen.style.transform = "translate3d(0, 0, 0)";
    for (const [panel, offset] of [[previousPanel.current, -width], [nextPanel.current, width]] as const) {
      if (!panel) continue;
      panel.style.transition = `transform ${resetDuration}ms cubic-bezier(.22,1,.36,1)`;
      panel.style.transform = `translate3d(${offset}px, 0, 0)`;
    }

    navigationTimer.current = window.setTimeout(() => {
      if (!isNavigating.current) {
        resetInlineStyles(currentScreen);
        for (const panel of [previousPanel.current, nextPanel.current]) {
          resetInlineStyles(panel);
          panel?.classList.remove("swipe-panel-visible");
        }
        currentScreen.classList.remove("swipe-drag-active");
      }
      navigationTimer.current = null;
    }, resetDuration);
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

    isNavigating.current = true;
    const width = screen.current?.getBoundingClientRect().width || window.innerWidth || 1;
    const remainingDistance = Math.max(0, width - Math.abs(deltaX));
    const duration = Math.min(220, Math.max(100, remainingDistance / Math.max(Math.abs(start.velocityX), 1.3)));
    const transition = `transform ${duration}ms cubic-bezier(.22,1,.36,1)`;
    const currentScreen = screen.current;
    const targetPanel = isForward ? nextPanel.current : previousPanel.current;

    if (currentScreen) {
      currentScreen.style.transition = transition;
      currentScreen.style.transform = `translate3d(${isForward ? -width : width}px, 0, 0)`;
    }
    if (targetPanel) {
      targetPanel.classList.add("swipe-panel-visible");
      targetPanel.style.transition = transition;
      targetPanel.style.transform = "translate3d(0, 0, 0)";
    }
    navigationTimer.current = window.setTimeout(() => {
      navigationTimer.current = null;
      router.push(destination);
    }, duration);
  }

  function cancelPointer(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current?.id !== event.pointerId) return;
    pointerStart.current = null;
    isDragging.current = false;
    if (screen.current?.classList.contains("swipe-drag-active")) resetScreen();
  }

  const pager = (
    <div className="swipe-pager-viewport">
      <div ref={screen} className="swipe-screen swipe-panel-current">
        {children}
        {screenIndex < 0 && <SiteFooter />}
      </div>
      {previousHref && (
        <div
          key={previousHref}
          ref={previousPanel}
          className="swipe-panel swipe-panel-previous"
          aria-hidden="true"
          inert
        >
          <MenuScreenPreview href={previousHref} />
        </div>
      )}
      {nextHref && (
        <div
          key={nextHref}
          ref={nextPanel}
          className="swipe-panel swipe-panel-next"
          aria-hidden="true"
          inert
        >
          <MenuScreenPreview href={nextHref} />
        </div>
      )}
    </div>
  );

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
      {screenIndex >= 0 ? (
        <div className="site-shell menu-shell">
          <div className="ambient-light ambient-light-one" aria-hidden="true" />
          {screenIndex === 0 && <div className="ambient-light ambient-light-two" aria-hidden="true" />}
          <Header />
          {pager}
          <SiteFooter />
        </div>
      ) : pager}
      {fixedOverlay}
    </div>
  );
}
