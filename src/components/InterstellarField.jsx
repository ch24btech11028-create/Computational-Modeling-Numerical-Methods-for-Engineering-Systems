import { useEffect, useRef } from "react";

export default function InterstellarField({ className = "", density = 1 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const stars = [];
    const nebulae = [];
    const cosmicDust = [];

    // Initialize stars
    for (let i = 0; i < 200 * density; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        brightness: Math.random(),
        twinkleSpeed: 0.01 + Math.random() * 0.02,
        size: 0.5 + Math.random() * 1.5,
        color: Math.random() > 0.7 ? '#FFD700' : '#FFFFFF', // Some golden stars
      });
    }

    // Initialize nebulae
    for (let i = 0; i < 3; i++) {
      nebulae.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: 100 + Math.random() * 200,
        colors: [
          `rgba(${100 + Math.random() * 100}, ${50 + Math.random() * 50}, ${150 + Math.random() * 100}, 0.1)`,
          `rgba(${150 + Math.random() * 100}, ${100 + Math.random() * 100}, ${200 + Math.random() * 55}, 0.05)`,
          `rgba(${200 + Math.random() * 55}, ${150 + Math.random() * 100}, ${255}, 0.08)`,
        ],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.002,
      });
    }

    // Initialize cosmic dust
    for (let i = 0; i < 100 * density; i++) {
      cosmicDust.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: 0.1 + Math.random() * 0.3,
        opacity: Math.random() * 0.5,
        color: `rgba(${150 + Math.random() * 105}, ${150 + Math.random() * 105}, ${150 + Math.random() * 105}, ${Math.random() * 0.3})`,
      });
    }

    let animationId;
    let time = 0;

    const setCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw nebulae
      nebulae.forEach((nebula) => {
        ctx.save();
        ctx.translate(nebula.x, nebula.y);
        ctx.rotate(nebula.rotation + time * nebula.rotationSpeed);

        nebula.colors.forEach((color, colorIndex) => {
          const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, nebula.radius * (1 - colorIndex * 0.3));
          gradient.addColorStop(0, color);
          gradient.addColorStop(1, 'rgba(0,0,0,0)');

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(0, 0, nebula.radius * (1 - colorIndex * 0.3), 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.restore();
      });

      // Draw cosmic dust
      cosmicDust.forEach((dust) => {
        dust.x += dust.vx;
        dust.y += dust.vy;

        // Wrap around edges
        if (dust.x < 0) dust.x = canvas.width;
        if (dust.x > canvas.width) dust.x = 0;
        if (dust.y < 0) dust.y = canvas.height;
        if (dust.y > canvas.height) dust.y = 0;

        ctx.fillStyle = dust.color;
        ctx.beginPath();
        ctx.arc(dust.x, dust.y, dust.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw stars
      stars.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed) * 0.5 + 0.5;
        const brightness = star.brightness * twinkle;

        ctx.fillStyle = star.color;
        ctx.globalAlpha = brightness;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Star glow
        if (brightness > 0.7) {
          const glowGradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 3);
          glowGradient.addColorStop(0, `rgba(255, 255, 255, ${brightness * 0.2})`);
          glowGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.fillStyle = glowGradient;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 1;
      });

      // Draw distant galaxies
      for (let i = 0; i < 5; i++) {
        const galaxyX = (canvas.width * 0.2) + (i * canvas.width * 0.15);
        const galaxyY = canvas.height * 0.3 + Math.sin(time * 0.001 + i) * 50;

        const galaxyGradient = ctx.createRadialGradient(galaxyX, galaxyY, 0, galaxyX, galaxyY, 30);
        galaxyGradient.addColorStop(0, 'rgba(200, 100, 255, 0.3)');
        galaxyGradient.addColorStop(0.5, 'rgba(100, 200, 255, 0.2)');
        galaxyGradient.addColorStop(1, 'rgba(50, 100, 200, 0)');

        ctx.fillStyle = galaxyGradient;
        ctx.beginPath();
        ctx.arc(galaxyX, galaxyY, 30, 0, Math.PI * 2);
        ctx.fill();

        // Galaxy arms
        ctx.strokeStyle = 'rgba(150, 150, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(galaxyX, galaxyY, 25, 0, Math.PI * 1.5);
        ctx.stroke();
      }

      time += 1;
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ mixBlendMode: 'screen' }}
    />
  );
}


