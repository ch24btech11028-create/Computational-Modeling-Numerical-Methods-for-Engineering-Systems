import { useEffect, useState } from "react";

export default function RacingParticles({ team = "mercedes", count = 15 }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 4,
      duration: 3 + Math.random() * 2,
      color: team === "redbull"
        ? "rgba(255, 234, 0, 0.8)"
        : team === "ferrari"
        ? "rgba(255, 215, 0, 0.8)"
        : "rgba(0, 210, 190, 0.8)",
    }));
    setParticles(newParticles);
  }, [team, count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="racing-particle"
          style={{
            left: `${particle.left}%`,
            backgroundColor: particle.color,
            boxShadow: `0 0 10px ${particle.color}`,
            animation: `particle-race ${particle.duration}s linear infinite`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}



