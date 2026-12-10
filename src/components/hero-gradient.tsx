import { lazy, Suspense, useEffect, useRef, useState } from "react";

const Canvas = lazy(() => import("@/components/hero-gradient-canvas"));

/**
 * Hero background. A still violet wash shows first (and stays if WebGL is unavailable);
 * the moving gradient fades in over it once it has loaded. The whole layer fades out
 * to the page colour at its bottom edge.
 */
export function HeroGradient() {
  const [ready, setReady] = useState(false);
  const [animate, setAnimate] = useState(true);
  const layer = useRef<HTMLDivElement>(null);
  const [atTop, setAtTop] = useState(true);

  // iPhone: Safari colours the strip around the notch from a fixed element at the top edge of the
  // page (it ignores theme-color). While the hero is in view that strip should be the hero's violet,
  // not the page's near-black, so the background runs right up to the notch.
  useEffect(() => {
    const onScroll = () => {
      const height = layer.current?.offsetHeight ?? 600;
      setAtTop(window.scrollY < height * 0.45);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setReady(true);
  }, []);

  return (
    <>
      {atTop ? (
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-[#4a4180]"
          style={{ height: "calc(env(safe-area-inset-top, 0px) + 3px)" }}
        />
      ) : null}
    <div ref={layer} aria-hidden className="hero-gradient pointer-events-none absolute inset-x-0 -top-24 bottom-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_30%_20%,#7a45c9_0%,#4b2c86_45%,#231a3c_85%)]" />
      {ready ? (
        <Suspense fallback={null}>
          <div className="hero-gradient-in absolute inset-0">
            <Canvas animate={animate} />
          </div>
        </Suspense>
      ) : null}
      {/* keeps the headline and buttons readable over the brightest parts */}
      <div className="absolute inset-0 bg-[#111114]/15" />
    </div>
    </>
  );
}
