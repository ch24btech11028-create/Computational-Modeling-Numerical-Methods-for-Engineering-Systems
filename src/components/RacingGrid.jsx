export default function RacingGrid({ team = "mercedes" }) {
  const color = team === "redbull" 
    ? "rgba(255, 234, 0, 0.05)" 
    : team === "ferrari" 
    ? "rgba(220, 0, 0, 0.05)" 
    : "rgba(0, 210, 190, 0.05)";

  return (
    <div
      className="racing-grid pointer-events-none absolute inset-0"
      style={{
        backgroundImage: `
          linear-gradient(${color} 1px, transparent 1px),
          linear-gradient(90deg, ${color} 1px, transparent 1px)
        `,
      }}
    />
  );
}



