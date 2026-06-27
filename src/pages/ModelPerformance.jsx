import { useTheme } from "../components/ThemeContext";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend } from "recharts";
import { Trophy, Target, TrendingUp, Crosshair } from "lucide-react";

const metrics = [
  { label: "BUILDING ACCURACY", value: "99.80", unit: "%", icon: Trophy },
  { label: "FLOOR ACCURACY", value: "99.62", unit: "%", icon: Target },
  { label: "LONGITUDE MAE", value: "2.94", unit: "m", icon: TrendingUp },
  { label: "LATITUDE MAE", value: "2.33", unit: "m", icon: Crosshair },
];

const modelComparison = [
  { name: "Random Forest", accuracy: 99.62, fill: "#2dd4bf" },
  { name: "Logistic Regression", accuracy: 99.25, fill: "#2dd4bf" },
  { name: "SVM", accuracy: 98.99, fill: "#a78bfa" },
  { name: "KNN", accuracy: 97.84, fill: "#a78bfa" },
  { name: "Decision Tree", accuracy: 96.21, fill: "#f0b429" },
];

const buildingAccuracy = [
  { name: "Random Forest", building: 99.80, floor: 99.62 },
  { name: "Logistic Reg.", building: 99.55, floor: 99.25 },
  { name: "SVM", building: 99.28, floor: 98.99 },
  { name: "KNN", building: 98.74, floor: 97.84 },
  { name: "Decision Tree", building: 97.65, floor: 96.21 },
];

const maeData = [
  { name: "Random Forest", longitude: 2.94, latitude: 2.33 },
  { name: "Logistic Reg.", longitude: 4.12, latitude: 3.78 },
  { name: "SVM", longitude: 5.41, latitude: 4.92 },
  { name: "KNN", longitude: 3.87, latitude: 3.24 },
  { name: "Decision Tree", longitude: 6.73, latitude: 5.89 },
];

