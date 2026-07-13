import { useMemo, useState, useEffect, useRef } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

function formatNumber(value) {
  if (value === null || value === undefined) return "—";
  return Number.isFinite(value) ? value.toString() : String(value);
}

function formatScientific(value, precision = 2) {
  if (Math.abs(value) < 1e-10) return "0.00";
  if (Math.abs(value) < 0.01 || Math.abs(value) > 1000) {
    return value.toExponential(precision);
  }
  return value.toFixed(precision);
}

export default function LuRootsComparisonTool({ accent = "#4ADEDE", initialOrder = null }) {
  const [order, setOrder] = useState(initialOrder ? String(initialOrder) : "5");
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
      const response = await fetch(`${API_BASE_URL}/api/assignment2/q2/part-c`, {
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
        hasAutoSubmitted.current = true;
        setOrder(String(initialOrder));
        // Trigger submit after state is updated
        const timer = setTimeout(async () => {
          setError(null);
          setResult(null);
          setIsLoading(true);
          try {
            const response = await fetch(`${API_BASE_URL}/api/assignment2/q2/part-c`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ order: orderNum }),
            });

            if (!response.ok) {
              let errorMessage = "Backend rejected this request.";
              try {
                const data = await response.json();
                errorMessage = data.detail ?? data.message ?? errorMessage;
              } catch {
                errorMessage = `HTTP ${response.status}: ${response.statusText}`;
              }
              throw new Error(errorMessage);
            }

            const data = await response.json();
            setResult(data);
          } catch (err) {
            setError(err.message ?? "Unable to reach backend.");
          } finally {
            setIsLoading(false);
          }
        }, 300);
        return () => clearTimeout(timer);
      }
    }
  }, [initialOrder]);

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
            placeholder="e.g. 5"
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
          {isLoading ? "Comparing roots…" : "Compare LU vs Standard Roots"}
        </button>
      </form>

      {error && (
        <div className="rounded-3xl border border-red-400/30 bg-red-500/10 p-5 text-sm text-red-200">
          <p className="font-semibold mb-2">Error:</p>
          <p>{error}</p>
          <p className="mt-3 text-xs text-red-200/70">
            API URL: {API_BASE_URL}/api/assignment2/q2/part-c
          </p>
        </div>
      )}

      {isLoading && (
        <div className="rounded-3xl border border-blue-400/30 bg-blue-500/10 p-5 text-sm text-blue-200 text-center">
          <p>Computing roots comparison...</p>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-display text-xl text-white">LU Roots vs Standard Comparison</h3>
            <div className="text-xs uppercase tracking-[0.4em] text-white/40">
              <div>Order: {formatNumber(result.order)}</div>
              <div>Method: {result.method}</div>
            </div>
          </div>

          {/* Error Summary */}
          {result.comparison?.errors && (
            <div className="rounded-3xl border border-amber-400/30 bg-amber-500/10 p-5">
              <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-amber-200 mb-3">
                Error Summary
              </h4>
              <div className="grid gap-3 md:grid-cols-3">
                <div className="text-center">
                  <p className="text-xs uppercase tracking-[0.4em] text-amber-200/70 mb-1">Max Absolute Error</p>
                  <p className="font-mono text-lg text-amber-100">{formatScientific(result.comparison.errors.max_absolute ?? 0)}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs uppercase tracking-[0.4em] text-amber-200/70 mb-1">Max Relative Error</p>
                  <p className="font-mono text-lg text-amber-100">{formatScientific(result.comparison.errors.max_relative ?? 0)}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs uppercase tracking-[0.4em] text-amber-200/70 mb-1">RMSE</p>
                  <p className="font-mono text-lg text-amber-100">{formatScientific(result.comparison.errors.rmse ?? 0)}</p>
                </div>
              </div>
            </div>
          )}

          {/* Convergence Info */}
          {result.convergence && (
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
              <p className="font-semibold mb-1">Convergence Status</p>
              <p>{result.convergence.status}</p>
              {result.convergence.note && (
                <p className="mt-1 text-xs text-emerald-200/70">{result.convergence.note}</p>
              )}
              {result.convergence.method && (
                <p className="mt-1 text-xs text-emerald-200/70">
                  Method: {result.convergence.method}
                </p>
              )}
            </div>
          )}

          {/* Root Comparison */}
          {result.comparison && (
            <div className="grid gap-4 md:grid-cols-2">
              {/* LU Roots */}
              {result.comparison.lu_roots && (
                <div className="rounded-2xl border border-blue-400/30 bg-blue-500/10 p-5">
                  <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-blue-200 mb-3">
                    LU Computed Roots ({result.comparison.lu_roots.count ?? 0} roots)
                  </h4>
                  <div className="space-y-1 max-h-64 overflow-y-auto">
                    {(result.comparison.lu_roots.formatted || []).map((root, index) => (
                      <div key={`lu-${index}`} className="flex justify-between items-center py-1 border-b border-blue-400/20 last:border-b-0">
                        <span className="text-xs text-blue-200/70">Root {index + 1}:</span>
                        <span className="font-mono text-sm text-blue-100">{root}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Standard Roots */}
              {result.comparison.standard_roots && (
                <div className="rounded-2xl border border-purple-400/30 bg-purple-500/10 p-5">
                  <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-purple-200 mb-3">
                    Standard Shifted Roots ({result.comparison.standard_roots.count ?? 0} roots)
                  </h4>
                  <div className="space-y-1 max-h-64 overflow-y-auto">
                    {(result.comparison.standard_roots.formatted || []).map((root, index) => (
                      <div key={`std-${index}`} className="flex justify-between items-center py-1 border-b border-purple-400/20 last:border-b-0">
                        <span className="text-xs text-purple-200/70">Root {index + 1}:</span>
                        <span className="font-mono text-sm text-purple-100">{root}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Absolute Errors */}
          {result.comparison?.errors?.absolute && (
            <div className="rounded-2xl border border-orange-400/30 bg-orange-500/10 p-5">
              <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-orange-200 mb-3">
                Absolute Errors (|LU - Standard|)
              </h4>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {result.comparison.errors.absolute.map((error, index) => (
                  <div key={`abs-${index}`} className="flex justify-between items-center py-1 border-b border-orange-400/20 last:border-b-0">
                    <span className="text-xs text-orange-200/70">Root {index + 1}:</span>
                    <span className="font-mono text-sm text-orange-100">{formatScientific(error)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Relative Errors */}
          {result.comparison?.errors?.relative && (
            <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-5">
              <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-red-200 mb-3">
                Relative Errors (|(LU - Standard)/Standard|)
              </h4>
              <div className="space-y-1 max-h-48 overflow-y-auto">
                {result.comparison.errors.relative.map((error, index) => (
                  <div key={`rel-${index}`} className="flex justify-between items-center py-1 border-b border-red-400/20 last:border-b-0">
                    <span className="text-xs text-red-200/70">Root {index + 1}:</span>
                    <span className="font-mono text-sm text-red-100">{formatScientific(error)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
