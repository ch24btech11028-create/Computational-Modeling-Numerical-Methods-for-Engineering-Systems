import { useEffect, useRef } from "react";

const TAU = Math.PI * 2;
const ASTEROID_COUNT = 18;

function createAsteroid(canvas) {
  const speed = 0.08 + Math.random() * 0.12;
  const radius = 1 + Math.random() * 2.6;
  const angle = Math.random() * TAU;
  const distance = 40 + Math.random() * 60;
  const direction = Math.random() > 0.5 ? 1 : -1;
  return {
    x: (Math.random() - 0.5) * canvas.width,
    y: (Math.random() - 0.5) * canvas.height,
    vx: Math.cos(angle) * speed * direction,
    vy: Math.sin(angle) * speed * direction,
    radius,
    distance,
    angle,
    direction,
  };
}

function resolveCollision(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const distance = Math.sqrt(dx * dx + dy * dy) || 1;

  if (distance < a.radius + b.radius + 6) {
    const nx = dx / distance;
    const ny = dy / distance;

    const p = 2 * (a.vx * nx + a.vy * ny - b.vx * nx - b.vy * ny) / 2;

    a.vx = a.vx - p * nx;
    a.vy = a.vy - p * ny;
    b.vx = b.vx + p * nx;
    b.vy = b.vy + p * ny;

    const overlap = a.radius + b.radius + 6 - distance;
    a.x -= overlap * nx * 0.5;
    a.y -= overlap * ny * 0.5;
    b.x += overlap * nx * 0.5;
    b.y += overlap * ny * 0.5;
  }
}

export default function AsteroidField({ className = "" }) {
  const canvasRef = useRef(null);
  const animationRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    const asteroids = Array.from({ length: ASTEROID_COUNT }, () => createAsteroid(canvas));

    const setSize = () => {
      const { clientWidth, clientHeight } = canvas;
      canvas.width = clientWidth * window.devicePixelRatio;
      canvas.height = clientHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    setSize();
    window.addEventListener("resize", setSize);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < asteroids.length; i += 1) {
        const asteroid = asteroids[i];

        asteroid.x += asteroid.vx;
        asteroid.y += asteroid.vy;

        if (asteroid.x < -canvas.width * 0.6) asteroid.x = canvas.width * 0.6;
        if (asteroid.x > canvas.width * 0.6) asteroid.x = -canvas.width * 0.6;
        if (asteroid.y < -canvas.height * 0.6) asteroid.y = canvas.height * 0.6;
        if (asteroid.y > canvas.height * 0.6) asteroid.y = -canvas.height * 0.6;

        for (let j = i + 1; j < asteroids.length; j += 1) {
          resolveCollision(asteroid, asteroids[j]);
        }

        ctx.beginPath();
        ctx.fillStyle = "rgba(168, 216, 185, 0.7)";
        ctx.shadowColor = "rgba(23, 133, 130, 0.5)";
        ctx.shadowBlur = 15;
        ctx.arc(asteroid.x + canvas.width / 2, asteroid.y + canvas.height / 2, asteroid.radius, 0, TAU);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.strokeStyle = "rgba(23, 133, 130, 0.15)";
        ctx.arc(asteroid.x + canvas.width / 2, asteroid.y + canvas.height / 2, asteroid.radius * 3, 0, TAU);
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", setSize);
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <div className={`celestial-asteroid-field ${className}`}>
      <canvas ref={canvasRef} />
    </div>
  );
}

