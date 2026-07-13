export default function SpeedLines({ team = "mercedes", count = 4 }) {
  const getLineColor = () => {
    if (team === "redbull") return "rgba(255, 234, 0, 0.3)";
    if (team === "ferrari") return "rgba(255, 215, 0, 0.3)";
    return "rgba(0, 210, 190, 0.3)";
  };

  const lines = Array.from({ length: count }, (_, i) => (
    <div
      key={i}
      className="speed-line"
      style={{
        animationDelay: `${i * 0.4}s`,
        left: `${(i + 1) * 20}%`,
        background: `linear-gradient(180deg, transparent 0%, ${getLineColor()} 50%, transparent 100%)`,
      }}
    />
  ));

  return <div className="pointer-events-none absolute inset-0 overflow-hidden">{lines}</div>;
}

