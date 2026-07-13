export default function StarField({ className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="star-layer" />
      <div className="star-layer" />
      <div className="star-layer" />
    </div>
  );
}

