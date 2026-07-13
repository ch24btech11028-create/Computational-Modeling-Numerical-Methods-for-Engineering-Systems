import { useMemo, useState, useEffect, useRef } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

// Improved number formatting for very small/large numbers
function formatNumber(value) {
  if (value === null || value === undefined || isNaN(value)) return "—";
  if (!isFinite(value)) return value.toString();
  
  const absValue = Math.abs(value);
  
  // For extremely small numbers (smaller than 1e-10), always use scientific notation
  // This ensures we can display errors of 10^-15, -16, -17, -18, etc.
  if (absValue > 0 && absValue < 1e-10) {
    // Use more precision for very small numbers
    const exp = Math.floor(Math.log10(absValue));
    const mantissa = value / Math.pow(10, exp);
    // Format with enough precision to show meaningful digits
    return mantissa.toFixed(6) + 'e' + exp;
  }
  
  // For very small numbers (1e-10 to 1e-6), use scientific notation
  if (absValue > 0 && absValue < 1e-6) {
    return value.toExponential(4);
  }
  
  // For very large numbers, use scientific notation
  if (absValue >= 1e10) {
    return value.toExponential(3);
  }
  
  // For numbers in a reasonable range, use fixed decimal with appropriate precision
  if (absValue >= 1) {
    return value.toFixed(6).replace(/\.?0+$/, '');
  }
  
  // For numbers between 1e-6 and 1, use more decimal places
  if (absValue >= 1e-3) {
    return value.toFixed(8).replace(/\.?0+$/, '');
  }
  
  // For very small but not tiny numbers, use scientific notation
  return value.toExponential(4);
}

// Helper function to generate nice tick values
function generateTicks(min, max, count = 6) {
  const range = max - min;
  if (range === 0) return [min];
  const rawStep = range / (count - 1);
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const normalizedStep = rawStep / magnitude;
  
  let step;
  if (normalizedStep <= 1) step = magnitude;
  else if (normalizedStep <= 2) step = 2 * magnitude;
  else if (normalizedStep <= 5) step = 5 * magnitude;
  else step = 10 * magnitude;
  
  const firstTick = Math.ceil(min / step) * step;
  const ticks = [];
  for (let tick = firstTick; tick <= max + step * 0.01; tick += step) {
    ticks.push(tick);
  }
  
  // Ensure we have at least min and max
  if (ticks.length === 0 || ticks[0] > min) ticks.unshift(min);
  if (ticks[ticks.length - 1] < max) ticks.push(max);
  
  return ticks;
}

// Helper function to format tick labels
function formatTickLabel(value, precision = 2) {
  const absValue = Math.abs(value);
  
  // For extremely small numbers, use scientific notation with more precision
  if (absValue > 0 && absValue < 1e-10) {
    const exp = Math.floor(Math.log10(absValue));
    const mantissa = value / Math.pow(10, exp);
    return mantissa.toFixed(2) + 'e' + exp;
  }
  
  // For very small numbers, use scientific notation
  if (absValue > 0 && absValue < 1e-6) {
    return value.toExponential(2);
  }
  
  // For very large numbers, use scientific notation
  if (absValue >= 1000) {
    return value.toExponential(2);
  }
  
  // For reasonable ranges, use fixed decimal
  if (absValue < 1e-15) return "0";
  return value.toFixed(precision).replace(/\.?0+$/, '');
}

// Helper function to generate logarithmic ticks
function generateLogTicks(min, max) {
  if (min <= 0 || max <= 0 || min >= max) return [];
  
  const minExp = Math.floor(Math.log10(min));
  const maxExp = Math.ceil(Math.log10(max));
  const ticks = [];
  
  // Generate ticks at powers of 10
  for (let exp = minExp; exp <= maxExp; exp++) {
    const value = Math.pow(10, exp);
    if (value >= min && value <= max) {
      ticks.push(value);
    }
  }
  
  // Add intermediate ticks (2, 3, 5 times powers of 10)
  const expandedTicks = [];
  for (let exp = minExp; exp <= maxExp; exp++) {
    const base = Math.pow(10, exp);
    [2, 3, 5, 10].forEach(mult => {
      const value = base * mult;
      if (value >= min && value <= max && value !== base * 10) {
        expandedTicks.push(value);
      }
    });
  }
  
  const allTicks = [...ticks, ...expandedTicks].sort((a, b) => a - b);
  // Remove duplicates and filter to range
  return [...new Set(allTicks)].filter(t => t >= min && t <= max);
}

