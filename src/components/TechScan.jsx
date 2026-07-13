export default function TechScan({ team = "mercedes", count = 3 }) {
  const scans = Array.from({ length: count }, (_, i) => (
    <div
      key={i}
      className={`tech-scan-line ${team}`}
      style={{
        animationDelay: `${i * 2.5}s`,
        top: `${(i + 1) * 30}%`,
      }}
    />
  ));

  return <div className="pointer-events-none absolute inset-0 overflow-hidden">{scans}</div>;
}



