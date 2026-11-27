import React, { useEffect, useMemo, useRef, useState } from "react";
import { timelines, sceneAt } from "../../data/timelines";
import ScienceStage from "../animations/ScienceStage";
import "./scanner-science-animation.css";

/**
 * Reusable, full-duration recreation of the two Scanner science animations.
 * Props: animation='gammaImaging'|'radioactivity', autoPlay=false, onComplete,
 * onTimeUpdate(seconds), className, showControls=true.
 */
export default function ScannerScienceAnimation({
  animation = "gammaImaging",
  autoPlay = false,
  onComplete,
  onTimeUpdate,
  className = "",
  showControls = true,
}) {
  const timeline = timelines[animation] || timelines.gammaImaging;
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const [muted, setMuted] = useState(true);
  const raf = useRef(0);
  const last = useRef(0);
  const timeRef = useRef(0);
  const scene = useMemo(() => sceneAt(timeline, time), [timeline, time]);
  useEffect(() => {
    timeRef.current = time;
    onTimeUpdate?.(time);
  }, [time, onTimeUpdate]);
  useEffect(() => {
    if (!playing) return;
    let cancelled = false;
    const tick = (now) => {
      if (cancelled) return;
      if (!last.current) last.current = now;
      const delta = (now - last.current) / 1000;
      last.current = now;
      const next = Math.min(timeline.duration, timeRef.current + delta);
      timeRef.current = next;
      setTime(next);
      if (next >= timeline.duration) {
        setPlaying(false);
        last.current = 0;
        onComplete?.();
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf.current);
      last.current = 0;
    };
  }, [playing, timeline.duration, onComplete]);
  useEffect(() => {
    setTime(0);
    timeRef.current = 0;
    setPlaying(autoPlay);
  }, [animation, autoPlay]);
  const seek = (v) => {
    const n = Math.max(0, Math.min(timeline.duration, Number(v)));
    setTime(n);
    timeRef.current = n;
  };
  const fmt = (s) =>
    `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  return (
    <section className={`scanner-science-animation ${className}`}>
      <ScienceStage
        scene={scene}
        progress={(time - scene.start) / (scene.end - scene.start)}
      />
      {showControls && (
        <div className="ssa-controls">
          <div className="ssa-control-row">
            <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
              aria-label={playing ? "Pause animation" : "Play animation"}
            >
              {playing ? "Ⅱ" : "▶"}
            </button>
            <button
              type="button"
              onClick={() => {
                seek(0);
                setPlaying(false);
              }}
              aria-label="Restart animation"
            >
              ↺
            </button>
            <span className="ssa-time">
              {fmt(time)} / {fmt(timeline.duration)}
            </span>
            <span className="ssa-spacer" />
            <span className="ssa-scene">{scene.title}</span>
          </div>
          <input
            className="ssa-scrubber"
            type="range"
            min="0"
            max={timeline.duration}
            step="0.05"
            value={time}
            onChange={(e) => seek(e.target.value)}
            aria-label="Animation timeline"
            style={{ "--ssa-progress": `${(time / timeline.duration) * 100}%` }}
          />
          <div className="ssa-bottom">
            <span>{fmt(scene.start)}</span>
            <span>{fmt(scene.end)}</span>
            <span>{timeline.fps} FPS source timing · Full duration</span>
          </div>
        </div>
      )}
    </section>
  );
}
