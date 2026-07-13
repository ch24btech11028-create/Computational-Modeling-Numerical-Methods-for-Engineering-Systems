import { useEffect, useRef } from "react";

export default function QuantumWaveInterference({ intensity = 0.5, speed = 1.0 }) {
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
      time += 0.02 * speed;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw interference pattern from two sources (double-slit experiment)
      const source1X = canvas.width * 0.3;
      const source2X = canvas.width * 0.7;
      const sourceY = canvas.height * 0.5;

      ctx.save();
      ctx.globalAlpha = 0.3 * intensity;

      // Draw wave interference pattern (optimized: only draw visible interference fringes)
      const step = 6; // Sample fewer pixels to keep page animation responsive
      const wavelength = 40;
      const threshold = 0.3;
      
      for (let y = 0; y < canvas.height; y += step) {
        for (let x = 0; x < canvas.width; x += step) {
          // Distance from each source
          const dx1 = x - source1X;
          const dy1 = y - sourceY;
          const dx2 = x - source2X;
          const dy2 = y - sourceY;
          
          // Approximate distance (faster than sqrt)
          const dist1 = Math.sqrt(dx1 * dx1 + dy1 * dy1);
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

          // Wave function from each source
          const wave1 = Math.sin((dist1 / wavelength) * Math.PI * 2 + time * 2);
          const wave2 = Math.sin((dist2 / wavelength) * Math.PI * 2 + time * 2);

          // Constructive and destructive interference
          const interference = (wave1 + wave2) / 2;
          const intensityValue = (interference + 1) / 2; // Normalize to 0-1

          if (intensityValue > threshold) {
            const alpha = (intensityValue - threshold) / (1 - threshold) * 0.4;
            ctx.fillStyle = `rgba(100, 200, 255, ${alpha})`;
            ctx.fillRect(x, y, step, step);
          }
        }
      }

      // Draw wave sources
      ctx.globalAlpha = 0.6 * intensity;
      const sourceGradient1 = ctx.createRadialGradient(source1X, sourceY, 0, source1X, sourceY, 20);
      sourceGradient1.addColorStop(0, "rgba(100, 200, 255, 0.8)");
      sourceGradient1.addColorStop(1, "transparent");
      ctx.fillStyle = sourceGradient1;
      ctx.beginPath();
      ctx.arc(source1X, sourceY, 20, 0, Math.PI * 2);
      ctx.fill();

      const sourceGradient2 = ctx.createRadialGradient(source2X, sourceY, 0, source2X, sourceY, 20);
      sourceGradient2.addColorStop(0, "rgba(150, 100, 255, 0.8)");
      sourceGradient2.addColorStop(1, "transparent");
      ctx.fillStyle = sourceGradient2;
      ctx.beginPath();
      ctx.arc(source2X, sourceY, 20, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: "screen", opacity: 0.6 }}
    />
  );
}
