import { useEffect, useRef } from "react";

export default function Wormhole({ size = 300, className = "", intensity = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const centerX = size / 2;
    const centerY = size / 2;
    let animationId;
    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      // Outer spacetime distortion rings
      for (let ring = 0; ring < 8; ring++) {
        const radius = (size * 0.1) + (ring * size * 0.08);
        const distortion = Math.sin(time * 0.02 + ring) * 10;

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(time * 0.005 * (ring % 2 === 0 ? 1 : -1));

        const gradient = ctx.createRadialGradient(0, 0, radius * 0.8, 0, 0, radius + distortion);
        gradient.addColorStop(0, `rgba(100,200,255,${0.1 * intensity})`);
        gradient.addColorStop(0.5, `rgba(150,100,255,${0.2 * intensity})`);
        gradient.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, radius + distortion, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();
      }

      // Inner wormhole tunnel
      const tunnelGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, size * 0.3);
      tunnelGradient.addColorStop(0, 'rgba(255,255,255,0.9)');
      tunnelGradient.addColorStop(0.3, 'rgba(200,150,255,0.7)');
      tunnelGradient.addColorStop(0.6, 'rgba(100,50,200,0.5)');
      tunnelGradient.addColorStop(1, 'rgba(0,0,0,0.8)');

      ctx.fillStyle = tunnelGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, size * 0.25, 0, Math.PI * 2);
      ctx.fill();

      // Energy particles spiraling into the wormhole
      for (let i = 0; i < 20; i++) {
        const angle = (i / 20) * Math.PI * 2 + time * 0.03;
        const radius = (size * 0.15) + Math.sin(time * 0.05 + i) * 20;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        const particleGradient = ctx.createRadialGradient(x, y, 0, x, y, 3);
        particleGradient.addColorStop(0, 'rgba(255,255,255,0.9)');
        particleGradient.addColorStop(1, 'rgba(150,200,255,0.4)');

        ctx.fillStyle = particleGradient;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Gravitational waves emanating outward
      for (let wave = 0; wave < 4; wave++) {
        const waveRadius = (size * 0.4) + (wave * 30) + time * 2;
        const opacity = Math.max(0, 1 - (waveRadius / (size * 0.8)));

        ctx.strokeStyle = `rgba(100,150,255,${opacity * 0.3 * intensity})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(centerX, centerY, waveRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Quantum foam at the event horizon
      const foamSize = size * 0.08;
      for (let i = 0; i < 50; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = size * 0.18 + Math.random() * foamSize;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        ctx.fillStyle = `rgba(255,200,100,${0.5 + Math.random() * 0.5})`;
        ctx.beginPath();
        ctx.arc(x, y, 0.5, 0, Math.PI * 2);
        ctx.fill();
      }

      time += 1;
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [size, intensity]);

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className="pointer-events-none"
      />
      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, rgba(100,200,255,${0.1 * intensity}) 0%, transparent 70%)`,
          filter: 'blur(20px)',
        }}
      />
    </div>
  );
}



