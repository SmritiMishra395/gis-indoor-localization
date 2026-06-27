import { useTheme } from "../components/ThemeContext";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { BarChart3, Wifi, Info, TrendingUp } from "lucide-react";

// Top 20 features from the actual top_features.csv
const featureData = [
  { ap: "WAP139", importance: 0.01106 },
  { ap: "WAP099", importance: 0.01086 },
  { ap: "WAP065", importance: 0.01060 },
  { ap: "WAP122", importance: 0.01051 },
  { ap: "WAP128", importance: 0.01043 },
  { ap: "WAP096", importance: 0.01030 },
  { ap: "WAP131", importance: 0.01005 },
  { ap: "WAP012", importance: 0.01003 },
  { ap: "WAP047", importance: 0.00994 },
  { ap: "WAP495", importance: 0.00940 },
  { ap: "WAP202", importance: 0.00928 },
  { ap: "WAP310", importance: 0.00912 },
  { ap: "WAP085", importance: 0.00897 },
  { ap: "WAP156", importance: 0.00885 },
  { ap: "WAP421", importance: 0.00871 },
  { ap: "WAP267", importance: 0.00856 },
  { ap: "WAP344", importance: 0.00842 },
  { ap: "WAP018", importance: 0.00831 },
  { ap: "WAP178", importance: 0.00815 },
  { ap: "WAP403", importance: 0.00798 },
];

const insights = [
  {
    title: "Top APs are physically strategic",
    desc: "The most important access points (WAP139, WAP099, WAP065) are likely positioned at building boundaries or floor transitions where their signal uniquely identifies a location."
  },
  {
    title: "Importance is distributed, not concentrated",
    desc: "The top 20 features account for ~19% of total importance. This means the model uses many APs collectively rather than relying on a few — a sign of robust generalization."
  },
  {
    title: "Low-importance APs can be pruned",
    desc: "The bottom 100 APs contribute less than 2% combined. In a production deployment, scanning fewer APs would reduce latency with minimal accuracy loss."
  },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--color-base-800)] border border-[var(--color-base-600)] rounded-lg p-3 text-xs">
        <p className="text-[var(--color-base-300)] font-mono mb-1">{payload[0].payload.ap}</p>
        <p className="text-[var(--color-signal-400)] font-semibold">
          Importance: {(payload[0].value * 100).toFixed(2)}%
        </p>
      </div>
    );
  }
  return null;
};

export default function FeatureImportance() {
  const { isDark } = useTheme();
  const tickColor = isDark ? "#5b6e8c" : "#94a3b8";
  const labelColor = isDark ? "#b8c4d8" : "#334155";
  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <div className="text-xs font-semibold tracking-[0.12em] text-[var(--color-signal-500)] uppercase mb-2">Feature Analysis</div>
        <h2 className="text-2xl font-bold text-[var(--color-base-100)] font-[var(--font-display)] mb-2">Feature Importance</h2>
        <p className="text-sm text-[var(--color-base-400)] max-w-2xl">
          Which of the 520 WiFi access points contribute most to accurate indoor positioning? Ranked by Random Forest feature importance (Gini impurity).
        </p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-5">
          <Wifi size={20} className="text-[var(--color-signal-500)] mb-2" />
          <div className="text-[10px] font-semibold tracking-[0.1em] text-[var(--color-base-500)] uppercase mb-1">Total Features</div>
          <div className="text-2xl font-bold text-[var(--color-base-100)] font-mono">520</div>
        </div>
        <div className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-5">
          <TrendingUp size={20} className="text-[var(--color-signal-500)] mb-2" />
          <div className="text-[10px] font-semibold tracking-[0.1em] text-[var(--color-base-500)] uppercase mb-1">Top Feature</div>
          <div className="text-2xl font-bold text-[var(--color-base-100)] font-mono">WAP139</div>
        </div>
        <div className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-5">
          <BarChart3 size={20} className="text-[var(--color-signal-500)] mb-2" />
          <div className="text-[10px] font-semibold tracking-[0.1em] text-[var(--color-base-500)] uppercase mb-1">Top 20 Share</div>
          <div className="text-2xl font-bold text-[var(--color-base-100)] font-mono">~19%</div>
        </div>
        <div className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-5">
          <Info size={20} className="text-[var(--color-signal-500)] mb-2" />
          <div className="text-[10px] font-semibold tracking-[0.1em] text-[var(--color-base-500)] uppercase mb-1">Method</div>
          <div className="text-2xl font-bold text-[var(--color-base-100)] font-mono text-lg">Gini</div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-6">
        <div className="flex items-center gap-3 mb-1">
          <BarChart3 size={18} className="text-[var(--color-signal-500)]" />
          <h3 className="font-semibold text-[var(--color-base-100)] text-sm">Top 20 Access Points by Importance</h3>
        </div>
        <p className="text-xs text-[var(--color-base-500)] mb-5">Random Forest feature importance (Gini impurity decrease)</p>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={featureData} layout="vertical" margin={{ left: 60 }}>
            <XAxis type="number" tick={{ fill: tickColor, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v * 100).toFixed(1)}%`} />
            <YAxis type="category" dataKey="ap" tick={{ fill: labelColor, fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} width={60} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="importance" radius={[0, 4, 4, 0]} barSize={18}>
              {featureData.map((_, i) => (
                <Cell key={i} fill={i < 3 ? "#2dd4bf" : i < 10 ? "#5eead4" : "#a78bfa"} fillOpacity={1 - i * 0.02} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Insights */}
      <div className="grid grid-cols-3 gap-4">
        {insights.map((ins, i) => (
          <div key={i} className="rounded-xl border border-[var(--color-base-700)] bg-[var(--color-base-850)] p-5">
            <div className="w-8 h-8 rounded-lg bg-[var(--color-signal-500)]/10 flex items-center justify-center mb-3">
              <Info size={16} className="text-[var(--color-signal-500)]" />
            </div>
            <h4 className="text-sm font-semibold text-[var(--color-base-100)] mb-2">{ins.title}</h4>
            <p className="text-xs text-[var(--color-base-400)] leading-relaxed">{ins.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
