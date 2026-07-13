import { useMemo, useState, useRef, useEffect } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

function formatNumber(value) {
  if (value === null || value === undefined) return "—";
  return value.toString();
}

// Helper function to generate tick values
function generateTicks(min, max, numTicks = 5) {
  if (min === max) return [min];
  
  const range = max - min;
  const rawStep = range / (numTicks - 1);
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const normalizedStep = rawStep / magnitude;
  
  // Round to nice numbers: 1, 2, 5, or 10
  let step;
  if (normalizedStep <= 1) step = 1;
  else if (normalizedStep <= 2) step = 2;
  else if (normalizedStep <= 5) step = 5;
  else step = 10;
  
  step = step * magnitude;
  
  // Generate ticks
  const ticks = [];
  const start = Math.ceil(min / step) * step;
  const end = Math.floor(max / step) * step;
  
  for (let tick = start; tick <= end + step * 0.01; tick += step) {
    if (tick >= min && tick <= max) {
      ticks.push(tick);
    }
  }
  
  // Always include min and max if they're not already included
  if (ticks.length === 0 || Math.abs(ticks[0] - min) > step * 0.01) {
    ticks.unshift(min);
  }
  if (ticks.length === 0 || Math.abs(ticks[ticks.length - 1] - max) > step * 0.01) {
    ticks.push(max);
  }
  
  return ticks.sort((a, b) => a - b);
}

// Helper function to format tick labels
function formatTickLabel(value) {
  if (Math.abs(value) < 1e-10) return "0";
  if (Math.abs(value) < 0.01 || Math.abs(value) > 1000) {
    return value.toExponential(2);
  }
  // Format with appropriate decimal places
  if (Math.abs(value) < 1) {
    return value.toFixed(3);
  }
  return value.toFixed(2);
}

