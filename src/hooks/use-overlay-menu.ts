"use client";

import { useCallback, useEffect } from "react";

const BODY_CLASS = "overlay-menu-open";

export function useOverlayMenu(isOpen: boolean, onClose: () => void) {
  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add(BODY_CLASS);

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove(BODY_CLASS);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);
}
