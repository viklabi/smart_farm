const card: React.CSSProperties = {
  display: "flex", alignItems: "center", justifyContent: "space-between",
  padding: "16px 20px", borderRadius: "14px",
  backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)",
};

const btn = (active: boolean): React.CSSProperties => ({
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 10, fontWeight: 700,
  letterSpacing: "0.1em", textTransform: "uppercase",
  padding: "10px 20px", borderRadius: "10px",
  border: "0.5px solid",
  background: "transparent",
  cursor: active ? "pointer" : "default",
  transition: "background 0.15s",
  borderColor: active ? "var(--accent-green)" : "var(--btn-dis-border)",
  color: active ? "var(--accent-green)" : "var(--btn-dis-text)",
});

interface AutoModeControlsProps {
  autoMode: boolean;
  onEnable: () => void;
  onDisable: () => void;
}

export function AutoModeControls({ autoMode, onEnable, onDisable }: AutoModeControlsProps) {
  return (
    <div style={card}>
      <div>
        <p style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 4 }}>
          Auto Mode
        </p>
        <p style={{ fontSize: 13, fontWeight: 700, color: autoMode ? "var(--accent-green)" : "var(--text-muted)", margin: 0 }}>
          {autoMode ? "Enabled" : "Disabled"}
        </p>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={onEnable} disabled={autoMode} style={btn(!autoMode)}>Enable</button>
        <button onClick={onDisable} disabled={!autoMode} style={btn(autoMode)}>Disable</button>
      </div>
    </div>
  );
}