import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, Database, LineChart, Crosshair, BarChart3, Building, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeContext";

const navItems = [
  { to: "/", label: "Home", icon: LayoutDashboard },
  { to: "/dataset-analysis", label: "Dataset Analysis", icon: Database },
  { to: "/model-performance", label: "Model Performance", icon: LineChart },
  { to: "/prediction", label: "Prediction", icon: Crosshair },
  { to: "/feature-importance", label: "Feature Importance", icon: BarChart3 },
  { to: "/building-visualization", label: "Building & Floor View", icon: Building },
];

const pageTitles = {
  "/": { title: "Overview", sub: "GIS-Driven Indoor Localization · WiFi Fingerprinting Pipeline" },
  "/dataset-analysis": { title: "Dataset Analysis", sub: "GIS-Driven Indoor Localization · WiFi Fingerprinting Pipeline" },
  "/model-performance": { title: "Model Performance", sub: "GIS-Driven Indoor Localization · WiFi Fingerprinting Pipeline" },
  "/prediction": { title: "Prediction", sub: "GIS-Driven Indoor Localization · WiFi Fingerprinting Pipeline" },
  "/feature-importance": { title: "Feature Importance", sub: "GIS-Driven Indoor Localization · WiFi Fingerprinting Pipeline" },
  "/building-visualization": { title: "Building & Floor View", sub: "GIS-Driven Indoor Localization · WiFi Fingerprinting Pipeline" },
};

export default function Layout({ children }) {
  const location = useLocation();
  const page = pageTitles[location.pathname] || pageTitles["/"];
  const { isDark, toggle } = useTheme();

  return (
    <div className="flex min-h-screen" style={{ background: "var(--color-base-950)" }}>
      {/* Sidebar */}
      <aside className="w-64 flex flex-col flex-shrink-0 fixed h-full z-10" style={{ background: "var(--color-base-900)", borderRight: "1px solid var(--color-base-700)" }}>
        <div className="px-5 py-5 flex items-center gap-3" style={{ borderBottom: "1px solid var(--color-base-700)" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--color-base-800)", border: "1px solid var(--color-signal-500)" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-signal-500)" strokeWidth="2">
              <circle cx="12" cy="12" r="3" /><path d="M12 2a10 10 0 0 1 0 20 10 10 0 0 1 0-20" /><path d="M12 5a7 7 0 0 1 0 14 7 7 0 0 1 0-14" />
            </svg>
          </div>
          <div>
            <div className="font-semibold text-sm" style={{ color: "var(--color-base-100)" }}>GIS Indoor Loc</div>
            <div className="text-xs font-mono" style={{ color: "var(--color-signal-500)" }}>WiFi + ML Engine</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4">
          <div className="text-[10px] font-semibold tracking-[0.12em] uppercase px-3 mb-3" style={{ color: "var(--color-base-500)" }}>Navigation</div>
          <div className="space-y-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === "/"}
                className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${isActive ? "border-l-2" : ""}`}
                style={({ isActive }) => ({
                  background: isActive ? "var(--color-base-800)" : "transparent",
                  color: isActive ? "var(--color-base-100)" : "var(--color-base-400)",
                  borderColor: isActive ? "var(--color-signal-500)" : "transparent",
                })}>
                <Icon size={18} /><span>{label}</span>
              </NavLink>
            ))}
          </div>
        </nav>

        <div className="px-4 py-4" style={{ borderTop: "1px solid var(--color-base-700)" }}>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--color-signal-500)" }} />
            <span className="text-xs font-mono font-semibold tracking-wide" style={{ color: "var(--color-signal-500)" }}>SYSTEM ACTIVE</span>
          </div>
          <div className="text-xs mt-1" style={{ color: "var(--color-base-500)" }}>Internship Project · Build v2.0</div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 ml-64">
        <header className="sticky top-0 z-10 px-8 py-4 flex items-center justify-between backdrop-blur-xl"
          style={{ background: isDark ? "rgba(10,15,24,0.8)" : "rgba(255,255,255,0.85)", borderBottom: "1px solid var(--color-base-700)" }}>
          <div>
            <h1 className="text-lg font-semibold" style={{ color: "var(--color-base-100)" }}>{page.title}</h1>
            <p className="text-xs" style={{ color: "var(--color-base-500)" }}>{page.sub}</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button onClick={toggle}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full cursor-pointer transition-all"
              style={{ background: "var(--color-base-800)", border: "1px solid var(--color-base-700)" }}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
              {isDark ? <Sun size={14} style={{ color: "var(--color-amber-signal)" }} /> : <Moon size={14} style={{ color: "var(--color-base-400)" }} />}
              <span className="text-xs font-mono" style={{ color: "var(--color-base-200)" }}>{isDark ? "Light" : "Dark"}</span>
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "var(--color-base-800)", border: "1px solid var(--color-base-700)" }}>
              <span className="text-xs font-mono" style={{ color: "var(--color-base-200)" }}>520 APs Indexed</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "var(--color-base-800)", border: "1px solid var(--color-signal-500)" }}>
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "var(--color-signal-500)" }} />
              <span className="text-xs font-mono font-semibold" style={{ color: "var(--color-signal-400)" }}>Model Online</span>
            </div>
          </div>
        </header>

        <main className="p-8">{children}</main>

        <footer className="px-8 py-6 text-center" style={{ borderTop: "1px solid var(--color-base-700)" }}>
          <p className="text-xs" style={{ color: "var(--color-base-500)" }}>
            GIS-Driven Indoor Localization Framework · WiFi Fingerprinting & Machine Learning · Internship Project
          </p>
        </footer>
      </div>
    </div>
  );
}
