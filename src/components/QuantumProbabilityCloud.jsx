import { useEffect, useRef } from "react";

export default function QuantumProbabilityCloud({ intensity = 0.4, speed = 1.0, position = { x: 50, y: 50 } }) {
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
      const radius = 80 + Math.sin(time * 0.3) * 20;

      // Use a native canvas gradient instead of rebuilding every viewport pixel.
      // This preserves the probability-cloud look without blocking the first render.
      const cloudGradient = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        radius * 1.8,
      );
      const pulse = 0.75 + Math.sin(time * 0.5) * 0.1;
      cloudGradient.addColorStop(0, `rgba(100, 200, 255, ${0.18 * intensity * pulse})`);
      cloudGradient.addColorStop(0.45, `rgba(150, 100, 255, ${0.1 * intensity})`);
      cloudGradient.addColorStop(1, "rgba(100, 150, 255, 0)");
      ctx.fillStyle = cloudGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Draw quantum uncertainty boundary (fuzzy edge)
      ctx.save();
      ctx.globalAlpha = 0.15 * intensity;
      ctx.strokeStyle = "rgba(150, 200, 255, 0.4)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();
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

