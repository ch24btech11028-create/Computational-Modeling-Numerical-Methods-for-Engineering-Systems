import { useEffect, useRef } from "react";

export default function QuantumSpinVisualization({ intensity = 0.5, speed = 1.0, position = { x: 30, y: 40 } }) {
  const containerRef = useRef(null);

  useEffect(() => {
    // This component uses CSS animations for quantum spin visualization
    // The actual spinning is handled by CSS keyframes
  }, [intensity, speed, position]);

  return (
    <div
      ref={containerRef}
      className="absolute pointer-events-none z-0 quantum-spin-visualization"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        opacity: intensity,
        width: "80px",
        height: "80px",
        transform: "translate(-50%, -50%)",
      }}
    >
      {/* Quantum spin cloud */}
      <div
        className="quantum-spin-cloud"
        style={{
          width: "60px",
          height: "60px",
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(100, 200, 255, 0.15) 0%, transparent 70%)",
          filter: "blur(15px)",
          animation: `spin-cloud-pulse ${4 / speed}s ease-in-out infinite`,
        }}
      />
      
      {/* Spin up state */}
      <div
        className="quantum-spin-arrow quantum-spin-up"
        style={{
          width: "40px",
          height: "40px",
          position: "absolute",
          left: "50%",
          top: "50%",
          animation: `spin-precess ${8 / speed}s linear infinite`,
        }}
      >
        <div
          style={{
            width: "2px",
            height: "20px",
            background: "linear-gradient(180deg, rgba(100, 200, 255, 0.8), rgba(150, 100, 255, 0.6))",
            margin: "10px auto 0",
            borderRadius: "1px",
            boxShadow: "0 0 10px rgba(100, 200, 255, 0.5)",
          }}
        />
      </div>

      {/* Spin down state (opposite) */}
      <div
        className="quantum-spin-arrow quantum-spin-down"
        style={{
          width: "40px",
          height: "40px",
          position: "absolute",
          left: "50%",
          top: "50%",
          animation: `spin-precess-reverse ${8 / speed}s linear infinite`,
        }}
      >
        <div
          style={{
            width: "2px",
            height: "20px",
            background: "linear-gradient(0deg, rgba(255, 150, 200, 0.8), rgba(200, 100, 255, 0.6))",
            margin: "10px auto 0",
            borderRadius: "1px",
            boxShadow: "0 0 10px rgba(255, 150, 200, 0.5)",
            transform: "rotate(180deg)",
          }}
        />
      </div>
    </div>
  );
}

