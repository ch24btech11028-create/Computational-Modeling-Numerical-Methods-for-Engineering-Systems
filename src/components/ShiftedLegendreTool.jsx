import { useMemo, useState, useEffect, useRef } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

function formatNumber(value) {
  if (value === null || value === undefined) return "—";
  return value.toString();
}

function formatCoefficient(coeff) {
  if (typeof coeff !== 'string' && typeof coeff !== 'number') return String(coeff);
  
  // Convert to number if it's a string
  const num = typeof coeff === 'string' ? parseFloat(coeff) : coeff;
  
  // For very large numbers, use scientific notation
  if (Math.abs(num) >= 1e15 || (Math.abs(num) < 1e-10 && num !== 0)) {
    return num.toExponential(6);
  }
  
  // For large numbers, add commas for readability
  if (Math.abs(num) >= 1000) {
    return num.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }
  
  return String(coeff);
}

export default function ShiftedLegendreTool({ accent = "#4ADEDE", initialOrder = null }) {
  const [order, setOrder] = useState(initialOrder ? String(initialOrder) : "5");
  const [xValue, setXValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const hasAutoSubmitted = useRef(false);

  const disabled = useMemo(() => {
    const orderNumber = Number(order);
    return Number.isNaN(orderNumber) || orderNumber < 0;
  }, [order]);

  const handleSubmit = async (event) => {
    if (event && event.preventDefault) event.preventDefault();
    setError(null);
    setResult(null);

    const payload = {
      order: Number(order),
      x: xValue === "" ? null : Number(xValue),
    };

    if (!Number.isFinite(payload.order) || payload.order < 0) {
      setError("Order must be a non-negative integer.");
      return;
    }

    if (payload.x !== null && !Number.isFinite(payload.x)) {
      setError("x must be a valid number.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/assignment2/q2/part-a`, {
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

  // Auto-submit when initialOrder is provided (only once, for coefficients only)
  useEffect(() => {
    if (initialOrder && !hasAutoSubmitted.current) {
      const orderNum = Number(initialOrder);
      if (Number.isFinite(orderNum) && orderNum >= 0 && xValue === "") {
        setOrder(String(initialOrder));
        hasAutoSubmitted.current = true;
        const timer = setTimeout(() => {
          const syntheticEvent = { preventDefault: () => {} };
          handleSubmit(syntheticEvent);
        }, 500);
        return () => clearTimeout(timer);
      }
    }
  }, [initialOrder, xValue]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-3"
      >
        <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.4em] text-white/40">
          Order N
          <input
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            value={order}
            onChange={(event) => setOrder(event.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white shadow-inner focus:border-white/40 focus:outline-none"
            placeholder="e.g. 5"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.4em] text-white/40">
          x (optional)
          <input
            type="number"
            step="any"
            inputMode="decimal"
            value={xValue}
            onChange={(event) => setXValue(event.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white shadow-inner focus:border-white/40 focus:outline-none"
            placeholder="e.g. 0.5"
          />
        </label>

        <button
          type="submit"
          disabled={disabled || isLoading}
          className="button-cosmic md:col-span-1 justify-center font-semibold text-sm uppercase tracking-[0.4em]"
          style={{
            filter: `drop-shadow(0 0 18px ${accent})`,
            opacity: disabled ? 0.6 : 1,
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        >
          {isLoading ? "Computing…" : "Evaluate Polynomial"}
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
            <h3 className="font-display text-xl text-white">Shifted Legendre Polynomial</h3>
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">
              Order: {formatNumber(result.order)}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white/70">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs uppercase tracking-[0.4em] text-white/40">Coefficients</p>
              <p className="text-xs text-white/50">
                Total: {result.coefficients.length} coefficients
              </p>
            </div>
            <div className="max-h-96 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 font-mono text-xs">
                {result.coefficients.map((coeff, index) => (
                  <div 
                    key={`coeff-${index}`} 
                    className="rounded-lg bg-white/10 px-3 py-2 border border-white/5 hover:bg-white/15 transition-colors"
                    title={`c${index} = ${coeff}`}
                  >
                    <div className="text-white/70 text-[10px] mb-1">c{index}</div>
                    <div className="text-white break-all text-xs">
                      {formatCoefficient(coeff)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {result.polynomial && (
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white/70">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs uppercase tracking-[0.4em] text-white/40">Polynomial</p>
                <p className="text-xs text-white/50">
                  Length: {result.polynomial.length} characters
                </p>
              </div>
              <div className="max-h-64 overflow-y-auto">
                <p className="font-mono text-xs text-white break-words whitespace-pre-wrap leading-relaxed">
                  {result.polynomial}
                </p>
              </div>
            </div>
          )}

          {result.evaluation && (
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
              <p className="font-semibold mb-1">Evaluation</p>
              <p>
                P*_{result.order}({result.evaluation.x}) = {result.evaluation.value}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
