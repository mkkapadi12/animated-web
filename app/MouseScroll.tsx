"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  useScroll,
  useTransform,
  motion,
  AnimatePresence,
} from "framer-motion";

const TOTAL_FRAMES = 80;

// Text overlays: each has a scroll range and position
const TEXT_SECTIONS = [
  {
    id: "hero",
    enterStart: 0,
    enterEnd: 0.06,
    exitStart: 0.14,
    exitEnd: 0.22,
    position: "center",
    label: "Bridal Collection",
    heading: "Born in Gold.",
    subtext: "Where ancient artisanship meets timeless desire.",
  },
  {
    id: "craft",
    enterStart: 0.25,
    enterEnd: 0.33,
    exitStart: 0.45,
    exitEnd: 0.52,
    position: "left",
    label: "Craftsmanship",
    heading: "Thread by\nThread.",
    subtext:
      "Each silk tassel is hand-twisted by master karigars — a tradition passed down over five generations in Rajasthan.",
  },
  {
    id: "gold",
    enterStart: 0.52,
    enterEnd: 0.6,
    exitStart: 0.72,
    exitEnd: 0.78,
    position: "right",
    label: "Materials",
    heading: "22K Gold\nHeritage.",
    subtext:
      "Pure 22-karat hallmarked gold. Intricate jhumkas, beaded chains, and kundan rings — every piece a scripture.",
  },
  {
    id: "collection",
    enterStart: 0.8,
    enterEnd: 0.88,
    exitStart: 0.96,
    exitEnd: 1.0,
    position: "center",
    label: "The Collection",
    heading: "Wear the\nLegacy.",
    subtext: "The Rajwada Bridal Set — Now available for bespoke orders.",
    isCTA: true,
  },
];

function useImagePreloader(totalFrames: number) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loaded: HTMLImageElement[] = new Array(totalFrames);
    let loadedCount = 0;

    const loadImage = (index: number) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        const frameNum = String(index + 1).padStart(3, "0");
        img.src = `/video-split/ffout${frameNum}.gif`;
        img.onload = () => {
          loaded[index] = img;
          loadedCount++;
          setProgress(Math.round((loadedCount / totalFrames) * 100));
          resolve();
        };
        img.onerror = () => {
          // fallback: still mark as done
          loadedCount++;
          setProgress(Math.round((loadedCount / totalFrames) * 100));
          resolve();
        };
      });
    };

    // Load first 10 frames immediately for fast first render
    const priorityLoads = Array.from(
      { length: Math.min(10, totalFrames) },
      (_, i) => loadImage(i),
    );

    Promise.all(priorityLoads).then(() => {
      setImages([...loaded]);
    });

    // Load rest in background
    const restLoads = Array.from(
      { length: totalFrames - Math.min(10, totalFrames) },
      (_, i) => loadImage(i + Math.min(10, totalFrames)),
    );

    Promise.all(restLoads).then(() => {
      setImages([...loaded]);
      setIsLoaded(true);
    });
  }, [totalFrames]);

  return { images, progress, isLoaded };
}

function getTextOpacity(
  scrollProgress: number,
  section: (typeof TEXT_SECTIONS)[0],
): number {
  const { enterStart, enterEnd, exitStart, exitEnd } = section;
  if (scrollProgress < enterStart) return 0;
  if (scrollProgress >= enterStart && scrollProgress <= enterEnd) {
    return (scrollProgress - enterStart) / (enterEnd - enterStart);
  }
  if (scrollProgress > enterEnd && scrollProgress <= exitStart) return 1;
  if (scrollProgress > exitStart && scrollProgress <= exitEnd) {
    return 1 - (scrollProgress - exitStart) / (exitEnd - exitStart);
  }
  return 0;
}

