import { useEffect, useRef } from "react";

export default function BlackHole({ size = 400, className = "", intensity = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const centerX = size / 2;
    const centerY = size / 2;
    const eventHorizon = size * 0.15;
    const photonSphere = size * 0.25;
    const accretionDisk = size * 0.35;

    let animationId;
    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      // Event Horizon (absolute darkness)
      const horizonGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, eventHorizon);
      horizonGradient.addColorStop(0, 'rgba(0,0,0,1)');
      horizonGradient.addColorStop(0.8, 'rgba(0,0,0,0.9)');
      horizonGradient.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = horizonGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, eventHorizon, 0, Math.PI * 2);
      ctx.fill();

      // Photon Sphere (bright ring)
      const photonGradient = ctx.createRadialGradient(centerX, centerY, photonSphere * 0.8, centerX, centerY, photonSphere);
      photonGradient.addColorStop(0, 'rgba(255,255,255,0.9)');
      photonGradient.addColorStop(0.7, 'rgba(200,200,255,0.6)');
      photonGradient.addColorStop(1, 'rgba(100,100,255,0)');
      ctx.strokeStyle = photonGradient;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(centerX, centerY, photonSphere, 0, Math.PI * 2);
      ctx.stroke();

      // Accretion Disk (rotating plasma)
      const diskGradient = ctx.createRadialGradient(centerX, centerY, accretionDisk * 0.5, centerX, centerY, accretionDisk);
      diskGradient.addColorStop(0, 'rgba(255,150,50,0.8)');
      diskGradient.addColorStop(0.3, 'rgba(255,100,0,0.6)');
      diskGradient.addColorStop(0.6, 'rgba(200,50,100,0.4)');
      diskGradient.addColorStop(1, 'rgba(100,0,150,0)');

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(time * 0.02);
      ctx.fillStyle = diskGradient;
      ctx.beginPath();
      ctx.ellipse(0, 0, accretionDisk, accretionDisk * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Gravitational Lensing (distortion effect)
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + time * 0.01;
        const radius = accretionDisk * 0.8;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        ctx.strokeStyle = `rgba(100,200,255,${0.3 * intensity})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, 15, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Hawking Radiation particles
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2 + time * 0.03;
        const radius = eventHorizon * 0.8;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        ctx.fillStyle = `rgba(255,255,255,${0.5 + Math.sin(time * 0.1 + i) * 0.3})`;
        ctx.beginPath();
        ctx.arc(x, y, 1, 0, Math.PI * 2);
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
    </div>
  );
}



