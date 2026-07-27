"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Reports true once (and only once) the element is within `rootMargin` of
 * the viewport. Used to defer expensive GSAP/ScrollTrigger setup — which
 * forces synchronous layout reads — for off-screen sections, so it never
 * competes with above-the-fold animations for the main thread on initial
 * load. IntersectionObserver callbacks fire off the main render path, so
 * this naturally spreads that setup work out across scroll time instead of
 * bursting it all at once on mount.
 */
export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  rootMargin = "400px 0px"
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (inView) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, inView]);

  return inView;
}
