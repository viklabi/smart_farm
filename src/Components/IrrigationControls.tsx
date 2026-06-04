const card: React.CSSProperties = {
  padding: "20px", borderRadius: "16px",
  backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)",
};

const btn = (variant: "on" | "off", disabled: boolean): React.CSSProperties => ({
  flex: 1,
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 11, fontWeight: 700,
  letterSpacing: "0.1em", textTransform: "uppercase",
  padding: "12px", borderRadius: "12px",
  border: "0.5px solid",
  background: "transparent",
  cursor: disabled ? "default" : "pointer",
  transition: "background 0.15s",
  borderColor: disabled
    ? "var(--btn-dis-border)"
    : variant === "on" ? "var(--btn-on-border)" : "var(--btn-off-border)",
  color: disabled
    ? "var(--btn-dis-text)"
    : variant === "on" ? "var(--btn-on-text)" : "var(--btn-off-text)",
});

interface IrrigationControlsProps {
  irrigation: boolean;
  onTurnOn: () => void;
  onTurnOff: () => void;
}

export function IrrigationControls({ irrigation, onTurnOn, onTurnOff }: IrrigationControlsProps) {
  return (
    <div style={card}>
      <p style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 14 }}>
        Manual Control
      </p>
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={onTurnOn} disabled={irrigation} style={btn("on", irrigation)}>
          {irrigation ? "Running" : "Turn On"}
        </button>
        <button onClick={onTurnOff} disabled={!irrigation} style={btn("off", !irrigation)}>
          Turn Off
        </button>
      </div>
    </div>
  );
}