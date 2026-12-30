"use client";
/**
 * Interactive house wiring diagram for the Learn page. Original SVG drawing:
 * utility pole and transformer, meter, main panel, a lighting circuit through a
 * wall switch, a 20 A kitchen circuit to a GFCI counter outlet, and grounding.
 * Visitors flip the light, the main breaker and appliances; overloading the
 * kitchen circuit trips its breaker after a short delay, like a real thermal
 * trip. Moving current is CSS only and stops for reduced motion or Pause.
 */
import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { applianceWatts, kitchenAppliances, learnCopy, type KitchenAppliance, type PartId } from "@/config/learn";
import type { Language as Lang } from "@/lib/i18n/shared";

const KITCHEN_RATING = 20;
const VOLTS = 120;
const parts: PartId[] = ["meter", "panel", "breakers", "switch", "gfci", "ground"];
/** Highlight boxes around each part, in SVG units. */
const focusBox: Record<PartId, [number, number, number, number]> = {
  meter: [204, 182, 40, 44],
  panel: [240, 194, 80, 116],
  breakers: [250, 232, 52, 62],
  switch: [500, 236, 40, 46],
  gfci: [584, 312, 40, 50],
  ground: [262, 300, 44, 132],
};

export default function HouseCircuit({ lang }: { lang: Lang }) {
  const c = learnCopy[lang].scene;
  const [part, setPart] = useState<PartId>("panel");
  const [light, setLight] = useState(true);
  const [main, setMain] = useState(true);
  const [tripped, setTripped] = useState(false);
  const [gfci, setGfci] = useState(false);
  const [plugged, setPlugged] = useState<Record<KitchenAppliance, boolean>>({ kettle: false, microwave: false, toaster: false });
  const [paused, setPaused] = useState(false);
  const [message, setMessage] = useState(c.status.ready);
  const [resets, setResets] = useState(0);

  const kitchenLive = main && !tripped;
  const outletLive = kitchenLive && !gfci;
  const watts = kitchenAppliances.reduce((sum, a) => sum + (plugged[a] ? applianceWatts[a] : 0), 0);
  const amps = outletLive ? watts / VOLTS : 0;
  const overloaded = amps > KITCHEN_RATING;
  const lampLit = main && light;

  // A real breaker trips on overload after a moment (the thermal element heats
  // up). The timer restarts whenever the load changes.
  useEffect(() => {
    if (!overloaded) return;
    const timer = window.setTimeout(() => {
      setTripped(true);
      setMessage(resets > 0 ? c.status.trippedAgain : c.status.tripped);
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [overloaded, resets, c]);

  const togglePlug = (a: KitchenAppliance) => {
    const next = { ...plugged, [a]: !plugged[a] };
    setPlugged(next);
    const nextAmps = kitchenAppliances.reduce((s, x) => s + (next[x] ? applianceWatts[x] : 0), 0) / VOLTS;
    if (outletLive && nextAmps > KITCHEN_RATING) setMessage(c.status.overload);
    else if (outletLive) setMessage(c.status.ready);
    setPart("breakers");
  };
  const flipLight = () => {
    setLight(!light);
    setMessage(main ? (!light ? c.status.lightOn : c.status.lightOff) : c.status.mainOff);
    setPart("switch");
  };
  const flipMain = () => {
    setMain(!main);
    setMessage(main ? c.status.mainOff : c.status.ready);
    setPart("panel");
  };
  const resetBreaker = () => {
    setTripped(false);
    setResets((n) => n + 1);
    setMessage(watts / VOLTS > KITCHEN_RATING && !gfci && main ? c.status.overload : c.status.reset);
    setPart("breakers");
  };
  const pressGfci = () => {
    const next = !gfci;
    setGfci(next);
    setMessage(next ? c.status.gfci : c.status.ready);
    setPart("gfci");
  };

  const ampsText = amps.toFixed(1);
  const level = amps / KITCHEN_RATING;
  const meterState = level > 1 ? "over" : level > 0.8 ? "close" : "ok";
  const live = (on: boolean) => (on ? "lc-wire is-live" : "lc-wire");
  const [fx, fy, fw, fh] = focusBox[part];

  return (
    <div className={`lc-scene${paused ? " is-paused" : ""}`}>
      <div className="lc-scene-main">
        <div className="lc-stage">
          <svg viewBox="0 0 800 440" role="img" aria-labelledby="lc-scene-title lc-scene-desc" className="lc-svg">
            <title id="lc-scene-title">{c.label}</title>
            <desc id="lc-scene-desc">{c.summary({ main, light: lampLit, kitchen: outletLive, amps: ampsText })}</desc>
            <defs>
              <radialGradient id="lc-glow">
                <stop offset="0" stopColor="#ffd88a" stopOpacity="0.95" />
                <stop offset="1" stopColor="#ffd88a" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Ground and soil */}
            <rect x="0" y="400" width="800" height="40" className="lc-soil" />
            <line x1="0" y1="400" x2="800" y2="400" className="lc-groundline" />
            {/* Utility pole and transformer */}
            <line x1="70" y1="400" x2="70" y2="80" className="lc-pole" />
            <line x1="38" y1="96" x2="102" y2="96" className="lc-pole" />
            <rect x="76" y="118" width="26" height="40" rx="6" className="lc-transformer" />
            <text x="70" y="178" className="lc-label" textAnchor="middle">120/240 V</text>
            {/* Service drop to the meter: utility side, always live */}
            <path d="M100 100 Q160 150 222 192" className="lc-wire is-live lc-service" />
            <path d="M100 100 Q160 150 222 192" className="lc-flow is-live" />
            {/* House */}
            <path d="M196 176 L490 62 L784 176" className="lc-roof" />
            <rect x="210" y="174" width="560" height="226" className="lc-house" />
            <line x1="470" y1="174" x2="470" y2="400" className="lc-wall" />
            {/* Meter */}
            <rect x="210" y="186" width="24" height="36" rx="5" className="lc-device" />
            <circle cx="222" cy="200" r="7" className="lc-dial" />
            {/* Meter to panel */}
            <path d="M234 204 H252" className="lc-wire is-live" />
            {/* Panel with main and two branch breakers */}
            <rect x="248" y="200" width="66" height="104" rx="6" className="lc-panel" />
            <rect x="266" y="208" width="30" height="16" rx="3" className={main ? "lc-breaker is-on" : "lc-breaker"} />
            <rect x="258" y="240" width="22" height="14" rx="3" className={main ? "lc-breaker is-on" : "lc-breaker"} />
            <rect x="258" y="270" width="22" height="14" rx="3" className={kitchenLive ? "lc-breaker is-on" : tripped ? "lc-breaker is-tripped" : "lc-breaker"} />
            <text x="290" y="251" className="lc-tiny">15A</text>
            <text x="290" y="281" className="lc-tiny">20A</text>
            {/* Lighting circuit: panel -> switch -> lamp */}
            <path d="M280 247 H330 V214 H520 V250" className={live(main)} />
            <path d="M280 247 H330 V214 H520 V250" className={main ? "lc-flow is-live" : "lc-flow"} />
            <rect x="508" y="246" width="24" height="30" rx="4" className="lc-device" />
            <rect x="515" y={light ? 252 : 262} width="10" height="10" rx="2" className="lc-toggle" />
            <path d="M532 254 H560 V196 H650 V214" className={live(lampLit)} />
            <path d="M532 254 H560 V196 H650 V214" className={lampLit ? "lc-flow is-live" : "lc-flow"} />
            {lampLit && <circle cx="650" cy="226" r="62" fill="url(#lc-glow)" className="lc-glowdisc" />}
            <circle cx="650" cy="226" r="12" className={lampLit ? "lc-bulb is-lit" : "lc-bulb"} />
            {/* Kitchen circuit: panel -> GFCI outlet */}
            <path d="M280 277 H440 V338 H592" className={live(kitchenLive)} />
            <path d="M280 277 H440 V338 H592" className={kitchenLive && watts > 0 && outletLive ? "lc-flow is-live" : "lc-flow"} />
            <rect x="592" y="318" width="24" height="38" rx="4" className={gfci ? "lc-device is-alert" : "lc-device"} />
            <circle cx="600" cy="330" r="2.5" className="lc-hole" />
            <circle cx="608" cy="330" r="2.5" className="lc-hole" />
            <circle cx="600" cy="346" r="2.5" className="lc-hole" />
            <circle cx="608" cy="346" r="2.5" className="lc-hole" />
            {/* Counter and appliances */}
            <rect x="630" y="356" width="140" height="10" className="lc-counter" />
            <rect x="630" y="366" width="140" height="34" className="lc-cabinet" />
            <g className={plugged.kettle ? (outletLive ? "lc-app is-on" : "lc-app is-dead") : "lc-app is-out"}>
              <path d="M642 356 L646 328 H664 L668 356 Z" />
              <path d="M664 334 Q674 336 670 348" className="lc-app-line" />
            </g>
            <g className={plugged.microwave ? (outletLive ? "lc-app is-on" : "lc-app is-dead") : "lc-app is-out"}>
              <rect x="680" y="322" width="46" height="34" rx="3" />
              <rect x="685" y="328" width="28" height="22" rx="2" className="lc-app-window" />
            </g>
            <g className={plugged.toaster ? (outletLive ? "lc-app is-on" : "lc-app is-dead") : "lc-app is-out"}>
              <rect x="734" y="334" width="30" height="22" rx="5" />
              <line x1="742" y1="338" x2="742" y2="346" className="lc-app-line" />
              <line x1="756" y1="338" x2="756" y2="346" className="lc-app-line" />
            </g>
            {/* Grounding */}
            <path d="M284 304 V420" className="lc-earth" />
            <line x1="274" y1="420" x2="294" y2="420" className="lc-earth" />
            <line x1="278" y1="426" x2="290" y2="426" className="lc-earth" />
            {/* Labels */}
            <text x="204" y="238" className="lc-label" textAnchor="end">{c.parts.meter.name}</text>
            <text x="520" y="292" className="lc-label" textAnchor="middle">{c.parts.switch.name}</text>
            <text x="604" y="378" className="lc-label" textAnchor="end">GFCI</text>
            {/* Highlight around the selected part */}
            <rect x={fx} y={fy} width={fw} height={fh} rx="10" className="lc-focus" />
          </svg>
          <button type="button" className="lc-pause" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={paused ? c.controls.play : c.controls.pause}>
            {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
          </button>
        </div>
        <div className="lc-caption">
          <p className="lc-status" role="status" aria-live="polite">{message}</p>
          <div className={`lc-meter is-${meterState}`}>
            <span className="lc-meter-label">{c.controls.kitchen}</span>
            <span className="lc-meter-value">
              <strong>{ampsText} A</strong> {c.controls.of} {KITCHEN_RATING} A
            </span>
            <span className="lc-bar" aria-hidden="true"><span style={{ width: `${Math.min(level, 1.3) / 1.3 * 100}%` }} /></span>
          </div>
          <div className="lc-controls">
            <button type="button" className="lc-btn" aria-pressed={light} onClick={flipLight}>{c.controls.light}</button>
            <button type="button" className="lc-btn" aria-pressed={main} onClick={flipMain}>{c.controls.main}</button>
            {kitchenAppliances.map((a) => (
              <button key={a} type="button" className="lc-btn" aria-pressed={plugged[a]} onClick={() => togglePlug(a)}>
                {c.controls.plugged}: {c.appliance[a]} <small>{applianceWatts[a].toLocaleString(lang === "es" ? "es-US" : "en-US")} W</small>
              </button>
            ))}
            <button type="button" className="lc-btn lc-btn-test" onClick={pressGfci}>{gfci ? c.controls.gfciReset : c.controls.gfciTest}</button>
            {tripped && (
              <button type="button" className="lc-btn lc-btn-primary" onClick={resetBreaker}>
                <RotateCcw aria-hidden="true" size={16} /> {c.controls.reset}
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="lc-parts">
        <h3 className="lc-parts-title">{c.partsLabel}</h3>
        <ul>
          {parts.map((p) => (
            <li key={p}>
              <button type="button" className="lc-part" aria-pressed={part === p} onClick={() => setPart(p)}>
                <strong>{c.parts[p].name}</strong>
                {part === p && <span>{c.parts[p].blurb}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
