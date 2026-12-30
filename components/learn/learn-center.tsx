"use client";
/**
 * The Learn page body (/learn and /es/learn), one component for both languages
 * so the two stay identical in structure. Layout: a dark "workbench" band with
 * a sticky topic sidebar (a scrolling chip row on phones) beside the lessons:
 * the interactive house diagram, a seven-step stepper, three calculators, a
 * searchable parts grid, and a safety checklist.
 */
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  AirVent, AlarmSmoke, ArrowRight, Cable, Coffee, CookingPot, EvCharger, Factory, Fan, Flame,
  Gamepad2, Gauge, House, Lamp, Laptop, Microwave, Minus, PanelTop, Plug, PlugZap, Plus,
  Refrigerator, Sandwich, Search, Shirt, ShieldAlert, ShieldCheck, SunMedium, ToggleRight,
  TriangleAlert, Tv, UtilityPole, Wind, Zap, Heater, Building2, type LucideIcon,
} from "lucide-react";
import HouseCircuit from "./house-circuit";
import Journey3D from "./journey-3d";
import { applianceWatts, learnCopy, type ApplianceId, type GearId } from "@/config/learn";
import type { Language as Lang } from "@/lib/i18n/shared";
import { Actions } from "@/components/public";

const sectionIds = ["start", "journey", "trip", "ohms", "cost", "gear", "safety"] as const;
type SectionId = (typeof sectionIds)[number];

const applianceIcon: Record<ApplianceId, LucideIcon> = {
  kettle: CookingPot, microwave: Microwave, toaster: Sandwich, heater: Heater, hairdryer: Wind,
  vacuum: Fan, coffee: Coffee, iron: Shirt, fridge: Refrigerator, windowac: AirVent, tv: Tv,
  laptop: Laptop, console: Gamepad2, lamp: Lamp,
};
const tripAppliances: ApplianceId[] = ["heater", "hairdryer", "kettle", "microwave", "toaster", "vacuum", "coffee", "iron", "windowac", "fridge", "tv", "console", "laptop", "lamp"];
const gearIcon: Record<GearId, LucideIcon> = {
  meter: Gauge, panel: PanelTop, breaker: ToggleRight, gfci: ShieldCheck, afci: Flame, outlet: Plug,
  outlet240: PlugZap, surge: ShieldAlert, ev: EvCharger, smoke: AlarmSmoke, ground: Cable, solar: SunMedium,
};
const gearOrder: GearId[] = ["meter", "panel", "breaker", "gfci", "afci", "outlet", "outlet240", "surge", "ev", "smoke", "ground", "solar"];
const journeyIcon: LucideIcon[] = [Factory, Zap, Building2, UtilityPole, Gauge, PanelTop, Plug];

/** Accent- and case-insensitive text for search. */
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const round = (n: number, step: number) => Math.round(n / step) * step;

function Stepper({
  id, label, value, onChange, step, min, max, unit, lang, hideLabel = false,
}: {
  id: string; label: string; value: number; onChange: (n: number) => void;
  step: number; min: number; max: number; unit?: string; lang: Lang; hideLabel?: boolean;
}) {
  const c = learnCopy[lang].common;
  const set = (n: number) => onChange(Math.min(max, Math.max(min, round(n, step))));
  return (
    <div className="lc-stepper">
      <label htmlFor={id} className={hideLabel ? "sr-only" : undefined}>{label}</label>
      <div className="lc-stepper-row">
        <button type="button" onClick={() => set(value - step)} disabled={value <= min} aria-label={c.minus(label)}>
          <Minus aria-hidden="true" size={18} />
        </button>
        <span className="lc-stepper-value">
          <input
            id={id}
            type="number"
            inputMode="decimal"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (Number.isFinite(n)) onChange(Math.min(max, Math.max(min, n)));
            }}
          />
          {unit && <span aria-hidden="true">{unit}</span>}
        </span>
        <button type="button" onClick={() => set(value + step)} disabled={value >= max} aria-label={c.plus(label)}>
          <Plus aria-hidden="true" size={18} />
        </button>
      </div>
    </div>
  );
}