const radarData = [
  { metric: "Building Acc", rf: 99.8, lr: 99.55, svm: 99.28 },
  { metric: "Floor Acc", rf: 99.62, lr: 99.25, svm: 98.99 },
  { metric: "Precision", rf: 99.1, lr: 98.8, svm: 98.2 },
  { metric: "Recall", rf: 99.5, lr: 99.0, svm: 98.7 },
  { metric: "F1 Score", rf: 99.3, lr: 98.9, svm: 98.4 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--color-base-800)] border border-[var(--color-base-600)] rounded-lg p-3 text-xs">
        <p className="text-[var(--color-base-300)] font-mono mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="font-semibold" style={{ color: p.color || "#2dd4bf" }}>
            {p.name}: {p.value}{typeof p.value === 'number' && p.value > 50 ? '%' : 'm'}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ModelPerformance() {
  const { isDark } = useTheme();
  const tickColor = isDark ? "#5b6e8c" : "#94a3b8";
  const labelColor = isDark ? "#b8c4d8" : "#334155";
  const gridColor = isDark ? "#1a2434" : "#e2e8f0";
  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <div className="text-xs font-semibold tracking-[0.12em] text-[var(--color-signal-500)] uppercase mb-2">Evaluation Suite</div>
        <h2 className="text-2xl font-bold text-[var(--color-base-100)] font-[var(--font-display)] mb-2">Model Performance</h2>
        <p className="text-sm text-[var(--color-base-400)] max-w-2xl">
          Benchmark comparison across five classifiers evaluated on building, floor, and coordinate-level localization accuracy.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-5">
            <m.icon size={22} className="text-[var(--color-signal-500)] mb-3" />
            <div className="text-[10px] font-semibold tracking-[0.1em] text-[var(--color-base-500)] uppercase mb-1">{m.label}</div>
            <div className="text-3xl font-bold text-[var(--color-base-100)] font-[var(--font-display)]">
              {m.value}<span className="text-base font-normal text-[var(--color-base-500)] ml-1">{m.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Model Comparison */}
      <div className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-6">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-3">
            <Trophy size={18} className="text-[var(--color-signal-500)]" />
            <h3 className="font-semibold text-[var(--color-base-100)] text-sm">Model Comparison</h3>
          </div>
          <span className="text-[10px] font-mono font-semibold px-2 py-1 rounded bg-[var(--color-signal-500)]/15 text-[var(--color-signal-400)] border border-[var(--color-signal-500)]/20">
            ✦ Random Forest leads
          </span>
        </div>
        <p className="text-xs text-[var(--color-base-500)] mb-5">Overall classification accuracy across all evaluated algorithms</p>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={modelComparison} layout="vertical" margin={{ left: 120 }}>
            <XAxis type="number" domain={[94, 100]} tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" tick={{ fill: labelColor, fontSize: 12, fontWeight: 500 }} axisLine={false} tickLine={false} width={120} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="accuracy" radius={[0, 6, 6, 0]} barSize={32}>
              {modelComparison.map((d, i) => <Cell key={i} fill={d.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Building vs Floor + MAE */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-6">
          <h3 className="font-semibold text-[var(--color-base-100)] text-sm mb-1">Building vs Floor Accuracy</h3>
          <p className="text-xs text-[var(--color-base-500)] mb-4">Comparison across classifiers</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={buildingAccuracy}>
              <XAxis dataKey="name" tick={{ fill: tickColor, fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[94, 100]} tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="building" name="Building" fill="#2dd4bf" radius={[4, 4, 0, 0]} barSize={16} />
              <Bar dataKey="floor" name="Floor" fill="#a78bfa" radius={[4, 4, 0, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-2">
            <div className="flex items-center gap-2 text-xs text-[var(--color-base-400)]"><div className="w-3 h-3 rounded bg-[#2dd4bf]" /> Building</div>
            <div className="flex items-center gap-2 text-xs text-[var(--color-base-400)]"><div className="w-3 h-3 rounded bg-[#a78bfa]" /> Floor</div>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-6">
          <h3 className="font-semibold text-[var(--color-base-100)] text-sm mb-1">Coordinate MAE (meters)</h3>
          <p className="text-xs text-[var(--color-base-500)] mb-4">Mean Absolute Error — lower is better</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={maeData}>
              <XAxis dataKey="name" tick={{ fill: tickColor, fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="longitude" name="Longitude" fill="#f0b429" radius={[4, 4, 0, 0]} barSize={16} />
              <Bar dataKey="latitude" name="Latitude" fill="#ff5c5c" radius={[4, 4, 0, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6 mt-2">
            <div className="flex items-center gap-2 text-xs text-[var(--color-base-400)]"><div className="w-3 h-3 rounded bg-[#f0b429]" /> Longitude MAE</div>
            <div className="flex items-center gap-2 text-xs text-[var(--color-base-400)]"><div className="w-3 h-3 rounded bg-[#ff5c5c]" /> Latitude MAE</div>
          </div>
        </div>
      </div>

      {/* Radar Chart */}
      <div className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-6">
        <h3 className="font-semibold text-[var(--color-base-100)] text-sm mb-1">Multi-Metric Radar — Top 3 Models</h3>
        <p className="text-xs text-[var(--color-base-500)] mb-4">Holistic view of model strengths across all evaluation dimensions</p>
        <ResponsiveContainer width="100%" height={350}>
          <RadarChart data={radarData}>
            <PolarGrid stroke={gridColor} />
            <PolarAngleAxis dataKey="metric" tick={{ fill: tickColor, fontSize: 11 }} />
            <Radar name="Random Forest" dataKey="rf" stroke="#2dd4bf" fill="#2dd4bf" fillOpacity={0.15} strokeWidth={2} />
            <Radar name="Logistic Reg." dataKey="lr" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.1} strokeWidth={2} />
            <Radar name="SVM" dataKey="svm" stroke="#f0b429" fill="#f0b429" fillOpacity={0.05} strokeWidth={2} />
            <Legend wrapperStyle={{ fontSize: 12, color: "#8b9bb5" }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
