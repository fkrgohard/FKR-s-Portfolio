import { useEffect, useRef, useState } from "react";
import { stageBus } from "./stage-bus";
import type { StageHandle } from "./studio";

type Phase = "idle" | "loading" | "ready" | "off";

/**
 * Device gate: the WebGL stage is a desktop experience.
 * Phones, coarse pointers, small memory budgets and reduced-motion visitors
 * keep the poster hero instead, so the page is never blank and never stutters.
 */
function canRunStage() {
  if (typeof window === "undefined") return false;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (window.innerWidth < 760) return false;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const cores = navigator.hardwareConcurrency ?? 8;
    const memory = nav.deviceMemory ?? 8;
    if (touch && window.innerWidth < 1100) return false;
    if (memory > 0 && memory <= 4) return false;
    if (cores <= 4) return false;
    const probe = document.createElement("canvas");
    const gl =
      probe.getContext("webgl2") ??
      probe.getContext("webgl") ??
      probe.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function StageMount() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handleRef = useRef<StageHandle | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0.12);

  useEffect(() => {
    const root = document.documentElement;

    if (!canRunStage()) {
      root.dataset.stage = "off";
      setPhase("off");
      return;
    }

    root.dataset.stage = "loading";
    setPhase("loading");

    let cancelled = false;
    let stage: StageHandle | null = null;
    let idleHandle: number | null = null;
    let timer: number | null = null;

    const boot = async () => {
      try {
        const mod = await import("./studio");
        if (cancelled || !hostRef.current || !canvasRef.current) return;
        stage = mod.createStage({
          host: hostRef.current,
          canvas: canvasRef.current,
          heroEl: document.getElementById("hero"),
          labEl: document.querySelector<HTMLElement>('[data-stage="lab"]'),
          labRect: () => {
            const el = document.querySelector<HTMLElement>('[data-stage="lab"]');
            return el ? el.getBoundingClientRect() : null;
          },
          onProgress: (value) => {
            if (!cancelled) setProgress(value);
          },
          onReady: () => {
            if (cancelled) return;
            root.dataset.stage = "ready";
            setPhase("ready");
          },
        });
        handleRef.current = stage;
        stage.setColorway(stageBus.get());
      } catch {
        root.dataset.stage = "off";
        setPhase("off");
      }
    };

    const unsubscribe = stageBus.subscribe((index) => {
      handleRef.current?.setColorway(index);
    });

    if (typeof window.requestIdleCallback === "function") {
      idleHandle = window.requestIdleCallback(() => void boot(), { timeout: 1400 });
    } else {
      timer = window.setTimeout(() => void boot(), 600);
    }

    return () => {
      cancelled = true;
      unsubscribe();
      if (idleHandle !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      }
      if (timer !== null) window.clearTimeout(timer);
      stage?.dispose();
      handleRef.current = null;
      delete root.dataset.stage;
    };
  }, []);

  return (
    <>
      <div ref={hostRef} className="stage" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
      {phase === "loading" && (
        <div className="load-chip" role="status" aria-live="polite">
          <span className="load-note">Building the 3D stage</span>
          <span className="load-bar">
            <span style={{ width: `${Math.round(progress * 100)}%` }} />
          </span>
        </div>
      )}
    </>
  );
}
