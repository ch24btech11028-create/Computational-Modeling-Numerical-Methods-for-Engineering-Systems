import { useEffect, useRef } from "react";

export default function EnergyLevelTransitions({ intensity = 0.6, speed = 1.0, position = { x: 70, y: 60 } }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const animate = () => {
      time += 0.01 * speed;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = (position.x / 100) * canvas.width;
      const centerY = (position.y / 100) * canvas.height;

      // Draw energy levels (horizontal lines with quantum spacing)
      const numLevels = 4;
      const levelSpacing = 40;
      const baseY = centerY - (numLevels * levelSpacing) / 2;

      ctx.save();
      ctx.globalAlpha = 0.4 * intensity;
      ctx.strokeStyle = "rgba(100, 200, 255, 0.5)";
      ctx.lineWidth = 1.5;

      for (let i = 0; i < numLevels; i++) {
        const y = baseY + i * levelSpacing;
        const levelWidth = 120 + Math.sin(time * 0.5 + i) * 20;

        // Draw energy level line
        ctx.beginPath();
        ctx.moveTo(centerX - levelWidth / 2, y);
        ctx.lineTo(centerX + levelWidth / 2, y);
        ctx.stroke();

        // Draw energy level label (quantum number)
        ctx.font = "10px monospace";
        ctx.fillStyle = `rgba(150, 200, 255, ${0.6 + Math.sin(time + i) * 0.2})`;
        ctx.fillText(`n=${i + 1}`, centerX - levelWidth / 2 - 30, y + 4);
      }

      // Draw quantum transitions (photons/phonons)
      const transitionProb = 0.3;
      if (Math.random() < transitionProb) {
        const fromLevel = Math.floor(Math.random() * (numLevels - 1));
        const toLevel = fromLevel + 1;

        const fromY = baseY + fromLevel * levelSpacing;
        const toY = baseY + toLevel * levelSpacing;
        const transitionX = centerX + (Math.random() - 0.5) * 60;

        // Draw photon (wavy line)
        ctx.save();
        ctx.globalAlpha = 0.6 * intensity;
        ctx.strokeStyle = "rgba(255, 200, 100, 0.8)";
        ctx.lineWidth = 2;

        ctx.beginPath();
        const steps = 20;
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const y = fromY + (toY - fromY) * t;
          const x = transitionX + Math.sin(t * Math.PI * 4 + time * 2) * 8;
          if (s === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        // Draw photon glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = "rgba(255, 200, 100, 0.6)";
        ctx.stroke();
        ctx.restore();
      }

      // Draw electron in current energy level
      const currentLevel = Math.floor((Math.sin(time * 0.3) + 1) * (numLevels - 1) / 2);
      const electronY = baseY + currentLevel * levelSpacing;
      const electronX = centerX + Math.sin(time * 2) * 40;

      // Electron cloud
      const electronGradient = ctx.createRadialGradient(
        electronX, electronY, 0,
        electronX, electronY, 12
      );
      electronGradient.addColorStop(0, "rgba(100, 200, 255, 0.6)");
      electronGradient.addColorStop(0.5, "rgba(150, 100, 255, 0.3)");
      electronGradient.addColorStop(1, "transparent");

      ctx.fillStyle = electronGradient;
      ctx.beginPath();
      ctx.arc(electronX, electronY, 12, 0, Math.PI * 2);
      ctx.fill();

      // Electron core
      ctx.fillStyle = "rgba(200, 220, 255, 0.9)";
      ctx.beginPath();
      ctx.arc(electronX, electronY, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity, speed, position]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: "screen" }}
    />
  );
}


