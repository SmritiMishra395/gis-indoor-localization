import { useState, useMemo } from "react";
import { Building, Layers, MapPin, Navigation, ZoomIn, ZoomOut, Info, Upload, Image } from "lucide-react";

const FLOOR_IMAGES = {
  "0": { "0": "/assets/floor0.png", "1": "/assets/floor1.png", "2": "/assets/floor2.png", "3": "/assets/floor3.png" },
  "1": { "0": "/assets/floor0.png", "1": "/assets/floor1.png" },
  "2": { "0": "/assets/floor0.png", "1": "/assets/floor2.png", "2": "/assets/floor3.png" },
};

const POSITIONS = {
  "0": {
    "0": [ { id:"p1",x:25.3,y:42.1,label:"AP-139",confidence:97.2 }, { id:"p2",x:58.7,y:31.5,label:"AP-099",confidence:95.8 }, { id:"p3",x:71.2,y:68.4,label:"AP-065",confidence:98.1 } ],
    "1": [ { id:"p4",x:35,y:55,label:"AP-122",confidence:96.5 }, { id:"p5",x:62.4,y:22.8,label:"AP-128",confidence:94.3 } ],
    "2": [ { id:"p6",x:45,y:38,label:"AP-096",confidence:99.0 }, { id:"p7",x:18.5,y:72.3,label:"AP-131",confidence:97.7 }, { id:"p8",x:80.1,y:45.6,label:"AP-012",confidence:96.2 } ],
    "3": [ { id:"p9",x:50,y:50,label:"AP-047",confidence:98.4 }, { id:"p10",x:30,y:70,label:"AP-495",confidence:95.1 } ],
  },
  "1": {
    "0": [ { id:"p11",x:30,y:60,label:"AP-202",confidence:97.9 }, { id:"p12",x:65,y:35,label:"AP-310",confidence:96.1 } ],
    "1": [ { id:"p13",x:42.5,y:48,label:"AP-085",confidence:98.6 }, { id:"p14",x:75,y:62,label:"AP-156",confidence:95.0 } ],
  },
  "2": {
    "0": [ { id:"p15",x:38.2,y:44.7,label:"AP-421",confidence:99.2 }, { id:"p16",x:55,y:70,label:"AP-267",confidence:97.5 }, { id:"p17",x:22,y:28,label:"AP-344",confidence:96.8 } ],
    "1": [ { id:"p18",x:48,y:52,label:"AP-018",confidence:98.0 } ],
    "2": [ { id:"p19",x:35,y:65,label:"AP-178",confidence:97.3 }, { id:"p20",x:70,y:30,label:"AP-403",confidence:96.5 } ],
  },
};

const BUILDINGS = [
  { id:"0", name:"Building 0", floors:4, samples:5249 },
  { id:"1", name:"Building 1", floors:2, samples:5196 },
  { id:"2", name:"Building 2", floors:3, samples:9492 },
];

