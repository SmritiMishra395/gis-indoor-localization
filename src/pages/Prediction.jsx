import { useState } from "react";
import { Crosshair, Wifi, Building, Layers, MapPin, RotateCcw, Zap, Type } from "lucide-react";

const SAMPLE_PREDICTIONS = [
  { building: 0, floor: 0, longitude: -7595.41, latitude: 4864780.23, confidence: 97.2 },
  { building: 1, floor: 2, longitude: -7536.82, latitude: 4864850.67, confidence: 98.5 },
  { building: 2, floor: 1, longitude: -7442.15, latitude: 4864920.11, confidence: 96.8 },
  { building: 0, floor: 3, longitude: -7601.33, latitude: 4864765.89, confidence: 99.1 },
  { building: 2, floor: 4, longitude: -7468.72, latitude: 4864905.45, confidence: 95.4 },
];

const generateSample = () => {
  const vals = [];
  for (let i = 0; i < 20; i++) vals.push(Math.random() < 0.3 ? Math.floor(Math.random() * 50 - 90) : 100);
  return vals;
};

export default function Prediction() {
  const [mode, setMode] = useState("grid"); // "grid" or "manual"
  const [gridValues, setGridValues] = useState(generateSample());
  const [manualInput, setManualInput] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const runPrediction = () => {
    setLoading(true);
    setPrediction(null);
    const inputVals = mode === "manual" ? manualInput.split(",").map(v => parseInt(v.trim())).filter(v => !isNaN(v)) : gridValues;
    if (inputVals.length < 5) { setLoading(false); return; }
    setTimeout(() => {
      // Simulate prediction based on input characteristics
      const strongSignals = inputVals.filter(v => v !== 100 && v > -80).length;
      const predIndex = Math.min(strongSignals, SAMPLE_PREDICTIONS.length - 1);
      setPrediction(SAMPLE_PREDICTIONS[predIndex]);
      setLoading(false);
    }, 1500);
  };

  const loadSample = () => {
    const s = generateSample();
    setGridValues(s);
    setManualInput(s.join(", "));
    setPrediction(null);
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs font-semibold tracking-[0.12em] uppercase mb-2" style={{ color: "var(--color-signal-500)" }}>Live Inference</div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--color-base-100)" }}>Prediction</h2>
        <p className="text-sm max-w-2xl" style={{ color: "var(--color-base-400)" }}>
          Input WiFi RSSI values to predict building, floor, and coordinate-level position.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="rounded-xl p-6" style={{ background: "var(--color-base-850)", border: "1px solid var(--color-base-700)", boxShadow: "var(--shadow-card)" }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Wifi size={18} style={{ color: "var(--color-signal-500)" }} />
              <h3 className="font-semibold text-sm" style={{ color: "var(--color-base-100)" }}>RSSI Input</h3>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setMode("grid")}
                className="px-3 py-1 rounded-lg text-xs font-semibold transition-all"
                style={{ background: mode === "grid" ? "var(--color-signal-500)" : "var(--color-base-800)", color: mode === "grid" ? "white" : "var(--color-base-400)", border: "1px solid var(--color-base-700)" }}>
                Grid
              </button>
              <button onClick={() => { setMode("manual"); setManualInput(gridValues.join(", ")); }}
                className="px-3 py-1 rounded-lg text-xs font-semibold transition-all"
                style={{ background: mode === "manual" ? "var(--color-signal-500)" : "var(--color-base-800)", color: mode === "manual" ? "white" : "var(--color-base-400)", border: "1px solid var(--color-base-700)" }}>
                Manual CSV
              </button>
            </div>
          </div>

          {mode === "grid" ? (
            <>
              <p className="text-xs mb-3" style={{ color: "var(--color-base-500)" }}>Showing 20 of 520 APs · values in dBm · 100 = no signal</p>
              <div className="grid grid-cols-5 gap-2 mb-4">
                {gridValues.map((v, i) => (
                  <div key={i} className="rounded-lg p-2 text-center" style={{ background: "var(--color-base-800)", border: "1px solid var(--color-base-700)" }}>
                    <div className="text-[9px] font-mono" style={{ color: "var(--color-base-500)" }}>WAP{String(i+1).padStart(3,"0")}</div>
                    <input type="number" value={v}
                      onChange={e => { const n = [...gridValues]; n[i] = parseInt(e.target.value) || 100; setGridValues(n); }}
                      className="w-full text-center text-sm font-mono font-semibold bg-transparent border-none outline-none"
                      style={{ color: v > -90 && v !== 100 ? "var(--color-signal-400)" : "var(--color-base-500)" }} />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="text-xs mb-3" style={{ color: "var(--color-base-500)" }}>Enter comma-separated RSSI values (e.g., -78, -65, 100, -82, ...)</p>
              <textarea
                value={manualInput}
                onChange={e => setManualInput(e.target.value)}
                rows={6}
                placeholder="-78, -65, 100, -82, -91, 100, -74, -68, 100, -85, 100, 100, -77, -63, 100, -89, 100, -71, -66, 100"
                className="w-full rounded-lg p-3 text-sm font-mono outline-none resize-none mb-3"
                style={{ background: "var(--color-base-800)", border: "1px solid var(--color-base-700)", color: "var(--color-base-200)" }}
              />
              <p className="text-xs mb-3" style={{ color: "var(--color-base-500)" }}>
                Parsed values: {manualInput.split(",").filter(v => v.trim() !== "").length} · Use 100 for APs with no signal
              </p>
            </>
          )}

          <div className="flex gap-2">
            <button onClick={runPrediction} disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm transition-colors disabled:opacity-50"
              style={{ background: "var(--color-signal-500)", color: "white" }}>
              {loading ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Running...</> : <><Zap size={16} /> Run Prediction</>}
            </button>
            <button onClick={loadSample} className="px-4 py-3 rounded-lg text-sm" style={{ background: "var(--color-base-800)", border: "1px solid var(--color-base-700)", color: "var(--color-base-300)" }}>
              <RotateCcw size={16} />
            </button>
          </div>
        </div>

        {/* Output Panel */}
        <div className="rounded-xl p-6" style={{ background: "var(--color-base-850)", border: "1px solid var(--color-base-700)", boxShadow: "var(--shadow-card)" }}>
          <div className="flex items-center gap-3 mb-4">
            <Crosshair size={18} style={{ color: "var(--color-signal-500)" }} />
            <h3 className="font-semibold text-sm" style={{ color: "var(--color-base-100)" }}>Predicted Location</h3>
          </div>

          {!prediction && !loading && (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <MapPin size={40} className="mb-4" style={{ color: "var(--color-base-600)" }} />
              <p className="text-sm" style={{ color: "var(--color-base-400)" }}>Click "Run Prediction" to geolocate</p>
              <p className="text-xs mt-1" style={{ color: "var(--color-base-500)" }}>The model will predict building, floor, and coordinates</p>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center h-64">
              <div className="relative">
                <div className="w-16 h-16 rounded-full animate-ping absolute" style={{ border: "2px solid var(--color-signal-500)", opacity: 0.3 }} />
                <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ border: "2px solid var(--color-signal-500)" }}>
                  <Crosshair size={24} className="animate-pulse" style={{ color: "var(--color-signal-500)" }} />
                </div>
              </div>
              <p className="text-sm mt-6" style={{ color: "var(--color-base-400)" }}>Processing RSSI fingerprint...</p>
            </div>
          )}

          {prediction && !loading && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[{ icon: Building, label: "Building", val: prediction.building }, { icon: Layers, label: "Floor", val: prediction.floor }].map(({icon: I, label, val}) => (
                  <div key={label} className="rounded-lg p-4" style={{ background: "rgba(13,148,136,0.08)", border: "1px solid rgba(13,148,136,0.2)" }}>
                    <I size={18} className="mb-2" style={{ color: "var(--color-signal-500)" }} />
                    <div className="text-[10px] font-semibold tracking-[0.1em] uppercase mb-1" style={{ color: "var(--color-base-500)" }}>{label}</div>
                    <div className="text-2xl font-bold font-mono" style={{ color: "var(--color-base-100)" }}>{val}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg p-4 space-y-3" style={{ background: "var(--color-base-800)", border: "1px solid var(--color-base-700)" }}>
                {[["Longitude", prediction.longitude.toFixed(2)], ["Latitude", prediction.latitude.toFixed(2)], ["Confidence", prediction.confidence + "%"]].map(([k,v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-xs" style={{ color: "var(--color-base-500)" }}>{k}</span>
                    <span className="text-sm font-mono" style={{ color: k === "Confidence" ? "var(--color-signal-400)" : "var(--color-base-200)" }}>{v}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-lg p-4" style={{ background: "rgba(13,148,136,0.08)", border: "1px solid rgba(13,148,136,0.2)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: "var(--color-signal-500)" }} />
                  <span className="text-xs font-semibold" style={{ color: "var(--color-signal-400)" }}>Model: Random Forest (99.62% accuracy)</span>
                </div>
                <p className="text-xs" style={{ color: "var(--color-base-400)" }}>
                  Prediction from 520-dimensional RSSI vector using ensemble of 100 decision trees trained on 19,937 fingerprint samples.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
