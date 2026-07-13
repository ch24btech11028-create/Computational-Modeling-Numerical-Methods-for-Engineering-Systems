import { useMemo, useState, useEffect, useRef } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

function formatNumber(value) {
  if (value === null || value === undefined) return "—";
  return value.toString();
}

export default function NewtonRaphsonRootsTool({ accent = "#4ADEDE", initialOrder = null }) {
  const [order, setOrder] = useState(initialOrder ? String(initialOrder) : "10");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const hasAutoSubmitted = useRef(false);

  const disabled = useMemo(() => {
    const orderNumber = Number(order);
    return Number.isNaN(orderNumber) || orderNumber <= 0;
  }, [order]);

  const handleSubmit = async (event) => {
    if (event && event.preventDefault) event.preventDefault();
    setError(null);
    setResult(null);

    const payload = {
      order: Number(order),
    };

    if (!Number.isFinite(payload.order) || payload.order <= 0) {
      setError("Order must be a positive integer.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/assignment2/q2/part-e`, {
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

  // Auto-submit when initialOrder is provided (only once)
  useEffect(() => {
    if (initialOrder && !hasAutoSubmitted.current) {
      const orderNum = Number(initialOrder);
      if (Number.isFinite(orderNum) && orderNum > 0) {
        setOrder(String(initialOrder));
        hasAutoSubmitted.current = true;
        const timer = setTimeout(() => {
          const syntheticEvent = { preventDefault: () => {} };
          handleSubmit(syntheticEvent);
        }, 500);
        return () => clearTimeout(timer);
      }
    }
  }, [initialOrder]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6"
      >
        <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.4em] text-white/40">
          Order N (N ≥ 1)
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
          {isLoading ? "Computing roots…" : "Find Min & Max Roots"}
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
            <h3 className="font-display text-xl text-white">Newton-Raphson Roots</h3>
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">
              Order: {formatNumber(result.order)}
            </p>
          </div>

          <p className="text-sm text-white/70">{result.message}</p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
              <p className="text-xs uppercase tracking-[0.4em] text-white/40 mb-3">
                {result.roots.min.label}
              </p>
              <p className="font-mono text-2xl font-semibold text-white break-words">
                {result.roots.min.formatted}
              </p>
              <p className="mt-2 text-xs text-white/50">
                Value: {result.roots.min.value.toPrecision(15)}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
              <p className="text-xs uppercase tracking-[0.4em] text-white/40 mb-3">
                {result.roots.max.label}
              </p>
              <p className="font-mono text-2xl font-semibold text-white break-words">
                {result.roots.max.formatted}
              </p>
              <p className="mt-2 text-xs text-white/50">
                Value: {result.roots.max.value.toPrecision(15)}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            <p className="font-semibold mb-1">Range Information</p>
            <p>{result.range.description}</p>
            <p className="mt-2 text-xs text-emerald-200/70">
              Interval: [{result.range.min}, {result.range.max}]
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
