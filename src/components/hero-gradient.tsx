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

  // iPhone: Safari colours the area around the notch from the page's own background colour
  // (it ignores theme-color, and a fixed strip at the top did not change it). So while the hero
  // is in view the page background itself is the hero's violet; everything below the hero paints
  // its own dark background, so nothing else on the page changes colour.
  useEffect(() => {
    const root = document.documentElement;
    const onScroll = () => {
      const height = layer.current?.offsetHeight ?? 600;
      root.toggleAttribute("data-hero-top", window.scrollY < height * 0.45);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      root.removeAttribute("data-hero-top");
    };
  }, []);

  useEffect(() => {
    setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setReady(true);
  }, []);

  return (
    <>
    <div ref={layer} aria-hidden className="hero-gradient pointer-events-none absolute inset-x-0 -top-24 bottom-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_30%_20%,#7a45c9_0%,#4b2c86_45%,#231a3c_85%)]" />
      {ready ? (
        <Suspense fallback={null}>
          {/* A phone is tall and narrow, so the camera would only see a thin slice of the gradient
                and it reads as one flat colour. There the gradient is drawn two and a half screens wide (the
                same framing as a desktop) and squeezed back to the screen's width, so its light and
                dark bands are all in view. */}
          <div className="hero-gradient-in absolute inset-y-0 left-0 w-full max-md:w-[250%] max-md:origin-left max-md:scale-x-[0.4]">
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