// Helper function to format log scale tick labels
function formatLogTickLabel(value) {
  if (value <= 0) return "0";
  const exp = Math.log10(value);
  // If it's an exact power of 10, show as 10^n
  if (Math.abs(exp - Math.round(exp)) < 1e-10) {
    const n = Math.round(exp);
    if (n === 0) return "1";
    if (n === 1) return "10";
    return `10^${n}`;
  }
  // Otherwise use scientific notation
  return value.toExponential(1);
}

function SolutionPlot({ eta, numerical, analytical }) {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const calculatedWidth = Math.min(containerWidth - 48, 800); // Subtract padding
        const calculatedHeight = Math.max(400, calculatedWidth * 0.625); // Maintain aspect ratio
        setDimensions({ width: calculatedWidth, height: calculatedHeight });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  if (!eta || eta.length === 0) return null;

  const width = dimensions.width;
  const height = dimensions.height;
  const padding = { top: 50, right: 50, bottom: 70, left: 90 };

  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  // Determine data ranges with padding
  const minEta = Math.min(...eta);
  const maxEta = Math.max(...eta);
  const minF = Math.min(...numerical, ...analytical);
  const maxF = Math.max(...numerical, ...analytical);
  
  const etaRange = maxEta - minEta || 1;
  const fRange = maxF - minF || 1;
  const fPadding = fRange * 0.05 || 0.1;
  const adjustedMinF = minF - fPadding;
  const adjustedMaxF = maxF + fPadding;
  const adjustedFRange = adjustedMaxF - adjustedMinF || 1;

  // Scale functions
  const scaleX = (x) => padding.left + ((x - minEta) / etaRange) * plotWidth;
  const scaleY = (y) => padding.top + plotHeight - ((y - adjustedMinF) / adjustedFRange) * plotHeight;

  // Generate ticks
  const etaTicks = generateTicks(minEta, maxEta, 6);
  const fTicks = generateTicks(adjustedMinF, adjustedMaxF, 6);

  // Create points for both series
  const pointsNum = eta.map((e, i) => ({ x: scaleX(e), y: scaleY(numerical[i]) }));
  const pointsAna = eta.map((e, i) => ({ x: scaleX(e), y: scaleY(analytical[i]) }));

  return (
    <div ref={containerRef} className="w-full rounded-2xl border border-white/10 bg-black/40 p-6 overflow-x-auto">
      <svg width={width} height={height} className="w-full h-auto max-w-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet" style={{ minWidth: '100%' }}>
        {/* Grid lines */}
        <defs>
          <pattern id="grid-solution" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#grid-solution)" />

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
        {etaTicks.map((tick, i) => {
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
        {fTicks.map((tick, i) => {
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
          y={height - 10}
          textAnchor="middle"
          fill="rgba(255,255,255,0.9)"
          fontSize="14"
          fontWeight="600"
          className="font-mono"
        >
          η (eta)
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
          f(η)
        </text>

        {/* Plot lines for Numerical */}
        <polyline
          points={pointsNum.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke="#4ADEDE"
          strokeWidth="3"
          opacity="0.9"
        />

        {/* Plot lines for Analytical */}
        <polyline
          points={pointsAna.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke="#C77DFF"
          strokeWidth="3"
          opacity="0.9"
          strokeDasharray="8,4"
        />

        {/* Legend */}
        <g transform={`translate(${width - padding.right - 140}, ${padding.top + 25})`}>
          <rect x="-15" y="-10" width="130" height="50" fill="rgba(0,0,0,0.6)" rx="6" stroke="rgba(255,255,255,0.2)" />
          <line x1="0" y1="5" x2="30" y2="5" stroke="#4ADEDE" strokeWidth="3" />
          <text x="35" y="9" fill="rgba(255,255,255,0.9)" fontSize="12" fontWeight="600" className="font-mono">
            Numerical
          </text>
          <line x1="0" y1="25" x2="30" y2="25" stroke="#C77DFF" strokeWidth="3" strokeDasharray="8,4" />
          <text x="35" y="29" fill="rgba(255,255,255,0.9)" fontSize="12" fontWeight="600" className="font-mono">
            Analytical
          </text>
        </g>
      </svg>
    </div>
  );
}

function ErrorPlot({ eta, absoluteError, relativeError }) {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 500 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const calculatedWidth = Math.min(containerWidth - 48, 800); // Subtract padding
        const calculatedHeight = Math.max(400, calculatedWidth * 0.625); // Maintain aspect ratio
        setDimensions({ width: calculatedWidth, height: calculatedHeight });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  if (!eta || eta.length === 0) return null;

  const width = dimensions.width;
  const height = dimensions.height;
  const padding = { top: 50, right: 50, bottom: 70, left: 100 }; // More left padding for log scale labels

  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  // Determine data ranges
  const minEta = Math.min(...eta);
  const maxEta = Math.max(...eta);
  
  // Filter out non-finite errors for analysis
  // Use a very small threshold to capture errors like 10^-15, -16, -17, -18
  // JavaScript's Number.EPSILON is about 2.22e-16, so using a threshold helps
  const errorEpsilon = 1e-21; // Very small threshold to capture all meaningful errors
  const validAbsErrors = absoluteError.filter(e => isFinite(e) && !isNaN(e) && e >= 0);
  const validRelErrors = relativeError.filter(e => isFinite(e) && !isNaN(e) && e >= 0);
  
  // Get positive errors (above threshold)
  const positiveAbsErrors = validAbsErrors.filter(e => e > errorEpsilon);
  const positiveRelErrors = validRelErrors.filter(e => e > errorEpsilon);
  const allPositiveErrors = [...positiveAbsErrors, ...positiveRelErrors];
  
  // Determine error range
  let minError, maxError;
  if (allPositiveErrors.length > 0) {
    minError = Math.min(...allPositiveErrors);
    maxError = Math.max(...validAbsErrors, ...validRelErrors);
  } else if (validAbsErrors.length > 0 || validRelErrors.length > 0) {
    // All errors are zero or very small
    const allValid = [...validAbsErrors, ...validRelErrors];
    if (allValid.length === 0) {
      return (
        <div className="w-full rounded-2xl border border-white/10 bg-black/40 p-6">
          <p className="text-center text-white/50 text-sm py-8">No valid error data to display</p>
        </div>
      );
    }
    const maxValid = Math.max(...allValid);
    if (maxValid === 0 || maxValid < errorEpsilon) {
      return (
        <div className="w-full rounded-2xl border border-white/10 bg-black/40 p-6">
          <p className="text-center text-white/50 text-sm py-8">All errors are effectively zero (excellent numerical precision)</p>
          <p className="text-center text-white/40 text-xs mt-2">Max error: {formatNumber(maxValid)}</p>
        </div>
      );
    }
    minError = Math.min(...allValid.filter(e => e > 0));
    maxError = maxValid;
  } else {
    return (
      <div className="w-full rounded-2xl border border-white/10 bg-black/40 p-6">
        <p className="text-center text-white/50 text-sm py-8">No valid error data to display</p>
      </div>
    );
  }
  
  // Determine if we should use log scale (if errors span multiple orders of magnitude)
  // Use log scale for very small errors (< 1e-10) or when range is large
  const errorRange = maxError / Math.max(minError, 1e-20);
  const useLogScale = errorRange > 10 || minError < 1e-10 || maxError < 1e-10;

  let scaleY, errorTicks, formatErrorTick;
  
  if (useLogScale) {
    // Logarithmic scale - use actual error values for accurate visualization
    // Only protect against truly zero or negative values
    const actualMinError = Math.max(minError, Number.MIN_VALUE);
    const actualMaxError = Math.max(maxError, actualMinError * 1.01); // Ensure max > min
    const minLogError = Math.log10(actualMinError);
    const maxLogError = Math.log10(actualMaxError);
    const logPadding = Math.max((maxLogError - minLogError) * 0.1, 0.1);
    const adjustedMinLog = minLogError - logPadding;
    const adjustedMaxLog = maxLogError + logPadding;
    const logRange = Math.max(adjustedMaxLog - adjustedMinLog, 0.1);
    
    scaleY = (y) => {
      // Only filter out truly invalid values
      if (y <= 0 || !isFinite(y) || isNaN(y)) return padding.top + plotHeight;
      // Use actual value for log calculation (can handle values down to ~1e-323)
      const logY = Math.log10(y);
      if (!isFinite(logY) || isNaN(logY)) return padding.top + plotHeight;
      const normalized = (logY - adjustedMinLog) / logRange;
      if (!isFinite(normalized) || isNaN(normalized)) return padding.top + plotHeight;
      const yPos = padding.top + plotHeight - normalized * plotHeight;
      // Clamp to plot bounds
      return Math.max(padding.top, Math.min(height - padding.bottom, yPos));
    };
    
    // Generate ticks using actual min/max values
    errorTicks = generateLogTicks(actualMinError, actualMaxError);
    formatErrorTick = formatLogTickLabel;
  } else {
    // Linear scale
    const errorPadding = maxError * 0.1 || 0.01;
    const adjustedMaxError = maxError + errorPadding;
    const errorRange = adjustedMaxError || 1;
    
    scaleY = (y) => {
      if (y <= 0) return padding.top + plotHeight;
      return padding.top + plotHeight - ((y - 0) / errorRange) * plotHeight;
    };
    
    errorTicks = generateTicks(0, adjustedMaxError, 6);
    formatErrorTick = (value) => formatTickLabel(value, 3);
  }

  // Scale function for X axis
  const etaRange = maxEta - minEta || 1;
  const scaleX = (x) => padding.left + ((x - minEta) / etaRange) * plotWidth;

  // Generate ticks for eta
  const etaTicks = generateTicks(minEta, maxEta, 6);

  // Create points for both error types
  // For log scale, only plot positive errors above threshold
  // For linear scale, plot all finite errors (including zero)
  const errorThreshold = useLogScale ? errorEpsilon : 0;
  const pointsAbs = eta.map((e, i) => {
    const err = absoluteError[i];
    if (!isFinite(err) || isNaN(err) || err < errorThreshold) return null;
    try {
      const y = scaleY(err);
      if (!isFinite(y) || isNaN(y)) return null;
      return { x: scaleX(e), y: y };
    } catch {
      return null;
    }
  }).filter(p => p !== null);
  
  const pointsRel = eta.map((e, i) => {
    const err = relativeError[i];
    if (!isFinite(err) || isNaN(err) || err < errorThreshold) return null;
    try {
      const y = scaleY(err);
      if (!isFinite(y) || isNaN(y)) return null;
      return { x: scaleX(e), y: y };
    } catch {
      return null;
    }
  }).filter(p => p !== null);
  
  // If no points to plot, show message
  if (pointsAbs.length === 0 && pointsRel.length === 0) {
    return (
      <div ref={containerRef} className="w-full rounded-2xl border border-white/10 bg-black/40 p-6">
        <div className="mb-2 text-xs text-white/60 italic">
          Error scale: {useLogScale ? "Logarithmic" : "Linear"}
        </div>
        <p className="text-center text-white/50 text-sm py-8">No plottable errors found</p>
        <p className="text-center text-white/40 text-xs mt-2">
          Error range: {formatNumber(minError)} to {formatNumber(maxError)}
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full rounded-2xl border border-white/10 bg-black/40 p-6">
      <div className="mb-2 text-xs text-white/60 italic">
        {useLogScale && "Error scale: Logarithmic (errors span multiple orders of magnitude)"}
        {!useLogScale && "Error scale: Linear"}
      </div>
      <svg width={width} height={height} className="w-full h-auto max-w-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
        {/* Grid lines */}
        <defs>
          <pattern id="grid-error" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#grid-error)" />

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
        {etaTicks.map((tick, i) => {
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
        {errorTicks.map((tick, i) => {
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
                x={padding.left - 15}
                y={y + 4}
                textAnchor="end"
                fill="rgba(255,255,255,0.7)"
                fontSize={useLogScale ? "10" : "11"}
                className="font-mono"
              >
                {formatErrorTick(tick)}
              </text>
            </g>
          );
        })}

        {/* Axis labels */}
        <text
          x={width / 2}
          y={height - 10}
          textAnchor="middle"
          fill="rgba(255,255,255,0.9)"
          fontSize="14"
          fontWeight="600"
          className="font-mono"
        >
          η (eta)
        </text>
        <text
          x={30}
          y={height / 2}
          textAnchor="middle"
          fill="rgba(255,255,255,0.9)"
          fontSize="14"
          fontWeight="600"
          className="font-mono"
          transform={`rotate(-90, 30, ${height / 2})`}
        >
          Error{useLogScale ? " (log scale)" : ""}
        </text>

        {/* Plot lines for Absolute Error */}
        <polyline
          points={pointsAbs.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke="#EF4444"
          strokeWidth="3"
          opacity="0.9"
        />

        {/* Plot lines for Relative Error */}
        <polyline
          points={pointsRel.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke="#F59E0B"
          strokeWidth="3"
          opacity="0.9"
          strokeDasharray="8,4"
        />

        {/* Legend */}
        <g transform={`translate(${width - padding.right - 140}, ${padding.top + 25})`}>
          <rect x="-15" y="-10" width="130" height="50" fill="rgba(0,0,0,0.6)" rx="6" stroke="rgba(255,255,255,0.2)" />
          <line x1="0" y1="5" x2="30" y2="5" stroke="#EF4444" strokeWidth="3" />
          <text x="35" y="9" fill="rgba(255,255,255,0.9)" fontSize="12" fontWeight="600" className="font-mono">
            Absolute
          </text>
          <line x1="0" y1="25" x2="30" y2="25" stroke="#F59E0B" strokeWidth="3" strokeDasharray="8,4" />
          <text x="35" y="29" fill="rgba(255,255,255,0.9)" fontSize="12" fontWeight="600" className="font-mono">
            Relative
          </text>
        </g>
      </svg>
    </div>
  );
}

export default function OdeSolutionTool({ accent = "#C77DFF" }) {
  const [etaMin, setEtaMin] = useState("0.0");
  const [etaMax, setEtaMax] = useState("3.0");
  const [nQuadrature, setNQuadrature] = useState("32");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const disabled = useMemo(() => {
    const min = Number(etaMin);
    const max = Number(etaMax);
    const quad = Number(nQuadrature);
    return (
      Number.isNaN(min) ||
      Number.isNaN(max) ||
      Number.isNaN(quad) ||
      min < 0 ||
      max <= min ||
      quad < 1 ||
      quad > 100
    );
  }, [etaMin, etaMax, nQuadrature]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setResult(null);

    const payload = {
      etaMin: Number(etaMin),
      etaMax: Number(etaMax),
      nQuadrature: Number(nQuadrature),
    };

    if (!Number.isFinite(payload.etaMin) || payload.etaMin < 0) {
      setError("eta_min must be a non-negative number.");
      return;
    }
    if (!Number.isFinite(payload.etaMax) || payload.etaMax <= payload.etaMin) {
      setError("eta_max must be greater than eta_min.");
      return;
    }
    if (!Number.isFinite(payload.nQuadrature) || payload.nQuadrature < 1 || payload.nQuadrature > 100) {
      setError("n_quadrature must be between 1 and 100.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/assignment3/q2`, {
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
        className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-2"
      >
        <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.4em] text-white/40">
          η Min (≥ 0)
          <input
            type="number"
            step="0.1"
            min="0"
            value={etaMin}
            onChange={(event) => setEtaMin(event.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white shadow-inner focus:border-white/40 focus:outline-none"
            placeholder="0.0"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.4em] text-white/40">
          η Max (&gt; η Min)
          <input
            type="number"
            step="0.1"
            min="0"
            value={etaMax}
            onChange={(event) => setEtaMax(event.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white shadow-inner focus:border-white/40 focus:outline-none"
            placeholder="3.0"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.4em] text-white/40">
          Quadrature Points (1-100)
          <input
            type="number"
            min="1"
            max="100"
            step="1"
            value={nQuadrature}
            onChange={(event) => setNQuadrature(event.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white shadow-inner focus:border-white/40 focus:outline-none"
            placeholder="32"
          />
        </label>

        <button
          type="submit"
          disabled={disabled || isLoading}
          className="button-cosmic md:col-span-2 justify-center font-semibold text-sm uppercase tracking-[0.4em]"
          style={{
            filter: `drop-shadow(0 0 18px ${accent})`,
            opacity: disabled ? 0.6 : 1,
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        >
          {isLoading ? "Computing…" : "Solve ODE & Generate Plots"}
        </button>
      </form>

      {error && (
        <div className="rounded-3xl border border-red-400/30 bg-red-500/10 p-5 text-sm text-red-200">
          {error}
        </div>
      )}

      {result && (
        <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl text-white">ODE Solution Comparison</h3>
            <div className="flex gap-4 text-xs uppercase tracking-[0.4em] text-white/40">
              <span>η: [{formatNumber(result.etaMin)}, {formatNumber(result.etaMax)}]</span>
              <span>n={formatNumber(result.nQuadrature)}</span>
            </div>
          </div>

          <p className="text-sm text-white/70">{result.message}</p>

          {/* Solution Plot */}
          <div className="space-y-3">
            <h4 className="font-display text-lg text-white">Numerical vs Analytical Solution</h4>
            <SolutionPlot
              eta={result.solutions.eta}
              numerical={result.solutions.numerical}
              analytical={result.solutions.analytical}
            />
          </div>

          {/* Error Plot */}
          <div className="space-y-3">
            <h4 className="font-display text-lg text-white">Error Analysis</h4>
            <ErrorPlot
              eta={result.solutions.eta}
              absoluteError={result.errors.absolute}
              relativeError={result.errors.relative}
            />
          </div>

          {/* Error Statistics */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
              <p className="font-semibold mb-3 text-base">Absolute Error Statistics</p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-red-200/80">Maximum:</span>
                  <span className="font-mono text-red-100 font-bold">{formatNumber(result.errors.maxAbsolute)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-red-200/80">Mean:</span>
                  <span className="font-mono text-red-100">{formatNumber(result.errors.meanAbsolute)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-red-200/80">Minimum:</span>
                  <span className="font-mono text-red-100">{formatNumber(Math.min(...result.errors.absolute))}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-200">
              <p className="font-semibold mb-3 text-base">Relative Error Statistics</p>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-amber-200/80">Maximum:</span>
                  <span className="font-mono text-amber-100 font-bold">{formatNumber(result.errors.maxRelative)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-amber-200/80">Mean:</span>
                  <span className="font-mono text-amber-100">{formatNumber(result.errors.meanRelative)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-amber-200/80">Minimum:</span>
                  <span className="font-mono text-amber-100">{formatNumber(Math.min(...result.errors.relative))}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="space-y-3">
            <h4 className="font-display text-lg text-white">Numerical vs Analytical Comparison</h4>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40">
              <table className="min-w-full divide-y divide-white/10 text-sm text-white/80">
                <thead className="text-xs uppercase tracking-[0.35em] text-white/40">
                  <tr>
                    <th className="px-4 py-3 text-left">η</th>
                    <th className="px-4 py-3 text-right">Numerical f(η)</th>
                    <th className="px-4 py-3 text-right">Analytical f(η)</th>
                    <th className="px-4 py-3 text-right">Absolute Error</th>
                    <th className="px-4 py-3 text-right">Relative Error</th>
                  </tr>
                </thead>
                <tbody>
                  {result.solutions.eta.map((eta, index) => (
                    <tr key={index} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3 font-mono text-white">{formatNumber(eta)}</td>
                      <td className="px-4 py-3 text-right font-mono text-cyan-300">
                        {formatNumber(result.solutions.numerical[index])}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-purple-300">
                        {formatNumber(result.solutions.analytical[index])}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-red-300">
                        {formatNumber(result.errors.absolute[index])}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-amber-300">
                        {formatNumber(result.errors.relative[index])}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