function PlotChart({ roots, weightsGW, weightsLag, shifted }) {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const calculatedWidth = Math.max(600, Math.min(containerWidth - 32, 1000));
        const calculatedHeight = Math.round(calculatedWidth * 0.625); // 5:8 aspect ratio
        setDimensions({ width: calculatedWidth, height: calculatedHeight });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  if (!roots || roots.length === 0) return null;

  const { width, height } = dimensions;
  const padding = { top: 50, right: 120, bottom: 80, left: 90 };

  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  // Validate data
  if (!weightsGW || weightsGW.length === 0 || !weightsLag || weightsLag.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-center text-white/60">
        No weight data available for plotting.
      </div>
    );
  }

  // Ensure arrays have the same length
  const minLength = Math.min(roots.length, weightsGW.length, weightsLag.length);
  const validRoots = roots.slice(0, minLength);
  const validWeightsGW = weightsGW.slice(0, minLength);
  const validWeightsLag = weightsLag.slice(0, minLength);

  // Determine data ranges
  const minRoot = Math.min(...validRoots);
  const maxRoot = Math.max(...validRoots);
  const allWeights = [...validWeightsGW, ...validWeightsLag].filter(w => isFinite(w) && w !== null && w !== undefined);
  
  if (allWeights.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-center text-white/60">
        No valid weight data for plotting.
      </div>
    );
  }
  
  const minWeight = Math.min(...allWeights);
  const maxWeight = Math.max(...allWeights);

  const rootRange = maxRoot - minRoot || 1;
  const weightRange = maxWeight - minWeight || 1;

  // Scale functions
  const scaleX = (x) => padding.left + ((x - minRoot) / rootRange) * plotWidth;
  const scaleY = (y) => padding.top + plotHeight - ((y - minWeight) / weightRange) * plotHeight;

  // Generate ticks
  const rootTicks = generateTicks(minRoot, maxRoot, 6);
  const weightTicks = generateTicks(minWeight, maxWeight, 6);

  // Create points for both series
  const pointsGW = validRoots.map((r, i) => ({ 
    x: scaleX(r), 
    y: scaleY(validWeightsGW[i]),
    root: r,
    weight: validWeightsGW[i]
  })).filter(p => isFinite(p.x) && isFinite(p.y));
  
  const pointsLag = validRoots.map((r, i) => ({ 
    x: scaleX(r), 
    y: scaleY(validWeightsLag[i]),
    root: r,
    weight: validWeightsLag[i]
  })).filter(p => isFinite(p.x) && isFinite(p.y));

  return (
    <div ref={containerRef} className="w-full rounded-2xl border border-white/10 bg-black/40 p-6 overflow-x-auto">
      <svg width={width} height={height} className="w-full h-auto max-w-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet" style={{ minWidth: '100%' }}>
        {/* Grid lines */}
        <defs>
          <pattern id="grid-plot" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#grid-plot)" />

        {/* Axes */}
        <line
          x1={padding.left}
          y1={padding.top}
          x2={padding.left}
          y2={height - padding.bottom}
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="2"
        />
        <line
          x1={padding.left}
          y1={height - padding.bottom}
          x2={width - padding.right}
          y2={height - padding.bottom}
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="2"
        />

        {/* X-axis ticks and labels */}
        {rootTicks.map((tick, i) => {
          const x = scaleX(tick);
          return (
            <g key={`xtick-${i}`}>
              <line
                x1={x}
                y1={height - padding.bottom}
                x2={x}
                y2={height - padding.bottom + 5}
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="1"
              />
              <text
                x={x}
                y={height - padding.bottom + 20}
                textAnchor="middle"
                fill="rgba(255,255,255,0.7)"
                fontSize="11"
                className="font-mono"
              >
                {formatTickLabel(tick)}
              </text>
            </g>
          );
        })}

        {/* Y-axis ticks and labels */}
        {weightTicks.map((tick, i) => {
          const y = scaleY(tick);
          return (
            <g key={`ytick-${i}`}>
              <line
                x1={padding.left - 5}
                y1={y}
                x2={padding.left}
                y2={y}
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="1"
              />
              <text
                x={padding.left - 12}
                y={y + 4}
                textAnchor="end"
                fill="rgba(255,255,255,0.7)"
                fontSize="11"
                className="font-mono"
              >
                {formatTickLabel(tick)}
              </text>
            </g>
          );
        })}

        {/* Axis labels */}
        <text
          x={width / 2}
          y={height - 20}
          textAnchor="middle"
          fill="rgba(255,255,255,0.9)"
          fontSize="14"
          fontWeight="600"
          className="font-mono"
        >
          Roots ({shifted ? "[0,1]" : "[-1,1]"})
        </text>
        <text
          x={25}
          y={height / 2}
          textAnchor="middle"
          fill="rgba(255,255,255,0.9)"
          fontSize="14"
          fontWeight="600"
          className="font-mono"
          transform={`rotate(-90, 25, ${height / 2})`}
        >
          Weights
        </text>

        {/* Plot lines - draw Lagrange first (background), then Golub-Welsch (foreground) */}
        {/* Lagrange line (purple) */}
        <polyline
          points={pointsLag.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke="#C77DFF"
          strokeWidth="3"
          opacity="0.7"
        />
        
        {/* Golub-Welsch line (teal) - drawn on top */}
        <polyline
          points={pointsGW.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke="#4ADEDE"
          strokeWidth="2.5"
          opacity="0.95"
          strokeDasharray={pointsGW.length > 0 ? "0" : "5,5"}
        />
        
        {/* Lagrange markers */}
        {pointsLag.map((point, i) => (
          <circle
            key={`lag-${i}`}
            cx={point.x}
            cy={point.y}
            r="4.5"
            fill="#C77DFF"
            stroke="white"
            strokeWidth="1.5"
            opacity="0.85"
          />
        ))}
        
        {/* Golub-Welsch markers - drawn on top */}
        {pointsGW.map((point, i) => (
          <circle
            key={`gw-${i}`}
            cx={point.x}
            cy={point.y}
            r="5"
            fill="#4ADEDE"
            stroke="white"
            strokeWidth="2"
            opacity="1"
          />
        ))}

        {/* Legend */}
        <g transform={`translate(${width - padding.right - 110}, ${padding.top + 20})`}>
          <rect
            x="-10"
            y="-10"
            width="105"
            height="45"
            fill="rgba(0,0,0,0.5)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
            rx="4"
          />
          <line x1="0" y1="0" x2="25" y2="0" stroke="#4ADEDE" strokeWidth="3" opacity="0.9" />
          <text x="30" y="4" fill="rgba(255,255,255,0.9)" fontSize="12" className="font-mono" fontWeight="500">
            Golub-Welsch
          </text>
          <line x1="0" y1="20" x2="25" y2="20" stroke="#C77DFF" strokeWidth="3" opacity="0.9" />
          <text x="30" y="24" fill="rgba(255,255,255,0.9)" fontSize="12" className="font-mono" fontWeight="500">
            Lagrange
          </text>
        </g>
      </svg>
    </div>
  );
}

export default function GaussLegendrePlotTool({ accent = "#C77DFF" }) {
  const [order, setOrder] = useState("10");
  const [shifted, setShifted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const disabled = useMemo(() => {
    const orderNumber = Number(order);
    return Number.isNaN(orderNumber) || orderNumber <= 0;
  }, [order]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setResult(null);

    const payload = {
      order: Number(order),
      shifted: shifted,
    };

    if (!Number.isFinite(payload.order) || payload.order <= 0) {
      setError("Order must be a positive integer.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/assignment3/q1/part-b`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail ?? "Backend rejected this request.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message ?? "Unable to reach backend.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6"
      >
        <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.4em] text-white/40">
          Order n (n ≥ 1)
          <input
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            value={order}
            onChange={(event) => setOrder(event.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white shadow-inner focus:border-white/40 focus:outline-none"
            placeholder="e.g. 10"
          />
        </label>

        <label className="flex items-center gap-3 text-sm uppercase tracking-[0.4em] text-white/40">
          <input
            type="checkbox"
            checked={shifted}
            onChange={(event) => setShifted(event.target.checked)}
            className="h-5 w-5 rounded border-white/20 bg-black/40 text-purple-500 focus:ring-2 focus:ring-purple-500"
          />
          <span>Shifted (compute on [0,1] instead of [-1,1])</span>
        </label>

        <button
          type="submit"
          disabled={disabled || isLoading}
          className="button-cosmic justify-center font-semibold text-sm uppercase tracking-[0.4em]"
          style={{
            filter: `drop-shadow(0 0 18px ${accent})`,
            opacity: disabled ? 0.6 : 1,
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        >
          {isLoading ? "Computing…" : "Generate Plot"}
        </button>
      </form>

      {error && (
        <div className="rounded-3xl border border-red-400/30 bg-red-500/10 p-5 text-sm text-red-200">
          {error}
        </div>
      )}

      {result && (
        <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl text-white">Weights vs Roots Plot</h3>
            <div className="flex gap-4 text-xs uppercase tracking-[0.4em] text-white/40">
              <span>Order: {formatNumber(result.order)}</span>
              <span>Interval: {result.interval}</span>
            </div>
          </div>

          <p className="text-sm text-white/70">{result.message}</p>

          <PlotChart
            roots={result.plotData.roots}
            weightsGW={result.plotData.weightsGolubWelsch}
            weightsLag={result.plotData.weightsLagrange}
            shifted={result.shifted}
          />
        </div>
      )}
    </div>
  );
}