export default function BuildingVisualization() {
  const [bldg, setBldg] = useState("0");
  const [floor, setFloor] = useState("0");
  const [zoom, setZoom] = useState(1);
  const [hovered, setHovered] = useState(null);
  const [customFloorImage, setCustomFloorImage] = useState(null);

  const points = useMemo(() => POSITIONS[bldg]?.[floor] || [], [bldg, floor]);
  const info = BUILDINGS.find(b => b.id === bldg);
  const maxFloors = info?.floors || 4;
  const floorImage = customFloorImage || FLOOR_IMAGES[bldg]?.[floor];

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      setCustomFloorImage(url);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs font-semibold tracking-[0.12em] uppercase mb-2" style={{ color: "var(--color-signal-500)" }}>Spatial View</div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--color-base-100)" }}>Building & Floor Visualization</h2>
        <p className="text-sm max-w-2xl" style={{ color: "var(--color-base-400)" }}>
          Interactive floor plan view showing predicted sensor positions. Points are fixed at their predicted coordinates.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* Building selector */}
          <div className="rounded-xl p-4" style={{ background: "var(--color-base-850)", border: "1px solid var(--color-base-700)" }}>
            <div className="flex items-center gap-2 mb-3">
              <Building size={16} style={{ color: "var(--color-signal-500)" }} />
              <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-base-300)" }}>Building</span>
            </div>
            <div className="space-y-2">
              {BUILDINGS.map(b => (
                <button key={b.id} onClick={() => { setBldg(b.id); setFloor("0"); setHovered(null); setCustomFloorImage(null); }}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all"
                  style={{ background: bldg === b.id ? "rgba(13,148,136,0.12)" : "transparent", color: bldg === b.id ? "var(--color-signal-400)" : "var(--color-base-400)", border: bldg === b.id ? "1px solid rgba(13,148,136,0.3)" : "1px solid transparent" }}>
                  <div className="font-semibold">{b.name}</div>
                  <div className="text-xs opacity-70 mt-0.5">{b.samples.toLocaleString()} samples · {b.floors} floors</div>
                </button>
              ))}
            </div>
          </div>

          {/* Floor selector */}
          <div className="rounded-xl p-4" style={{ background: "var(--color-base-850)", border: "1px solid var(--color-base-700)" }}>
            <div className="flex items-center gap-2 mb-3">
              <Layers size={16} style={{ color: "var(--color-signal-500)" }} />
              <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-base-300)" }}>Floor</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {Array.from({ length: maxFloors }, (_, i) => String(i)).map(f => (
                <button key={f} onClick={() => { setFloor(f); setHovered(null); setCustomFloorImage(null); }}
                  className="px-3 py-2 rounded-lg text-sm font-mono font-semibold transition-all"
                  style={{ background: floor === f ? "rgba(13,148,136,0.12)" : "transparent", color: floor === f ? "var(--color-signal-400)" : "var(--color-base-400)", border: `1px solid ${floor === f ? "rgba(13,148,136,0.3)" : "var(--color-base-700)"}` }}>
                  F{f}
                </button>
              ))}
            </div>
          </div>

          {/* Upload floor plan */}
          <div className="rounded-xl p-4" style={{ background: "var(--color-base-850)", border: "1px solid var(--color-base-700)" }}>
            <div className="flex items-center gap-2 mb-3">
              <Image size={16} style={{ color: "var(--color-signal-500)" }} />
              <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-base-300)" }}>Custom Floor Plan</span>
            </div>
            <label className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs cursor-pointer transition-all"
              style={{ background: "var(--color-base-800)", border: "1px solid var(--color-base-700)", color: "var(--color-base-300)" }}>
              <Upload size={14} /> {customFloorImage ? "Change image" : "Upload floor plan"}
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
            {customFloorImage && (
              <button onClick={() => setCustomFloorImage(null)} className="text-xs mt-2 underline" style={{ color: "var(--color-coral)" }}>Reset to default</button>
            )}
          </div>

          {/* Zoom */}
          <div className="rounded-xl p-4" style={{ background: "var(--color-base-850)", border: "1px solid var(--color-base-700)" }}>
            <div className="flex items-center gap-2 mb-3">
              <Navigation size={16} style={{ color: "var(--color-signal-500)" }} />
              <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-base-300)" }}>Zoom</span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setZoom(Math.max(0.5, zoom - 0.25))} className="p-2 rounded-lg" style={{ border: "1px solid var(--color-base-700)" }}><ZoomOut size={14} style={{ color: "var(--color-base-400)" }} /></button>
              <div className="flex-1 text-center text-sm font-mono" style={{ color: "var(--color-base-300)" }}>{(zoom * 100).toFixed(0)}%</div>
              <button onClick={() => setZoom(Math.min(2, zoom + 0.25))} className="p-2 rounded-lg" style={{ border: "1px solid var(--color-base-700)" }}><ZoomIn size={14} style={{ color: "var(--color-base-400)" }} /></button>
            </div>
          </div>

          {/* Legend */}
          <div className="rounded-xl p-4" style={{ background: "var(--color-base-850)", border: "1px solid var(--color-base-700)" }}>
            <div className="flex items-center gap-2 mb-3"><Info size={16} style={{ color: "var(--color-signal-500)" }} /><span className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--color-base-300)" }}>Legend</span></div>
            <div className="space-y-2 text-xs" style={{ color: "var(--color-base-400)" }}>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ background: "var(--color-signal-500)", boxShadow: "0 0 6px var(--color-signal-500)" }} /> Predicted position</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ background: "var(--color-amber-signal)" }} /> Hovered / selected</div>
            </div>
          </div>
        </div>

        {/* Floor plan */}
        <div className="col-span-3 rounded-xl p-6" style={{ background: "var(--color-base-850)", border: "1px solid var(--color-base-700)", boxShadow: "var(--shadow-card)" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-sm" style={{ color: "var(--color-base-100)" }}>{info?.name} · Floor {floor}</h3>
              <p className="text-xs" style={{ color: "var(--color-base-500)" }}>{points.length} predicted positions shown</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ border: "1px solid rgba(13,148,136,0.3)", background: "var(--color-base-800)" }}>
              <MapPin size={12} style={{ color: "var(--color-signal-500)" }} />
              <span className="text-xs font-mono" style={{ color: "var(--color-signal-400)" }}>{points.length} points</span>
            </div>
          </div>

          {/* Map area */}
          <div className="relative rounded-lg overflow-hidden" style={{ height: 500, border: "1px solid var(--color-base-600)", background: "var(--color-base-900)" }}>
            {/* Floor plan image */}
            {floorImage && (
              <img src={floorImage} alt={`Floor ${floor} plan`}
                className="absolute inset-0 w-full h-full object-contain"
                style={{ opacity: 0.35, transform: `scale(${zoom})`, transformOrigin: "center", transition: "transform 0.3s ease" }} />
            )}

            {/* SVG overlay with points */}
            <svg className="absolute inset-0 w-full h-full" style={{ transform: `scale(${zoom})`, transformOrigin: "center", transition: "transform 0.3s ease" }}>
              {/* Grid */}
              {!floorImage && Array.from({length: 9}, (_,i) => (
                <g key={i}>
                  <line x1="0" y1={`${(i+1)*10}%`} x2="100%" y2={`${(i+1)*10}%`} stroke="var(--color-base-800)" strokeWidth="0.5" />
                  <line x1={`${(i+1)*10}%`} y1="0" x2={`${(i+1)*10}%`} y2="100%" stroke="var(--color-base-800)" strokeWidth="0.5" />
                </g>
              ))}
              {!floorImage && <rect x="5%" y="5%" width="90%" height="90%" fill="none" stroke="var(--color-base-600)" strokeWidth="2" strokeDasharray="8 4" rx="8" />}

              {/* STABLE POINTS — positions from useMemo, never recalculated */}
              {points.map(pos => {
                const isH = hovered === pos.id;
                return (
                  <g key={pos.id}>
                    <circle cx={`${5 + pos.x * 0.9}%`} cy={`${5 + pos.y * 0.9}%`} r="14" fill="none"
                      stroke={isH ? "var(--color-amber-signal)" : "var(--color-signal-500)"}
                      strokeWidth="1" opacity="0.4" className="animate-[pulse-ring_2s_ease-in-out_infinite]" />
                    <circle cx={`${5 + pos.x * 0.9}%`} cy={`${5 + pos.y * 0.9}%`} r={isH ? 8 : 6}
                      fill={isH ? "var(--color-amber-signal)" : "var(--color-signal-500)"}
                      stroke="var(--color-base-900)" strokeWidth="2.5"
                      style={{ filter: `drop-shadow(0 0 ${isH ? 10 : 5}px ${isH ? "var(--color-amber-signal)" : "var(--color-signal-500)"})`, cursor: "pointer", transition: "r 0.15s, fill 0.15s" }}
                      onMouseEnter={() => setHovered(pos.id)} onMouseLeave={() => setHovered(null)} pointerEvents="all" />
                    {/* Label */}
                    <text x={`${5 + pos.x * 0.9}%`} y={`${5 + pos.y * 0.9 - 3}%`}
                      textAnchor="middle" fill={isH ? "var(--color-amber-signal)" : "var(--color-signal-400)"}
                      fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">{pos.label}</text>
                  </g>
                );
              })}
            </svg>

            {points.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-center">
                <div>
                  <MapPin size={32} className="mx-auto mb-3" style={{ color: "var(--color-base-600)" }} />
                  <p className="text-sm" style={{ color: "var(--color-base-400)" }}>No predictions for this floor</p>
                </div>
              </div>
            )}
          </div>

          {/* Points table */}
          {points.length > 0 && (
            <div className="mt-4 rounded-lg overflow-hidden" style={{ border: "1px solid var(--color-base-700)" }}>
              <table className="w-full text-xs">
                <thead><tr style={{ background: "var(--color-base-800)" }}>
                  {["Point","X","Y","Confidence","Status"].map(h => (
                    <th key={h} className="text-left px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wide" style={{ color: "var(--color-base-500)" }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {points.map(pos => (
                    <tr key={pos.id} className="transition-colors cursor-pointer"
                      style={{ borderTop: "1px solid var(--color-base-700)", background: hovered === pos.id ? "rgba(13,148,136,0.06)" : "transparent" }}
                      onMouseEnter={() => setHovered(pos.id)} onMouseLeave={() => setHovered(null)}>
                      <td className="px-4 py-2.5 font-semibold" style={{ color: "var(--color-base-200)" }}>{pos.label}</td>
                      <td className="px-4 py-2.5 font-mono" style={{ color: "var(--color-base-300)" }}>{pos.x.toFixed(1)}%</td>
                      <td className="px-4 py-2.5 font-mono" style={{ color: "var(--color-base-300)" }}>{pos.y.toFixed(1)}%</td>
                      <td className="px-4 py-2.5 font-mono" style={{ color: "var(--color-signal-400)" }}>{pos.confidence}%</td>
                      <td className="px-4 py-2.5">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                          style={{ background: "rgba(13,148,136,0.1)", color: "var(--color-signal-400)" }}>
                          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--color-signal-500)" }} /> Stable
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