function Segmented<T extends string | number>({
  label, options, value, onChange, name,
}: { label: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; name: string }) {
  return (
    <fieldset className="lc-segmented">
      <legend className="sr-only">{label}</legend>
      <div>
        {options.map((o) => (
          <label key={String(o.value)} className={o.value === value ? "is-on" : undefined}>
            <input type="radio" name={name} checked={o.value === value} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Section({ id, title, lede, children }: { id: SectionId; title: string; lede?: string; children: ReactNode }) {
  return (
    <section id={id} className="lc-section" aria-labelledby={id + "-title"}>
      <h2 id={id + "-title"} tabIndex={-1}>{title}</h2>
      {lede && <p className="lc-lede">{lede}</p>}
      {children}
    </section>
  );
}

function StepNumber({ n }: { n: number }) {
  return <span className="lc-num" aria-hidden="true">{n}</span>;
}

export default function LearnCenter({ lang = "en" }: { lang?: Lang }) {
  const t = learnCopy[lang];
  const locale = lang === "es" ? "es-US" : "en-US";
  const num = (n: number, digits = 0) => n.toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });

  /* Sidebar: highlight the section in view. */
  const [current, setCurrent] = useState<SectionId>("start");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setCurrent(visible.target.id as SectionId);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* Journey stepper. */
  const [stepIndex, setStepIndex] = useState(0);
  const steps = t.journey.steps;
  const StepIcon = journeyIcon[stepIndex];
  const onStepKey = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (e.key in keys) {
      e.preventDefault();
      const next = (stepIndex + keys[e.key] + steps.length) % steps.length;
      setStepIndex(next);
      document.getElementById(`lc-step-${next}`)?.focus();
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const next = e.key === "Home" ? 0 : steps.length - 1;
      setStepIndex(next);
      document.getElementById(`lc-step-${next}`)?.focus();
    }
  };

  /* Breaker calculator. */
  const [qty, setQty] = useState<Partial<Record<ApplianceId, number>>>({});
  const [rating, setRating] = useState<15 | 20>(15);
  const totalWatts = tripAppliances.reduce((s, a) => s + (qty[a] ?? 0) * applianceWatts[a], 0);
  const tripAmps = totalWatts / 120;
  const tripLevel = tripAmps / rating;
  const tripState = totalWatts === 0 ? "empty" : tripLevel > 1 ? "over" : tripLevel > 0.8 ? "close" : "ok";
  const changeQty = (a: ApplianceId, delta: number) =>
    setQty((q) => ({ ...q, [a]: Math.max(0, Math.min(9, (q[a] ?? 0) + delta)) }));

  /* Ohm's law. */
  const [ohmWatts, setOhmWatts] = useState(1500);
  const [volts, setVolts] = useState<120 | 240>(120);

  /* Energy cost. */
  const [costAppliance, setCostAppliance] = useState<ApplianceId | "custom">("heater");
  const [costWatts, setCostWatts] = useState(applianceWatts.heater);
  const [hours, setHours] = useState(4);
  const [rate, setRate] = useState(32);
  const kwhMonth = (costWatts * hours * 30) / 1000;
  const dollarsMonth = (kwhMonth * rate) / 100;
  const costOptions: (ApplianceId | "custom")[] = ["heater", "windowac", "tv", "console", "coffee", "lamp", "custom"];

  /* Gear search. */
  const [query, setQuery] = useState("");
  const gear = useMemo(() => {
    const q = fold(query.trim());
    return gearOrder.filter((id) => {
      const g = t.gear.items[id];
      return !q || fold(`${g.name} ${g.tag} ${g.body}`).includes(q);
    });
  }, [query, t]);

  const jump = (id: string) => (e: React.MouseEvent) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", "#" + id);
    el.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
  };

  return (
    <div className="lc">
      <div className="lc-layout">
        <nav className="lc-nav" aria-label={t.nav.label}>
          <ul>
            {sectionIds.map((id, i) => (
              <li key={id}>
                <a href={"#" + id} onClick={jump(id)} aria-current={current === id ? "location" : undefined}>
                  <span className="lc-nav-num" aria-hidden="true">{i + 1}</span>
                  {t.nav.sections[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lc-main">
          <header className="lc-hero">
            <p className="lc-eyebrow">{t.hero.eyebrow}</p>
            <h1>{t.hero.title}</h1>
            <p className="lc-lede">{t.hero.lede}</p>
          </header>

          <section id="start" className="lc-section lc-section-flush" aria-labelledby="start-title">
            <h2 id="start-title" className="sr-only" tabIndex={-1}>{t.scene.title}</h2>
            <HouseCircuit lang={lang} />
          </section>

          <div className="lc-lessons">
            <h2 className="lc-subhead">{t.lessonsTitle}</h2>
            <ul>
              {t.lessons.map((l) => (
                <li key={l.target}>
                  <a href={"#" + l.target} onClick={jump(l.target)} className="lc-lesson">
                    <span className="lc-lesson-icon" aria-hidden="true">
                      {l.target === "trip" ? <ToggleRight /> : l.target === "journey" ? <UtilityPole /> : l.target === "gear" ? <ShieldCheck /> : <Gauge />}
                    </span>
                    <span>
                      <strong>{l.title}</strong>
                      <small>{l.meta}</small>
                    </span>
                    <ArrowRight aria-hidden="true" size={18} className="lc-lesson-go" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Section id="journey" title={t.journey.title} lede={t.journey.lede}>
            <Journey3D
              step={stepIndex}
              title={steps[stepIndex].title}
              stepLabel={t.journey.stepOf(stepIndex + 1, steps.length)}
              sceneLabel={t.journey.sceneLabel}
              hint={t.journey.dragHint}
              pauseLabel={t.journey.pause}
              playLabel={t.journey.play}
              fallback={<StepIcon size={72} strokeWidth={1.3} />}
            />
            <div className="lc-track" role="tablist" aria-label={t.journey.title} onKeyDown={onStepKey}>
              <span className="lc-track-line" aria-hidden="true"><span style={{ width: `${(stepIndex / (steps.length - 1)) * 100}%` }} /></span>
              {steps.map((s, i) => (
                <button
                  key={s.title}
                  id={`lc-step-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={i === stepIndex}
                  aria-controls="lc-step-panel"
                  tabIndex={i === stepIndex ? 0 : -1}
                  className={i <= stepIndex ? "lc-track-step is-done" : "lc-track-step"}
                  onClick={() => setStepIndex(i)}
                >
                  <span className="lc-track-box">{i + 1}</span>
                  <span className="lc-track-label">{s.title}</span>
                </button>
              ))}
            </div>
            <div id="lc-step-panel" role="tabpanel" aria-labelledby={`lc-step-${stepIndex}`} className="lc-step-panel">
              <div>
                <p className="lc-step-count">{t.journey.stepOf(stepIndex + 1, steps.length)}</p>
                <h3>{steps[stepIndex].title}</h3>
                <p>{steps[stepIndex].body}</p>
                <div className="lc-step-actions">
                  <button type="button" className="lc-btn" onClick={() => setStepIndex(stepIndex - 1)} disabled={stepIndex === 0}>{t.journey.back}</button>
                  <button type="button" className="lc-btn lc-btn-primary" onClick={() => setStepIndex(stepIndex + 1)} disabled={stepIndex === steps.length - 1}>{t.journey.next}</button>
                </div>
              </div>
            </div>
          </Section>

          <Section id="trip" title={t.trip.title} lede={t.trip.lede}>
            <div className="lc-calc">
              <div className="lc-calc-steps">
                <div className="lc-calc-step">
                  <h3><StepNumber n={1} /> {t.trip.pick}</h3>
                  <ul className="lc-tiles">
                    {tripAppliances.map((a) => {
                      const Icon = applianceIcon[a];
                      const n = qty[a] ?? 0;
                      return (
                        <li key={a} className={n > 0 ? "lc-tile is-on" : "lc-tile"}>
                          <button type="button" className="lc-tile-main" aria-pressed={n > 0} onClick={() => changeQty(a, n > 0 ? -n : 1)}>
                            <Icon aria-hidden="true" size={28} strokeWidth={1.6} />
                            <span>{t.appliances[a]}</span>
                            <small>{num(applianceWatts[a])} W</small>
                          </button>
                          {n > 0 && (
                            <div className="lc-tile-qty" role="group" aria-label={t.trip.qty(t.appliances[a])}>
                              <button type="button" onClick={() => changeQty(a, -1)} aria-label={`${t.trip.remove}: ${t.appliances[a]}`}><Minus aria-hidden="true" size={14} /></button>
                              <span>{n}</span>
                              <button type="button" onClick={() => changeQty(a, 1)} aria-label={`${t.trip.add}: ${t.appliances[a]}`}><Plus aria-hidden="true" size={14} /></button>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div className="lc-calc-step">
                  <h3><StepNumber n={2} /> {t.trip.breaker}</h3>
                  <Segmented name="lc-rating" label={t.trip.breaker} value={rating} onChange={setRating} options={[{ value: 15, label: "15 A" }, { value: 20, label: "20 A" }]} />
                  <p className="lc-hint">{t.trip.breakerNote}</p>
                </div>
              </div>
              <div className={`lc-result is-${tripState}`} aria-live="polite">
                <h3><StepNumber n={3} /> {t.trip.result}</h3>
                <p className="lc-big">
                  <strong>{num(tripAmps, 1)} A</strong>
                  <span>/ {rating} A</span>
                </p>
                <span className="lc-bar" aria-hidden="true">
                  <span style={{ width: `${Math.min(tripLevel, 1.25) / 1.25 * 100}%` }} />
                  <i style={{ left: `${(0.8 / 1.25) * 100}%` }} />
                  <i style={{ left: `${(1 / 1.25) * 100}%` }} />
                </span>
                <p className="lc-sub">{t.trip.total}: {num(totalWatts)} W</p>
                <p className="lc-verdict">
                  {tripState === "over" && <TriangleAlert aria-hidden="true" size={18} />}
                  {tripState === "empty" ? t.trip.empty : tripState === "ok" ? t.trip.ok : tripState === "close" ? t.trip.close : t.trip.over}
                </p>
                <p className="lc-hint">{t.trip.note}</p>
              </div>
            </div>
          </Section>

          <Section id="ohms" title={t.ohms.title} lede={t.ohms.lede}>
            <div className="lc-calc">
              <div className="lc-calc-steps">
                <div className="lc-calc-step">
                  <h3><StepNumber n={1} /> {t.ohms.watts}</h3>
                  <Stepper id={`lc-ohm-watts-${lang}`} label={t.ohms.watts} value={ohmWatts} onChange={setOhmWatts} step={100} min={0} max={12000} unit="W" lang={lang} hideLabel />
                </div>
                <div className="lc-calc-step">
                  <h3><StepNumber n={2} /> {t.ohms.volts}</h3>
                  <Segmented name="lc-volts" label={t.ohms.volts} value={volts} onChange={setVolts} options={[{ value: 120, label: "120 V" }, { value: 240, label: "240 V" }]} />
                </div>
                <div className="lc-analogy">
                  <h3>{t.ohms.analogyTitle}</h3>
                  <ul>{t.ohms.analogy.map((a) => <li key={a}>{a}</li>)}</ul>
                </div>
              </div>
              <div className="lc-result is-ok" aria-live="polite">
                <h3><StepNumber n={3} /> {t.ohms.result}</h3>
                <p className="lc-big"><strong>{num(ohmWatts / volts, 1)} A</strong></p>
                <p className="lc-formula">{t.ohms.formula}: {num(ohmWatts)} ÷ {volts} = {num(ohmWatts / volts, 1)}</p>
                <p className="lc-hint">{t.ohms.at240}</p>
              </div>
            </div>
          </Section>

          <Section id="cost" title={t.cost.title} lede={t.cost.lede}>
            <div className="lc-calc">
              <div className="lc-calc-steps">
                <div className="lc-calc-step">
                  <h3><StepNumber n={1} /> {t.cost.appliance}</h3>
                  <ul className="lc-chips">
                    {costOptions.map((a) => (
                      <li key={a}>
                        <button
                          type="button"
                          aria-pressed={costAppliance === a}
                          onClick={() => {
                            setCostAppliance(a);
                            if (a !== "custom") setCostWatts(applianceWatts[a]);
                          }}
                        >
                          {a === "custom" ? t.cost.custom : t.appliances[a]}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <Stepper id={`lc-cost-watts-${lang}`} label={t.cost.watts} value={costWatts} onChange={(n) => { setCostWatts(n); setCostAppliance("custom"); }} step={10} min={0} max={12000} unit="W" lang={lang} />
                </div>
                <div className="lc-calc-step">
                  <h3><StepNumber n={2} /> {t.cost.hours}</h3>
                  <Stepper id={`lc-cost-hours-${lang}`} label={t.cost.hours} value={hours} onChange={setHours} step={0.5} min={0} max={24} lang={lang} hideLabel />
                </div>
                <div className="lc-calc-step">
                  <h3><StepNumber n={3} /> {t.cost.rate}</h3>
                  <Stepper id={`lc-cost-rate-${lang}`} label={t.cost.rate} value={rate} onChange={setRate} step={1} min={1} max={99} unit="¢" lang={lang} hideLabel />
                  <p className="lc-hint">{t.cost.rateNote}</p>
                </div>
              </div>
              <div className="lc-result is-ok" aria-live="polite">
                <h3><StepNumber n={4} /> {t.cost.result}</h3>
                <p className="lc-big"><strong>${num(dollarsMonth, 2)}</strong><span>{t.cost.perMonth}</span></p>
                <p className="lc-sub">{num(kwhMonth, 1)} {t.cost.kwh} · ${num(dollarsMonth * 12, 0)} {t.cost.perYear}</p>
                <p className="lc-hint">{t.cost.note}</p>
              </div>
            </div>
          </Section>

          <Section id="gear" title={t.gear.title} lede={t.gear.lede}>
            <div className="lc-gear-bar">
              <label className="lc-search">
                <Search aria-hidden="true" size={18} />
                <span className="sr-only">{t.gear.search}</span>
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.gear.search} />
              </label>
              <p className="lc-count" aria-live="polite">{t.gear.count(gear.length)}</p>
            </div>
            {gear.length === 0 && <p className="lc-hint">{t.gear.none}</p>}
            <div className="lc-gear">
              {gearOrder.map((id) => {
                const g = t.gear.items[id];
                const Icon = gearIcon[id];
                return (
                  <details key={id} className="lc-gear-card" hidden={!gear.includes(id)}>
                    <summary>
                      <span className="lc-gear-icon" aria-hidden="true"><Icon size={34} strokeWidth={1.5} /></span>
                      <span className="lc-gear-name">{g.name}</span>
                      <span className="lc-gear-tag">{g.tag}</span>
                    </summary>
                    <p>{g.body}</p>
                    <p className="lc-gear-where"><strong>{t.gear.where}:</strong> {g.where}</p>
                  </details>
                );
              })}
            </div>
          </Section>

          <Section id="safety" title={t.safety.title} lede={t.safety.lede}>
            <div className="lc-safety">
              <div className="lc-safety-col is-ok">
                <h3><ShieldCheck aria-hidden="true" size={22} /> {t.safety.okTitle}</h3>
                <ul>{t.safety.ok.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
              <div className="lc-safety-col is-call">
                <h3><House aria-hidden="true" size={22} /> {t.safety.callTitle}</h3>
                <ul>{t.safety.call.map((s) => <li key={s}>{s}</li>)}</ul>
                <Actions lang={lang} />
              </div>
            </div>
            <div className="lc-emergency" role="note">
              <TriangleAlert aria-hidden="true" size={22} />
              <p><strong>{t.safety.emergencyTitle}.</strong> {t.safety.emergency}</p>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}
