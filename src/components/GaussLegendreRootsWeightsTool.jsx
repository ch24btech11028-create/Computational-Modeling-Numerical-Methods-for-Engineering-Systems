import { useMemo, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

function formatNumber(value) {
  if (value === null || value === undefined) return "—";
  return value.toString();
}

export default function GaussLegendreRootsWeightsTool({ accent = "#C77DFF" }) {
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
      const response = await fetch(`${API_BASE_URL}/api/assignment3/q1/part-a`, {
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
          {isLoading ? "Computing…" : "Compute Roots & Weights"}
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
            <h3 className="font-display text-xl text-white">Gauss-Legendre Roots & Weights</h3>
            <div className="flex gap-4 text-xs uppercase tracking-[0.4em] text-white/40">
              <span>Order: {formatNumber(result.order)}</span>
              <span>Interval: {result.interval}</span>
            </div>
          </div>

          <p className="text-sm text-white/70">{result.message}</p>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <h4 className="font-display text-lg text-white mb-3">Roots</h4>
              <div className="max-h-64 overflow-y-auto space-y-1">
                {result.roots.map((root, index) => (
                  <div key={index} className="flex justify-between text-sm font-mono text-white/80">
                    <span className="text-white/50">x_{index + 1}:</span>
                    <span className="text-white">{formatNumber(root)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
              <h4 className="font-display text-lg text-white mb-3">Weights Comparison</h4>
              <div className="max-h-64 overflow-y-auto space-y-2">
                {result.weights.golub_welsch.map((weight, index) => (
                  <div key={index} className="text-xs space-y-1">
                    <div className="flex justify-between font-mono text-white/80">
                      <span className="text-white/50">w_{index + 1}:</span>
                      <span className="text-white">GW: {formatNumber(weight)}</span>
                    </div>
                    <div className="flex justify-between font-mono text-emerald-300/80">
                      <span className="text-emerald-300/50">Lag:</span>
                      <span className="text-emerald-300">
                        {formatNumber(result.weights.lagrange[index])}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            <p className="font-semibold mb-2">Weight Comparison Statistics</p>
            <div className="space-y-1 text-xs">
              <p>
                Max Difference: <span className="font-mono">{result.comparison.maxDifference}</span>
              </p>
              <p>
                Mean Difference:{" "}
                <span className="font-mono">{result.comparison.meanDifference}</span>
              </p>
              <p>
                Methods Match:{" "}
                <span className="font-mono">{result.comparison.areEqual ? "Yes ✓" : "No"}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