export default function MouseScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const { images, progress, isLoaded } = useImagePreloader(TOTAL_FRAMES);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [textOpacities, setTextOpacities] = useState(
    TEXT_SECTIONS.map(() => 0),
  );

  const drawFrame = useCallback(
    (frameIndex: number, imgs: HTMLImageElement[]) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = imgs[frameIndex];
      if (!img) return;

      const { width: cw, height: ch } = canvas;
      ctx.clearRect(0, 0, cw, ch);
      // Match the GIF background color for seamless blending
      ctx.fillStyle = "#8a8a8a";
      ctx.fillRect(0, 0, cw, ch);

      // Object-contain scaling
      const scale = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const x = (cw - drawW) / 2;
      const y = (ch - drawH) / 2;

      ctx.drawImage(img, x, y, drawW, drawH);
    },
    [],
  );

  // Smooth lerp animation loop
  useEffect(() => {
    let running = true;

    const loop = () => {
      if (!running) return;

      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.1) {
        currentFrameRef.current += diff * 0.15; // lerp factor
        const frameIdx = Math.round(currentFrameRef.current);
        const clampedIdx = Math.max(0, Math.min(TOTAL_FRAMES - 1, frameIdx));
        if (images[clampedIdx]) {
          drawFrame(clampedIdx, images);
        }
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      running = false;
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [images, drawFrame]);

  // Update target frame on scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      const frameIdx = Math.round(v * (TOTAL_FRAMES - 1));
      targetFrameRef.current = frameIdx;

      setScrollProgress(v);
      setTextOpacities(TEXT_SECTIONS.map((s) => getTextOpacity(v, s)));
    });
    return unsubscribe;
  }, [scrollYProgress]);

  // Resize canvas to match window
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = 1250;
      canvas.height = 700;
      // Redraw current frame after resize
      const idx = Math.round(currentFrameRef.current);
      if (images[idx]) drawFrame(idx, images);
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [images, drawFrame]);

  // Draw first frame once images start loading
  useEffect(() => {
    if (images[0]) {
      drawFrame(0, images);
    }
  }, [images, drawFrame]);

  const scrollIndicatorOpacity = useTransform(
    scrollYProgress,
    [0, 0.08],
    [1, 0],
  );

  return (
    <div ref={containerRef} className="relative" style={{ height: "500vh" }}>
      {/* Sticky canvas container */}
      <div
        className="sticky! top-0! h-screen! lg:h-[90vh]! xl:h-screen! w-full! overflow-hidden!"
        style={{ background: "#8a8a8a" }}
      >
        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute w-full h-full"
          style={{ display: "block" }}
        />

        {/* Loading overlay */}
        <AnimatePresence>
          {!isLoaded && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center z-50"
              style={{ background: "#8a8a8a" }}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              {/* Logo */}
              <motion.div
                className="mb-10 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h1 className="text-4xl font-bold tracking-tight text-white/90">
                  Bajrang Latkan
                </h1>
              </motion.div>

              {/* Progress bar */}
              <div className="w-40 h-px bg-white/10 relative overflow-hidden rounded-full">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-white/60 rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut" }}
                />
              </div>
              <p className="mt-3 text-xs text-white/25 tabular-nums">
                {progress}%
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Text overlays */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {TEXT_SECTIONS.map((section, i) => {
            const opacity = textOpacities[i] ?? 0;
            const translateY =
              opacity < 1 && textOpacities[i] < 0.5
                ? (1 - opacity * 2) * 24
                : 0;

            return (
              <div
                key={section.id}
                className="absolute! inset-0! flex! items-center! px-8! md:px-16! lg:px-24!"
                style={{
                  justifyContent:
                    section.position === "left"
                      ? "flex-start"
                      : section.position === "right"
                        ? "flex-end"
                        : "center",
                }}
              >
                <div
                  className={`max-w-xs! md:max-w-sm! ${section.position === "center" ? "text-center!" : ""}`}
                  style={{
                    opacity,
                    transform: `translateY(${translateY}px)`,
                    transition: "none",
                  }}
                >
                  {/* Label */}
                  <p className="text-xs! tracking-[0.35em]! text-white/30! uppercase! mb-4! font-medium!">
                    {section.label}
                  </p>

                  {/* Heading */}
                  <h2
                    className="font-bold! leading-none! tracking-tight! text-white/90! mb-5!"
                    style={{
                      fontSize: "clamp(2.5rem, 5vw, 4rem)",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {section.heading}
                  </h2>

                  {/* Subtext */}
                  <p
                    className="text-white/55 font-light leading-relaxed"
                    style={{ fontSize: "clamp(0.85rem, 1.2vw, 1rem)" }}
                  >
                    {section.subtext}
                  </p>

                  {/* CTA Button */}
                  {section.isCTA && (
                    <button
                      className="mt-8! relative group overflow-hidden!"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid white",
                        borderRadius: "999px",
                        padding: "12px 32px",
                        color: "white",
                        fontSize: "0.75rem",
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        cursor: "pointer",
                        backdropFilter: "blur(20px)",
                        WebkitBackdropFilter: "blur(20px)",

                        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLButtonElement;
                        el.style.background = "rgba(255,255,255,0.12)";
                        el.style.borderColor = "rgba(255,255,255,0.4)";
                        el.style.color = "#ffffff";
                        el.style.transform = "scale(1.04)";
                        el.style.boxShadow = "0 0 25px rgba(212,175,55,0.25)";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLButtonElement;
                        el.style.background = "rgba(255,255,255,0.05)";
                        el.style.borderColor = "rgba(255,255,255,0.15)";
                        el.style.color = "rgba(255,255,255,0.85)";
                        el.style.transform = "scale(1)";
                        el.style.boxShadow = "none";
                      }}
                    >
                      {/* subtle glow layer */}
                      <span
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "radial-gradient(circle at center, rgba(212,175,55,0.25), transparent 70%)",
                          opacity: 0,
                          transition: "opacity 0.4s ease",
                          pointerEvents: "none",
                        }}
                        className="group-hover:opacity-100!"
                      />

                      <span style={{ position: "relative", zIndex: 1 }}>
                        Book Bespoke
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute! bottom-10! left-1/2! -translate-x-1/2! z-20! flex! flex-col! items-center! gap-2!"
          style={{ opacity: scrollIndicatorOpacity }}
        >
          <p className="text-[10px]! tracking-[0.4em]! text-white! uppercase!">
            Scroll
          </p>
          <div className="w-px! h-10! bg-linear-to-b! from-white! to-transparent!" />
        </motion.div>

        {/* Subtle vignette */}
        <div
          className="absolute! inset-0! z-0! pointer-events-none!"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(5,5,5,0.7) 100%)",
          }}
        />

        {/* Progress bar at bottom */}
        <div className="absolute! bottom-0! left-0! right-0! h-px! bg-white/5! z-30!">
          <div
            className="h-full! bg-white/20! transition-none!"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
