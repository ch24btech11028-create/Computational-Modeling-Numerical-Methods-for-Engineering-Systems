import { useEffect, useRef } from "react";

export default function SpacetimeDistortion({ className = "", intensity = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    let animationId;
    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Create spacetime fabric distortion
      for (let layer = 0; layer < 5; layer++) {
        const baseRadius = 50 + layer * 40;
        const distortion = Math.sin(time * 0.01 + layer) * 20 * intensity;

        ctx.save();
        ctx.globalCompositeOperation = layer === 0 ? 'source-over' : 'lighter';
        ctx.globalAlpha = (1 - layer * 0.15) * intensity;

        // Draw distorted spacetime grid
        ctx.strokeStyle = `rgba(100, 150, 255, ${(0.3 - layer * 0.05) * intensity})`;
        ctx.lineWidth = 1;

        // Horizontal distortion lines
        for (let y = 0; y < canvas.height; y += 30) {
          ctx.beginPath();
          for (let x = 0; x < canvas.width; x += 5) {
            const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
            const distortionFactor = Math.max(0, 1 - distance / (baseRadius + distortion));
            const distortedY = y + Math.sin(time * 0.02 + x * 0.01 + layer) * distortionFactor * 10;

            if (x === 0) {
              ctx.moveTo(x, distortedY);
            } else {
              ctx.lineTo(x, distortedY);
            }
          }
          ctx.stroke();
        }

        // Vertical distortion lines
        for (let x = 0; x < canvas.width; x += 30) {
          ctx.beginPath();
          for (let y = 0; y < canvas.height; y += 5) {
            const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
            const distortionFactor = Math.max(0, 1 - distance / (baseRadius + distortion));
            const distortedX = x + Math.sin(time * 0.02 + y * 0.01 + layer + Math.PI/2) * distortionFactor * 10;

            if (y === 0) {
              ctx.moveTo(distortedX, y);
            } else {
              ctx.lineTo(distortedX, y);
            }
          }
          ctx.stroke();
        }

        ctx.restore();
      }

      // Energy vortex at center
      const vortexGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 80);
      vortexGradient.addColorStop(0, `rgba(255, 255, 255, ${0.1 * intensity})`);
      vortexGradient.addColorStop(0.5, `rgba(100, 200, 255, ${0.05 * intensity})`);
      vortexGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = vortexGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 80, 0, Math.PI * 2);
      ctx.fill();

      // Rotating energy particles
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2 + time * 0.02;
        const radius = 60 + Math.sin(time * 0.03 + i) * 10;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        const particleGradient = ctx.createRadialGradient(x, y, 0, x, y, 3);
        particleGradient.addColorStop(0, `rgba(255, 255, 255, ${0.8 * intensity})`);
        particleGradient.addColorStop(1, `rgba(100, 150, 255, ${0.4 * intensity})`);

        ctx.fillStyle = particleGradient;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      time += 1;
      animationId = requestAnimationFrame(draw);
    };

    const setCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);
    draw();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ mixBlendMode: 'multiply' }}
    />
  );
}



