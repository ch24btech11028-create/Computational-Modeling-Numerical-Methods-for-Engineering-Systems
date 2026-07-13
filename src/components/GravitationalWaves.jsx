import { useEffect, useRef } from "react";

export default function GravitationalWaves({ className = "", intensity = 1, speed = 1 }) {
  const svgRef = useRef(null);

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      <svg
        ref={svgRef}
        className="w-full h-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Fluid gradient definitions */}
          <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(100, 150, 255, 0.3)">
              <animate attributeName="stop-color" values="rgba(100, 150, 255, 0.3);rgba(150, 100, 255, 0.4);rgba(100, 150, 255, 0.3)" dur="4s" repeatCount="indefinite" />
            </stop>
            <stop offset="50%" stopColor="rgba(150, 200, 255, 0.2)">
              <animate attributeName="stop-color" values="rgba(150, 200, 255, 0.2);rgba(200, 150, 255, 0.3);rgba(150, 200, 255, 0.2)" dur="4s" repeatCount="indefinite" />
            </stop>
            <stop offset="100%" stopColor="rgba(200, 250, 255, 0)">
              <animate attributeName="stop-color" values="rgba(200, 250, 255, 0);rgba(250, 200, 255, 0.1);rgba(200, 250, 255, 0)" dur="4s" repeatCount="indefinite" />
            </stop>
          </linearGradient>

          <radialGradient id="distortionGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.1)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </radialGradient>

          {/* Fluid animation path */}
          <path id="fluidPath" d="M0,400 Q300,350 600,400 T1200,400">
            <animate
              attributeName="d"
              values="M0,400 Q300,350 600,400 T1200,400;M0,400 Q300,450 600,350 T1200,400;M0,400 Q300,350 600,450 T1200,400"
              dur="8s"
              repeatCount="indefinite"
            />
          </path>
        </defs>

        {/* Primary gravitational wave */}
        <path
          d="M-100,400 Q200,350 500,400 T1100,400"
          fill="none"
          stroke="url(#waveGradient1)"
          strokeWidth="3"
          opacity={intensity * 0.8}
        >
          <animate
            attributeName="d"
            values="M-100,400 Q200,350 500,400 T1100,400;M-100,400 Q200,450 500,350 T1100,400;M-100,400 Q200,350 500,450 T1100,400"
            dur={`${8 / speed}s`}
            repeatCount="indefinite"
          />
          <animate
            attributeName="stroke-width"
            values="3;5;3"
            dur={`${4 / speed}s`}
            repeatCount="indefinite"
          />
        </path>

        {/* Secondary wave with phase difference */}
        <path
          d="M-100,400 Q200,450 500,400 T1100,400"
          fill="none"
          stroke="rgba(150, 100, 255, 0.4)"
          strokeWidth="2"
          opacity={intensity * 0.6}
        >
          <animate
            attributeName="d"
            values="M-100,400 Q200,450 500,400 T1100,400;M-100,400 Q200,350 500,450 T1100,400;M-100,400 Q200,450 500,350 T1100,400"
            dur={`${6 / speed}s`}
            repeatCount="indefinite"
          />
        </path>

        {/* Tertiary wave for depth */}
        <path
          d="M-100,400 Q200,400 500,450 T1100,400"
          fill="none"
          stroke="rgba(200, 150, 255, 0.3)"
          strokeWidth="1.5"
          opacity={intensity * 0.4}
        >
          <animate
            attributeName="d"
            values="M-100,400 Q200,400 500,450 T1100,400;M-100,400 Q200,450 500,400 T1100,400;M-100,400 Q200,400 500,350 T1100,400"
            dur={`${10 / speed}s`}
            repeatCount="indefinite"
          />
        </path>

        {/* Spacetime distortion effects */}
        {Array.from({ length: 8 }, (_, i) => (
          <circle
            key={i}
            cx={150 + i * 120}
            cy={400 + Math.sin(i) * 50}
            r="20"
            fill="url(#distortionGradient)"
            opacity={intensity * 0.3}
          >
            <animate
              attributeName="cy"
              values={`${400 + Math.sin(i) * 50};${400 + Math.sin(i + Math.PI) * 50};${400 + Math.sin(i) * 50}`}
              dur={`${5 + i * 0.5}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="r"
              values="20;30;20"
              dur={`${3 + i * 0.3}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}

        {/* Energy ripples */}
        {Array.from({ length: 6 }, (_, i) => (
          <ellipse
            key={`ripple-${i}`}
            cx={600}
            cy={400}
            rx={50 + i * 30}
            ry={30 + i * 20}
            fill="none"
            stroke="rgba(100, 200, 255, 0.2)"
            strokeWidth="1"
            opacity={intensity * (1 - i * 0.15)}
          >
            <animate
              attributeName="rx"
              values={`${50 + i * 30};${80 + i * 30};${50 + i * 30}`}
              dur={`${4 + i * 0.5}s`}
              repeatCount="indefinite"
            />
            <animate
              attributeName="ry"
              values={`${30 + i * 20};${50 + i * 20};${30 + i * 20}`}
              dur={`${4 + i * 0.5}s`}
              repeatCount="indefinite"
            />
          </ellipse>
        ))}

        {/* Quantum fluctuations */}
        {Array.from({ length: 15 }, (_, i) => (
          <rect
            key={`quantum-${i}`}
            x={Math.random() * 1200}
            y={Math.random() * 800}
            width="1"
            height="1"
            fill="rgba(255, 255, 255, 0.8)"
          >
            <animate
              attributeName="opacity"
              values="0;1;0"
              dur={`${2 + Math.random() * 3}s`}
              repeatCount="indefinite"
              begin={`${Math.random() * 5}s`}
            />
          </rect>
        ))}
      </svg>
    </div>
  );
}



