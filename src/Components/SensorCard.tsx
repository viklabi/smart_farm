interface SensorCardProps {
  label: string;
  value: number;
  unit: string;
  status: string;
  statusOk: boolean;
  accentVar: string;
  glowVar: string;
}

export function SensorCard({ label, value, unit, status, statusOk, accentVar, glowVar }: SensorCardProps) {
  const accent = `var(${accentVar})`;
  const glow = `var(${glowVar})`;
  const okColor = "var(--accent-green)";

  return (
    <div style={{
      position: "relative", overflow: "hidden",
      padding: "20px", borderRadius: "16px",
      backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)",
    }}>
      <p style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 8 }}>
        {label}
      </p>

      <p style={{ fontSize: 38, fontWeight: 700, lineHeight: 1, color: accent, textShadow: `0 0 20px ${glow}`, margin: 0 }}>
        {value}
        <span style={{ fontSize: 18, fontWeight: 400, opacity: 0.55, marginLeft: 2 }}>{unit}</span>
      </p>

      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12 }}>
        <span style={{
          width: 6, height: 6, borderRadius: "50%",
          background: statusOk ? okColor : accent,
          boxShadow: `0 0 6px ${statusOk ? "var(--glow-green)" : glow}`,
          display: "inline-block",
        }} />
        <span style={{ fontSize: 11, color: statusOk ? okColor : accent }}>{status}</span>
      </div>
    </div>
  );
}