import React, { useEffect, useMemo, useState } from "react";
import "./UplinkAnimation.css";

const noop = () => {};

/**
 * Reusable, video-free scientific animation for the Scanner uplink screens.
 *
 * Props:
 *  variant: "gamma-imaging" | "nuclear-decay"
 *  autoPlay: start the sequence automatically (default true)
 *  duration: total playback duration in ms (default 30000)
 *  loop: restart after completion (default false)
 *  onComplete: called once when a non-looping run completes
 *  className: optional wrapper class
 */
export default function UplinkAnimation({
  variant = "gamma-imaging",
  autoPlay = true,
  duration = 30000,
  loop = false,
  onComplete = noop,
  className = "",
}) {
  const [playing, setPlaying] = useState(autoPlay);
  const [progress, setProgress] = useState(0);
  const [runKey, setRunKey] = useState(0);

  const isGamma = variant === "gamma-imaging";
  const phases = useMemo(
    () =>
      isGamma
        ? [
            { at: 0, title: "Gamma-ray hitting CZT", detail: "Photon interaction inside a cadmium zinc telluride detector" },
            { at: 0.34, title: "Compton imaging", detail: "Scattered photons define a possible arrival direction" },
            { at: 0.68, title: "Coded aperture imaging", detail: "A mask pattern is used to reconstruct the source position" },
          ]
        : [
            { at: 0, title: "Atomic nucleus", detail: "Protons and neutrons form the parent nucleus" },
            { at: 0.27, title: "Alpha decay", detail: "An alpha particle leaves the parent nucleus" },
            { at: 0.58, title: "Beta decay", detail: "A neutron converts into a proton, emitting a beta particle" },
            { at: 0.84, title: "Radiation penetration", detail: "Alpha, beta and gamma radiation interact differently with matter" },
          ],
    [isGamma]
  );

  const phaseIndex = phases.reduce((last, phase, i) => (progress >= phase.at ? i : last), 0);
  const phase = phases[phaseIndex];

  useEffect(() => {
    if (!playing) return undefined;
    let raf;
    let start;
    const tick = (now) => {
      if (start === undefined) start = now;
      const next = Math.min(1, (now - start) / Math.max(1000, duration));
      setProgress(next);
      if (next >= 1) {
        if (loop) {
          setProgress(0);
          setRunKey((k) => k + 1);
        } else {
          setPlaying(false);
          onComplete?.();
        }
      } else {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, duration, loop, onComplete, runKey]);

  const restart = () => {
    setProgress(0);
    setRunKey((k) => k + 1);
    setPlaying(true);
  };

  return (
    <section
      className={`uplink-animation ${isGamma ? "uplink-gamma" : "uplink-nuclear"} ${className}`}
      aria-label={phase.title}
    >
      <header className="uplink-header">
        <div className="uplink-kicker">SCANNER · SCIENTIFIC UPLINK</div>
        <h2>{phase.title}</h2>
        <p>{phase.detail}</p>
      </header>

      <div className={`uplink-stage phase-${phaseIndex}`} key={`${variant}-${runKey}`}>
        {isGamma ? <GammaScene phase={phaseIndex} progress={progress} /> : <NuclearScene phase={phaseIndex} progress={progress} />}
      </div>

      <div className="uplink-footer">
        <div className="uplink-phase-labels">
          {phases.map((item, i) => (
            <span key={item.title} className={i === phaseIndex ? "active" : ""}>{item.title}</span>
          ))}
        </div>
        <div className="uplink-progress"><span style={{ width: `${progress * 100}%` }} /></div>
        <div className="uplink-controls">
          <span>{Math.round(progress * 100)}% complete</span>
          <button type="button" onClick={() => setPlaying((v) => !v)}>{playing ? "Pause" : "Resume"}</button>
          <button type="button" onClick={restart}>Replay</button>
        </div>
      </div>
    </section>
  );
}

function GammaScene({ phase, progress }) {
  return (
    <div className="gamma-scene">
      <div className="gamma-detector">
        <div className="detector-top" />
        <div className="detector-side" />
        <div className="detector-front" />
        <span className="anode">ANODE</span><span className="cathode">CATHODE</span>
        <i className="electric-field" />
        <i className="interaction-point" />
      </div>
      <div className="gamma-photon"><span /></div>
      <div className="gamma-caption">{phase === 0 ? "Incoming gamma photon" : phase === 1 ? "Compton scatter paths" : "Coded aperture mask"}</div>
      {phase >= 1 && <div className="scatter-rays"><i /><i /><i /></div>}
      {phase >= 2 && (
        <>
          <div className="aperture-mask">{Array.from({ length: 25 }, (_, i) => <i key={i} />)}</div>
          <div className="reconstruction-map"><span /></div>
          <small className="map-label">Reconstructed source intensity</small>
        </>
      )}
      <div className="gamma-metrics">
        <b>{phase === 0 ? "CZT" : phase === 1 ? "COMPTON" : "APERTURE"}</b>
        <span>{phase === 0 ? "Photon interaction" : phase === 1 ? "Direction estimation" : "Image reconstruction"}</span>
      </div>
      <div className="gamma-sweep" style={{ transform: `translateX(${(progress * 260) % 260}px)` }} />
    </div>
  );
}

function Nucleus({ small = false }) {
  const particles = Array.from({ length: small ? 8 : 20 }, (_, i) => ({
    x: 50 + Math.cos(i * 2.399) * (small ? 19 : 31),
    y: 50 + Math.sin(i * 2.399) * (small ? 19 : 31),
    proton: i % 2 === 0,
  }));
  return <div className={`nucleus ${small ? "small" : ""}`}>{particles.map((p, i) => <i key={i} className={p.proton ? "proton" : "neutron"} style={{ left: `${p.x}%`, top: `${p.y}%` }} />)}</div>;
}

function NuclearScene({ phase, progress }) {
  return (
    <div className="nuclear-scene">
      {phase < 3 ? (
        <>
          <div className="nucleus-wrap"><Nucleus /><span>Parent nucleus</span></div>
          {phase >= 1 && <div className="decay-orbit" />}
          {phase === 1 && <div className="alpha-particle"><Nucleus small /><b>α</b></div>}
          {phase >= 2 && (
            <>
              <div className="daughter-wrap"><Nucleus small /><span>Daughter nucleus</span></div>
              <div className="beta-particle" />
              <div className="neutrino" />
              <div className="decay-equation">{phase === 1 ? "A → A − 4" : "n → p + β + ν"}</div>
            </>
          )}
          <div className="nuclear-glow" />
          <div className="nuclear-description">
            {phase === 0 ? "PROTONS + NEUTRONS" : phase === 1 ? "ALPHA PARTICLE EMISSION" : "BETA PARTICLE + NEUTRINO"}
          </div>
        </>
      ) : (
        <div className="penetration-scene">
          <div className="radiation-row"><b>α Alpha</b><span className="alpha-wave" /><i className="paper" /></div>
          <div className="radiation-row"><b>β Beta</b><span className="beta-wave" /><i className="metal" /></div>
          <div className="radiation-row"><b>γ Gamma</b><span className="gamma-wave" /><i className="concrete" /></div>
          <p>Different radiation types have different penetrating power</p>
        </div>
      )}
      <div className="nuclear-progress-glow" style={{ opacity: 0.35 + progress * 0.55 }} />
    </div>
  );
}
