const palette = {
  // Mercedes AMG-Petronas
  amg: 'radial-gradient(circle, rgba(0, 210, 190, 0.6) 0%, rgba(192, 192, 192, 0.3) 50%, transparent 70%)',
  mercedes: 'radial-gradient(circle, rgba(0, 210, 190, 0.7) 0%, rgba(0, 0, 0, 0.4) 55%, transparent 70%)',
  // Red Bull Racing
  redbull: 'radial-gradient(circle, rgba(30, 65, 255, 0.6) 0%, rgba(255, 24, 1, 0.3) 50%, transparent 70%)',
  redbullNavy: 'radial-gradient(circle, rgba(30, 65, 255, 0.7) 0%, rgba(6, 0, 239, 0.4) 55%, transparent 70%)',
  redbullYellow: 'radial-gradient(circle, rgba(255, 234, 0, 0.5) 0%, rgba(30, 65, 255, 0.3) 50%, transparent 70%)',
  // Ferrari
  ferrari: 'radial-gradient(circle, rgba(220, 0, 0, 0.7) 0%, rgba(139, 0, 0, 0.4) 50%, transparent 70%)',
  ferrariRed: 'radial-gradient(circle, rgba(220, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.5) 55%, transparent 70%)',
  ferrariYellow: 'radial-gradient(circle, rgba(255, 215, 0, 0.5) 0%, rgba(220, 0, 0, 0.3) 50%, transparent 70%)',
  // Legacy compatibility
  comet: 'radial-gradient(circle, rgba(255, 24, 1, 0.7) 0%, rgba(30, 65, 255, 0.4) 55%, transparent 70%)',
  starlight: 'radial-gradient(circle, rgba(192, 192, 192, 0.75) 0%, rgba(0, 210, 190, 0.35) 55%, transparent 70%)',
  nebula: 'radial-gradient(circle, rgba(0, 210, 190, 0.7) 0%, rgba(0, 0, 0, 0.35) 50%, transparent 72%)',
  emerald: 'radial-gradient(circle, rgba(0, 210, 190, 0.65) 0%, rgba(192, 192, 192, 0.3) 55%, transparent 70%)',
  ocean: 'radial-gradient(circle, rgba(6, 0, 239, 0.6) 0%, rgba(30, 65, 255, 0.3) 50%, transparent 72%)',
};

export default function NebulaGlow({
  color = 'nebula',
  size = 420,
  blur = 60,
  style = {},
  className = '',
  opacity = 1,
}) {
  const gradient = palette[color] ?? palette.nebula;
  return (
    <div
      className={`pointer-events-none absolute mix-blend-screen ${className}`}
      style={{
        width: size,
        height: size,
        filter: `blur(${blur}px)`,
        opacity,
        background: gradient,
        borderRadius: '50%',
        animation: 'float-gentle 16s ease-in-out infinite',
        ...style,
      }}
    />
  );
}

