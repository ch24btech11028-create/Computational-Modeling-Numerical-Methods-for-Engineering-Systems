import { useMemo, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

function formatNumber(value) {
  if (value === null || value === undefined) return "—";
  return value.toString();
}

function MatrixTable({ matrix, title, description, shape }) {
  if (!matrix || matrix.length === 0) return null;

  const [rows, cols] = shape || [matrix.length, matrix[0]?.length || 0];

  return (
    <div className="space-y-3">
      <div>
        <h4 className="font-display text-lg text-white mb-1">{title}</h4>
        <p className="text-xs text-white/50 mb-2">{description}</p>
        <p className="text-xs text-white/40 font-mono">
          Shape: {rows} × {cols}
        </p>
      </div>
      <div className="overflow-auto rounded-2xl border border-white/10 bg-black/40 max-h-[600px]">
        <table className="min-w-full divide-y divide-white/10 text-sm text-white/80">
          <thead className="text-xs uppercase tracking-[0.35em] text-white/40 sticky top-0 bg-black/80 z-10">
            <tr>
              <th className="px-3 py-2 text-left sticky left-0 bg-black/80 z-20">i\j</th>
              {Array.from({ length: cols }, (_, j) => (
                <th key={j} className="px-3 py-2 text-right font-mono min-w-[100px]">
                  {j}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }, (_, i) => (
              <tr key={i} className="border-b border-white/10 hover:bg-white/5">
                <td className="px-3 py-2 font-mono text-white/50 sticky left-0 bg-black/60 z-10">{i}</td>
                {Array.from({ length: cols }, (_, j) => (
                  <td key={j} className="px-3 py-2 text-right font-mono text-white">
                    {formatNumber(matrix[i][j])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function CollocationMatricesTool({ accent = "#C77DFF" }) {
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
      const response = await fetch(`${API_BASE_URL}/api/assignment3/q1/part-c`, {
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
          {isLoading ? "Computing…" : "Compute Matrices A & B"}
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
            <h3 className="font-display text-xl text-white">Orthogonal Collocation Matrices</h3>
            <div className="flex gap-4 text-xs uppercase tracking-[0.4em] text-white/40">
              <span>Order: {formatNumber(result.order)}</span>
              <span>Interval: {result.interval}</span>
            </div>
          </div>

          <p className="text-sm text-white/70">{result.message}</p>

          <div className="space-y-6">
            <MatrixTable
              matrix={result.matrices.A.data}
              title="Matrix A"
              description={result.matrices.A.description}
              shape={result.matrices.A.shape}
            />

            <MatrixTable
              matrix={result.matrices.B.data}
              title="Matrix B"
              description={result.matrices.B.description}
              shape={result.matrices.B.shape}
            />
          </div>
        </div>
      )}
    </div>
  );
}

