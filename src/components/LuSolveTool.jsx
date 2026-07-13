import { useMemo, useState, useEffect, useRef } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

function formatNumber(value) {
  return Number.isFinite(value) ? value.toString() : String(value);
}

export default function LuSolveTool({ accent = "#4ADEDE", initialOrder = null }) {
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
      const response = await fetch(`${API_BASE_URL}/api/assignment2/q2/part-d`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
            const response = await fetch(`${API_BASE_URL}/api/assignment2/q2/part-d`, {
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
        className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-2"
      >
        <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.4em] text-white/40">
          Order N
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
          className="button-cosmic md:col-span-1 justify-center font-semibold text-sm uppercase tracking-[0.4em]"
          style={{
            filter: `drop-shadow(0 0 18px ${accent})`,
            opacity: disabled ? 0.6 : 1,
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        >
          {isLoading ? "Solving Cx = b…" : "Solve Cx = b"}
        </button>
      </form>

      {error && (
        <div className="rounded-3xl border border-red-400/30 bg-red-500/10 p-5 text-sm text-red-200">
          <p className="font-semibold mb-2">Error:</p>
          <p>{error}</p>
          <p className="mt-3 text-xs text-red-200/70">
            API URL: {API_BASE_URL}/api/assignment2/q2/part-d
          </p>
        </div>
      )}

      {isLoading && (
        <div className="rounded-3xl border border-blue-400/30 bg-blue-500/10 p-5 text-sm text-blue-200 text-center">
          <p>Solving Cx = b...</p>
        </div>
      )}

      {result && (
        <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl text-white">LU Solution of Cx = b</h3>
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">
              Order: {formatNumber(result.order)} • Dimension: {result.dimension ? result.dimension.join(" × ") : "N/A"}
            </p>
          </div>

          {result.solution && (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white/70">
                <p className="text-xs uppercase tracking-[0.4em] text-white/40">Solution vector x</p>
                <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs text-white">
                  {(result.solution || []).map((value, index) => (
                    <span key={`sol-${index}`} className="rounded-lg bg-white/10 px-2 py-1">
                      {value}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white/70">
                <p className="text-xs uppercase tracking-[0.4em] text-white/40">Diagnostics</p>
                <ul className="mt-3 space-y-2 font-mono text-xs text-white">
                  {result.residualNorm !== undefined && (
                    <li>‣ Residual norm ‖C·x − b‖: {result.residualNorm}</li>
                  )}
                  {result.conditionNumber !== undefined && (
                    <li>‣ Condition number cond(C): {result.conditionNumber}</li>
                  )}
                </ul>
              </div>
            </div>
          )}

          {result.matrix && (
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-sm text-white/70">
              <p className="text-xs uppercase tracking-[0.4em] text-white/40">Companion matrix C</p>
              <div className="mt-3 overflow-x-auto">
                <table className="min-w-full divide-y divide-white/10 text-xs text-white/80">
                  <tbody>
                    {(result.matrix || []).map((row, rowIndex) => (
                      <tr key={`row-${rowIndex}`} className="border-b border-white/10">
                        {(row || []).map((value, colIndex) => (
                          <td
                            key={`cell-${rowIndex}-${colIndex}`}
                            className="px-3 py-2 font-mono text-xs text-white"
                          >
                            {value}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
