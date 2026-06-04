import { ThemeProvider, useTheme } from "./Context/ThemeContext";
import { useFarmData } from "./hooks/useFarmData";
import { StatusBar } from "./Components/StatusBar";
import { AutoModeControls } from "./Components/AutoModeControls";
import { SensorCard } from "./Components/SensorCard";
import { IrrigationControls } from "./Components/IrrigationControls";
import { FarmChart } from "./Components/FarmChart";

function Dashboard() {
  const { theme, toggle } = useTheme();
  const {
    data, history, isOnline, lastUpdate,
    turnOn, turnOff, enableAuto, disableAuto,
  } = useFarmData();

  const sensors = [
    {
      label: "Soil Moisture",
      value: data.soil,
      unit: "%",
      status: data.soil < 40 ? "Dry — irrigation needed" : "Optimal",
      statusOk: data.soil >= 40,
      accentVar: "--accent-green" as const,
      glowVar: "--glow-green" as const,
    },
    {
      label: "Temperature",
      value: data.temperature,
      unit: "°C",
      status: data.temperature > 32 ? "High heat stress" : "Normal range",
      statusOk: data.temperature <= 32,
      accentVar: (data.temperature > 32 ? "--accent-orange" : "--accent-green") as "--accent-orange" | "--accent-green",
      glowVar: (data.temperature > 32 ? "--glow-orange" : "--glow-green") as "--glow-orange" | "--glow-green",
    },
    {
      label: "Humidity",
      value: data.humidity,
      unit: "%",
      status: data.humidity < 40 ? "Low humidity" : "Optimal",
      statusOk: data.humidity >= 40,
      accentVar: "--accent-blue" as const,
      glowVar: "--glow-blue" as const,
    },
  ];

  return (
    <div
      data-theme={theme}
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--bg-page)",
        color: "var(--text-primary)",
        padding: "24px",
        width: "full",
        margin: "0 auto",
        fontFamily: "'JetBrains Mono', monospace",
        transition: "background-color 0.2s, color 0.2s",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "32px" }}>
        <div>
          <p style={{ fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "4px" }}>
            Smart Agriculture System
          </p>
          <h1 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>
            Farm Dashboard
          </h1>
        </div>

        <button
          onClick={toggle}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            padding: "8px 16px",
            borderRadius: "20px",
            border: "0.5px solid var(--accent-green)",
            background: "transparent",
            color: "var(--accent-green)",
            cursor: "pointer",
          }}
        >
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <StatusBar isOnline={isOnline} lastUpdate={lastUpdate} irrigation={data.irrigation} />
        <AutoModeControls autoMode={data.autoMode} onEnable={enableAuto} onDisable={disableAuto} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "10px" }}>
          {sensors.map((s) => <SensorCard key={s.label} {...s} />)}
        </div>

        <IrrigationControls irrigation={data.irrigation} onTurnOn={turnOn} onTurnOff={turnOff} />
        <FarmChart soil={history.soil} temperature={history.temperature} humidity={history.humidity} time={history.time} />
      </div>

      <p style={{ textAlign: "center", fontSize: "10px", color: "var(--text-faint)", marginTop: "24px", letterSpacing: "0.1em" }}>
        Polling every 5 s · 192.168.4.1
      </p>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  );
}