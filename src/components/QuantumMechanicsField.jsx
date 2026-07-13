import { useEffect, useRef } from "react";

export default function QuantumMechanicsField({ intensity = 0.6, speed = 1.0 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let particles = [];
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initialize quantum particles (electrons)
    const initParticles = () => {
      particles = [];
      const particleCount = Math.floor((canvas.width * canvas.height) / 50000);
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.5,
          angle: Math.random() * Math.PI * 2,
          speed: (Math.random() * 0.5 + 0.3) * speed,
          orbitRadius: Math.random() * 100 + 50,
          orbitCenterX: Math.random() * canvas.width,
          orbitCenterY: Math.random() * canvas.height,
          phase: Math.random() * Math.PI * 2,
          opacity: Math.random() * 0.4 + 0.2,
          wavePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    initParticles();

    const drawWaveFunction = (x, y, amplitude, frequency, phase, color) => {
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.3 * intensity;

      for (let i = 0; i < 200; i++) {
        const t = (i / 200) * Math.PI * 4;
        const waveX = x + (i * 2);
        const waveY = y + Math.sin(t * frequency + phase) * amplitude;
        
        if (i === 0) {
          ctx.moveTo(waveX, waveY);
        } else {
          ctx.lineTo(waveX, waveY);
        }
      }
      ctx.stroke();
    };

    const drawOrbital = (centerX, centerY, radius, angle, type = "s") => {
      ctx.save();
      ctx.globalAlpha = 0.15 * intensity;
      
      if (type === "s") {
        // s-orbital: spherical cloud
        const gradient = ctx.createRadialGradient(
          centerX, centerY, 0,
          centerX, centerY, radius
        );
        gradient.addColorStop(0, `rgba(100, 200, 255, ${0.3})`);
        gradient.addColorStop(0.5, `rgba(150, 100, 255, ${0.2})`);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === "p") {
        // p-orbital: dumbbell shape
        const gradient = ctx.createLinearGradient(
          centerX - radius, centerY,
          centerX + radius, centerY
        );
        gradient.addColorStop(0, "transparent");
        gradient.addColorStop(0.5, `rgba(255, 150, 200, ${0.25})`);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, radius, radius * 0.3, angle, 0, Math.PI * 2);
        ctx.fill();
      }
      
      ctx.restore();
    };

    const animate = () => {
      time += 0.01 * speed;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw wave functions in background
      for (let i = 0; i < 3; i++) {
        const x = (canvas.width / 4) * (i + 1);
        const y = canvas.height / 2;
        drawWaveFunction(
          x - 100,
          y,
          30 + Math.sin(time + i) * 10,
          0.5 + Math.sin(time * 0.5 + i) * 0.3,
          time * 2 + i,
          `rgba(${100 + i * 50}, ${150 + i * 30}, 255, 0.4)`
        );
      }

      // Draw electron orbitals
      const orbitalCenters = [
        { x: canvas.width * 0.2, y: canvas.height * 0.3, type: "s" },
        { x: canvas.width * 0.8, y: canvas.height * 0.7, type: "p" },
        { x: canvas.width * 0.5, y: canvas.height * 0.8, type: "s" },
      ];

      orbitalCenters.forEach((center, idx) => {
        drawOrbital(
          center.x,
          center.y,
          60 + Math.sin(time * 0.5 + idx) * 20,
          time + idx,
          center.type
        );
      });

      // Update and draw particles (electrons)
      particles.forEach((particle) => {
        // Orbital motion
        particle.angle += particle.speed * 0.01;
        particle.wavePhase += 0.02;

        // Calculate position with wave interference
        const baseX = particle.orbitCenterX + Math.cos(particle.angle + particle.phase) * particle.orbitRadius;
        const baseY = particle.orbitCenterY + Math.sin(particle.angle + particle.phase) * particle.orbitRadius;
        
        // Add quantum uncertainty (Heisenberg)
        const uncertainty = Math.sin(particle.wavePhase) * 5;
        particle.x = baseX + uncertainty * Math.cos(particle.angle * 2);
        particle.y = baseY + uncertainty * Math.sin(particle.angle * 2);

        // Draw particle with quantum glow
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.radius * 3
        );
        gradient.addColorStop(0, `rgba(100, 200, 255, ${particle.opacity})`);
        gradient.addColorStop(0.5, `rgba(150, 100, 255, ${particle.opacity * 0.5})`);
        gradient.addColorStop(1, "transparent");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius * 3, 0, Math.PI * 2);
        ctx.fill();

        // Core particle
        ctx.fillStyle = `rgba(200, 220, 255, ${particle.opacity * 1.5})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();

        // Reset if out of bounds
        if (
          particle.x < -50 || particle.x > canvas.width + 50 ||
          particle.y < -50 || particle.y > canvas.height + 50
        ) {
          particle.x = Math.random() * canvas.width;
          particle.y = Math.random() * canvas.height;
          particle.orbitCenterX = particle.x;
          particle.orbitCenterY = particle.y;
        }
      });

      // Draw interference patterns
      if (time % 10 < 5) {
        ctx.save();
        ctx.globalAlpha = 0.1 * intensity;
        ctx.strokeStyle = "rgba(150, 200, 255, 0.3)";
        ctx.lineWidth = 1;

        for (let i = 0; i < 5; i++) {
          const y = (canvas.height / 6) * (i + 1);
          ctx.beginPath();
          for (let x = 0; x < canvas.width; x += 2) {
            const interference = Math.sin((x / 20) + time * 2) * Math.cos((y / 20) + time);
            const patternY = y + interference * 15;
            if (x === 0) {
              ctx.moveTo(x, patternY);
            } else {
              ctx.lineTo(x, patternY);
            }
          }
          ctx.stroke();
        }
        ctx.restore();
      }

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
      style={{ mixBlendMode: "screen" }}
    />
  );
}
