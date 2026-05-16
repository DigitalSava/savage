export function canUseSmoothMotion() {
  if (typeof window === "undefined") {
    return false;
  }

  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function canUseFinePointer() {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function getCursorStateClassName(isActive: boolean, isVisible: boolean) {
  if (!isVisible) {
    return "h-3 w-3 opacity-0";
  }

  if (isActive) {
    return "h-14 w-14 border border-white bg-transparent opacity-100";
  }

  return "h-4 w-4 bg-white opacity-100";
}
