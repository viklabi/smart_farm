const s = {
  wrap: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "12px 20px", borderRadius: "14px",
    backgroundColor: "var(--bg-card)", border: "0.5px solid var(--border)",
  } as React.CSSProperties,
  dot: (on: boolean): React.CSSProperties => ({
    width: 8, height: 8, borderRadius: "50%",
    background: on ? "var(--accent-green)" : "var(--accent-red)",
    boxShadow: on ? "0 0 8px var(--glow-green)" : "none",
  }),
  tag: (on: boolean): React.CSSProperties => ({
    fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase",
    color: on ? "var(--accent-green)" : "var(--accent-red)",
  }),
  muted: { fontSize: 11, color: "var(--text-muted)" } as React.CSSProperties,
};

interface StatusBarProps {
  isOnline: boolean;
  lastUpdate: string;
  irrigation: boolean;
}

export function StatusBar({ isOnline, lastUpdate, irrigation }: StatusBarProps) {
  return (
    <div style={s.wrap}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={s.dot(isOnline)} />
        <span style={s.tag(isOnline)}>{isOnline ? "Live" : "Disconnected"}</span>
      </div>

      <span style={s.muted}>{lastUpdate ? `Updated ${lastUpdate}` : "Awaiting data…"}</span>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ ...s.muted, letterSpacing: "0.12em", textTransform: "uppercase" }}>Irrigation</span>
        <span style={s.dot(irrigation)} />
        <span style={s.tag(irrigation)}>{irrigation ? "ON" : "OFF"}</span>
      </div>
    </div>
  );
}