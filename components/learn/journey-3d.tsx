"use client";
/**
 * Hosts the 3D "How power reaches your home" scene. three.js is imported only
 * when the section comes near the screen, so it never slows the first paint
 * or other pages. If WebGL isn't available the step's icon shows instead; the
 * text panel below always carries the lesson.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import type { JourneyScene } from "./journey-scene";

type Props = {
  step: number;
  title: string;
  stepLabel: string;
  sceneLabel: string;
  hint: string;
  pauseLabel: string;
  playLabel: string;
  fallback: ReactNode;
};

export default function Journey3D({ step, title, stepLabel, sceneLabel, hint, pauseLabel, playLabel, fallback }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<JourneyScene | null>(null);
  const stepRef = useRef(step);
  const [status, setStatus] = useState<"idle" | "ready" | "failed">("idle");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    const start = async () => {
      try {
        const { createJourneyScene } = await import("./journey-scene");
        if (cancelled) return;
        scene.current = createJourneyScene(el, stepRef.current);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("failed");
      }
    };
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        void start();
      },
      { rootMargin: "400px 0px" },
    );
    near.observe(el);
    return () => {
      cancelled = true;
      near.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    stepRef.current = step;
    scene.current?.goTo(step);
  }, [step]);

  useEffect(() => {
    scene.current?.setPaused(paused);
  }, [paused, status]);

  return (
    <div className={`lc-3d is-${status}`}>
      <div ref={host} className="lc-3d-host" role="img" aria-label={`${sceneLabel}: ${title}`} />
      {status !== "ready" && <div className="lc-3d-fallback" aria-hidden="true">{fallback}</div>}
      <p className="lc-3d-chip" aria-hidden="true">
        <span>{stepLabel}</span>
        {title}
      </p>
      {status === "ready" && (
        <>
          <p className="lc-3d-hint" aria-hidden="true">{hint}</p>
          <button
            type="button"
            className="lc-pause"
            onClick={() => setPaused(!paused)}
            aria-pressed={paused}
            aria-label={paused ? playLabel : pauseLabel}
          >
            {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
          </button>
        </>
      )}
    </div>
  );
}
