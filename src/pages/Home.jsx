import { useTheme } from "../components/ThemeContext";
import { Link } from "react-router-dom";
import { Crosshair, LineChart, Target, Layers, ArrowLeftRight, ArrowDown, Wifi, ClipboardList, Building, Map } from "lucide-react";

const metrics = [
  { label: "BUILDING ACCURACY", value: "99.80", unit: "%", badge: "Best Class", icon: Target },
  { label: "FLOOR ACCURACY", value: "99.62", unit: "%", badge: "High Precision", icon: Layers },
  { label: "LONGITUDE MAE", value: "2.94", unit: "m", icon: ArrowLeftRight },
  { label: "LATITUDE MAE", value: "2.33", unit: "m", icon: ArrowDown },
];

const pipeline = [
  { step: "01", title: "WiFi Scan", desc: "520 AP RSSI vector captured", icon: Wifi },
  { step: "02", title: "Preprocess", desc: "Normalize & clean fingerprints", icon: ClipboardList },
  { step: "03", title: "ML Inference", desc: "Random Forest classification", icon: Building },
  { step: "04", title: "Geolocate", desc: "Building, floor & coordinates", icon: Map },
];

const dataset = [
  { label: "TOTAL SAMPLES", value: "21,048" },
  { label: "ACCESS POINTS", value: "520" },
  { label: "BUILDINGS", value: "3" },
  { label: "FLOORS", value: "5" },
  { label: "TRAIN SAMPLES", value: "19,937" },
  { label: "TEST SAMPLES", value: "1,111" },
];

export default function Home() {
  const { isDark } = useTheme();
  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="rounded-2xl border border-[var(--color-base-700)] bg-gradient-to-br from-[var(--color-base-850)] to-[var(--color-base-900)] p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-signal-500)]/5 to-transparent pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-signal-500)]/30 bg-[var(--color-base-800)] mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-amber-signal)]" />
            <span className="text-xs font-mono text-[var(--color-signal-400)] font-semibold tracking-wide">Internship Project</span>
          </div>
          <h1 className="text-4xl font-bold  font-[var(--font-display)] leading-tight mb-2">
            GIS-Driven Indoor Localization<br />Framework
          </h1>
          <p className="text-[var(--color-signal-500)] font-mono text-lg mb-4">WiFi Fingerprinting + Machine Learning</p>
          <p className="text-[var(--color-base-400)] max-w-2xl mb-8 leading-relaxed">
            A geospatial positioning system that maps WiFi signal fingerprints to precise building, floor, and coordinate-level locations indoors — where GPS fails. Built on the UJIIndoorLoc dataset across 520 access points, 3 buildings, and 5 floor levels.
          </p>
          <div className="flex gap-4">
            <Link to="/prediction" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-signal-500)] text-[var(--color-base-950)] font-semibold text-sm hover:bg-[var(--color-signal-400)] transition-colors">
              <Crosshair size={16} /> Run a Live Prediction <span className="ml-1">→</span>
            </Link>
            <Link to="/model-performance" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[var(--color-base-600)] text-[var(--color-base-200)] font-semibold text-sm hover:bg-[var(--color-base-800)] transition-colors">
              <LineChart size={16} /> View Model Performance
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-5 relative">
            <m.icon size={22} className="text-[var(--color-signal-500)] mb-3" />
            {m.badge && (
              <span className="absolute top-4 right-4 text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[var(--color-signal-500)]/15 text-[var(--color-signal-400)] border border-[var(--color-signal-500)]/20">
                {m.badge}
              </span>
            )}
            <div className="text-[10px] font-semibold tracking-[0.1em] text-[var(--color-base-500)] uppercase mb-1">{m.label}</div>
            <div className="text-3xl font-bold  font-[var(--font-display)]">
              {m.value}<span className="text-base font-normal text-[var(--color-base-500)] ml-1">{m.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pipeline + Champion Model */}
      <div className="grid grid-cols-5 gap-4">
        {/* Pipeline */}
        <div className="col-span-3 rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-6">
          <div className="flex items-center gap-3 mb-2">
            <Building size={20} className="text-[var(--color-signal-500)]" />
            <h3 className="font-semibold ">Localization Pipeline</h3>
          </div>
          <p className="text-xs text-[var(--color-base-500)] mb-6">From raw RSSI scan to coordinate prediction</p>
          <div className="flex items-start justify-between">
            {pipeline.map((p, i) => (
              <div key={p.step} className="flex items-start gap-3">
                <div className="rounded-xl border border-[var(--color-base-600)] bg-[var(--color-base-800)] p-4 min-w-[140px]">
                  <p.icon size={20} className="text-[var(--color-signal-500)] mb-3" />
                  <div className="text-xs text-[var(--color-base-500)] font-mono mb-1">{p.step}</div>
                  <div className="text-sm font-semibold  mb-1">{p.title}</div>
                  <div className="text-xs text-[var(--color-base-400)]">{p.desc}</div>
                </div>
                {i < pipeline.length - 1 && (
                  <span className="text-[var(--color-base-500)] mt-8 mx-1">→</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Champion Model */}
        <div className="col-span-2 rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-6 text-center">
          <div className="flex items-center gap-3 mb-2">
            <Target size={20} className="text-[var(--color-signal-500)]" />
            <h3 className="font-semibold ">Champion Model</h3>
          </div>
          <p className="text-xs text-[var(--color-base-500)] mb-6">Selected for production deployment</p>
          <div className="w-16 h-16 rounded-2xl bg-[var(--color-signal-500)]/10 border border-[var(--color-signal-500)]/20 flex items-center justify-center mx-auto mb-4">
            <Target size={28} className="text-[var(--color-signal-500)]" />
          </div>
          <div className="text-xl font-bold  font-[var(--font-display)]">Random Forest</div>
          <div className="text-xs text-[var(--color-base-500)] mb-4">Ensemble Decision Trees</div>
          <div className="text-3xl font-bold text-[var(--color-signal-500)] font-mono mb-1">99.62%</div>
          <div className="text-xs text-[var(--color-base-500)] mb-6">Cross-validated accuracy</div>
          <div className="space-y-2 text-left px-4">
            <div className="flex justify-between text-xs">
              <span className="text-[var(--color-base-400)]">Logistic Regression</span>
              <span className="text-[var(--color-base-300)] font-mono">99.25%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[var(--color-base-400)]">SVM</span>
              <span className="text-[var(--color-base-300)] font-mono">98.99%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dataset Snapshot */}
      <div className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-6">
        <div className="flex items-center gap-3 mb-2">
          <ClipboardList size={20} className="text-[var(--color-signal-500)]" />
          <h3 className="font-semibold ">Dataset Snapshot</h3>
        </div>
        <p className="text-xs text-[var(--color-base-500)] mb-5">UJIIndoorLoc-style multi-building WiFi fingerprint corpus</p>
        <div className="grid grid-cols-6 gap-4">
          {dataset.map((d) => (
            <div key={d.label} className="rounded-lg border border-[var(--color-base-700)] bg-[var(--color-base-800)] p-4">
              <div className="text-[10px] font-semibold tracking-[0.1em] text-[var(--color-base-500)] uppercase mb-2">{d.label}</div>
              <div className="text-2xl font-bold  font-[var(--font-display)]">{d.value}</div>
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-4">
          <Link to="/dataset-analysis" className="text-xs text-[var(--color-signal-500)] font-semibold hover:text-[var(--color-signal-400)] transition-colors">
            Explore full dataset analysis →
          </Link>
        </div>
      </div>
    </div>
  );
}
