import { useMemo, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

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

export default function CombinedAnalysisTool({ accent = "#4ADEDE", initialOrder = null }) {
  const [order, setOrder] = useState(initialOrder ? String(initialOrder) : "5");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState("coefficients");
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
      const response = await fetch(`${API_BASE_URL}/api/assignment2/q2/combined`, {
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
      setActiveTab("coefficients"); // Reset to first tab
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
            const response = await fetch(`${API_BASE_URL}/api/assignment2/q2/combined`, {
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
            setActiveTab("coefficients");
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

  const tabs = [
    { id: "coefficients", label: "1. Coefficients", part: "part_a_coefficients" },
    { id: "companion", label: "2. Companion Matrix", part: "part_b_companion_matrix" },
    { id: "lu_roots", label: "3. LU Roots", part: "part_c_lu_roots" },
    { id: "lu_solution", label: "4. LU Solution", part: "part_d_lu_solution" },
    { id: "newton_raphson", label: "5. Newton-Raphson", part: "part_e_newton_raphson" },
  ];

  const formatCoefficient = (coeff) => {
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
  };

  const renderCoefficients = (partData) => {
    if (partData.error) {
      return (
        <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
          Error: {partData.error}
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-blue-400/30 bg-blue-500/10 p-4 text-sm text-blue-200">
          <p className="font-semibold mb-2">{partData.message}</p>
          <p className="text-xs text-blue-200/70">
            Total coefficients: {partData.coefficients?.length || 0}
          </p>
        </div>

        {partData.polynomial && (
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs uppercase tracking-[0.4em] text-white/40">Polynomial</p>
              <p className="text-xs text-white/50">
                Length: {partData.polynomial.length} characters
              </p>
            </div>
            <div className="max-h-64 overflow-y-auto">
              <p className="font-mono text-xs text-white break-words whitespace-pre-wrap leading-relaxed">
                {partData.polynomial}
              </p>
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">Coefficients</p>
            <p className="text-xs text-white/50">
              Total: {partData.coefficients?.length || 0} coefficients
            </p>
          </div>
          <div className="max-h-96 overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 font-mono text-xs">
              {partData.coefficients?.map((coeff, idx) => (
                <div 
                  key={idx} 
                  className="rounded-lg bg-white/10 px-3 py-2 border border-white/5 hover:bg-white/15 transition-colors"
                  title={`c${idx} = ${coeff}`}
                >
                  <div className="text-white/70 text-[10px] mb-1">c{idx}</div>
                  <div className="text-white break-all text-xs">
                    {formatCoefficient(coeff)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCompanionMatrix = (partData) => {
    if (partData.error) {
      return (
        <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
          Error: {partData.error}
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-purple-400/30 bg-purple-500/10 p-4 text-sm text-purple-200">
          <p className="font-semibold mb-1">Companion Matrix</p>
          <p className="text-xs text-purple-200/70">
            Order: {partData.order} • Dimension: {partData.dimension?.join(" × ") || "N/A"}
          </p>
        </div>

        {partData.matrix && (
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
            <p className="text-xs uppercase tracking-[0.4em] text-white/40 mb-3">Matrix</p>
            <div className="overflow-x-auto max-h-96">
              <table className="min-w-full divide-y divide-white/10 text-xs text-white/80">
                <tbody>
                  {partData.matrix.map((row, rowIndex) => (
                    <tr key={`row-${rowIndex}`} className="border-b border-white/10">
                      {row.map((value, colIndex) => (
                        <td
                          key={`cell-${rowIndex}-${colIndex}`}
                          className="px-2 py-1 font-mono text-xs text-white text-center"
                        >
                          {formatScientific(value, 4)}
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
    );
  };

  const renderLuRoots = (partData) => {
    if (partData.error) {
      return (
        <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
          Error: {partData.error}
        </div>
      );
    }

    const luRoots = partData.comparison?.lu_roots;
    const stdRoots = partData.comparison?.standard_roots;
    const errors = partData.comparison?.errors;

    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-200">
          <p className="font-semibold mb-2">Error Summary</p>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <p className="text-xs text-amber-200/70">Max Absolute Error</p>
              <p className="font-mono text-lg">{formatScientific(errors?.max_absolute || 0)}</p>
            </div>
            <div>
              <p className="text-xs text-amber-200/70">Max Relative Error</p>
              <p className="font-mono text-lg">{formatScientific(errors?.max_relative || 0)}</p>
            </div>
            <div>
              <p className="text-xs text-amber-200/70">RMSE</p>
              <p className="font-mono text-lg">{formatScientific(errors?.rmse || 0)}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-blue-400/30 bg-blue-500/10 p-4">
            <p className="text-sm font-semibold text-blue-200 mb-2">
              LU Roots ({luRoots?.count || 0})
            </p>
            <div className="max-h-64 overflow-y-auto space-y-1">
              {luRoots?.formatted?.map((root, idx) => (
                <div key={idx} className="flex justify-between text-xs text-blue-100">
                  <span>Root {idx + 1}:</span>
                  <span className="font-mono">{root}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-purple-400/30 bg-purple-500/10 p-4">
            <p className="text-sm font-semibold text-purple-200 mb-2">
              Standard Roots ({stdRoots?.count || 0})
            </p>
            <div className="max-h-64 overflow-y-auto space-y-1">
              {stdRoots?.formatted?.map((root, idx) => (
                <div key={idx} className="flex justify-between text-xs text-purple-100">
                  <span>Root {idx + 1}:</span>
                  <span className="font-mono">{root}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderLuSolution = (partData) => {
    if (partData.error) {
      return (
        <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
          Error: {partData.error}
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-green-400/30 bg-green-500/10 p-4 text-sm text-green-200">
          <p className="font-semibold mb-1">LU Solution of Cx = b</p>
          <p className="text-xs text-green-200/70">
            Order: {partData.order} • Dimension: {partData.dimension?.join(" × ") || "N/A"}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
            <p className="text-xs uppercase tracking-[0.4em] text-white/40 mb-3">Solution Vector x</p>
            <div className="max-h-48 overflow-y-auto flex flex-wrap gap-2 font-mono text-xs text-white">
              {partData.solution?.map((value, idx) => (
                <span key={idx} className="rounded-lg bg-white/10 px-2 py-1">
                  {formatScientific(value, 4)}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
            <p className="text-xs uppercase tracking-[0.4em] text-white/40 mb-3">Diagnostics</p>
            <div className="space-y-2 font-mono text-xs text-white">
              <div>Residual norm: {partData.residualNorm}</div>
              <div>Condition number: {partData.conditionNumber}</div>
            </div>
          </div>
        </div>

        {partData.matrix && (
          <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
            <p className="text-xs uppercase tracking-[0.4em] text-white/40 mb-3">Companion Matrix C</p>
            <div className="overflow-x-auto max-h-64">
              <table className="min-w-full divide-y divide-white/10 text-xs">
                <tbody>
                  {partData.matrix.slice(0, 10).map((row, rowIndex) => (
                    <tr key={`row-${rowIndex}`} className="border-b border-white/10">
                      {row.map((value, colIndex) => (
                        <td
                          key={`cell-${rowIndex}-${colIndex}`}
                          className="px-2 py-1 font-mono text-xs text-white text-center"
                        >
                          {formatScientific(value, 4)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {partData.matrix.length > 10 && (
                <p className="text-xs text-white/50 mt-2 text-center">
                  Showing first 10 rows of {partData.matrix.length}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderNewtonRaphson = (partData) => {
    if (partData.error) {
      return (
        <div className="rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
          Error: {partData.error}
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
          <p className="font-semibold mb-1">{partData.message}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
            <p className="text-xs uppercase tracking-[0.4em] text-white/40 mb-3">
              {partData.roots?.min?.label}
            </p>
            <p className="font-mono text-2xl font-semibold text-white break-words">
              {partData.roots?.min?.formatted}
            </p>
            <p className="mt-2 text-xs text-white/50">
              Value: {partData.roots?.min?.value?.toPrecision(15)}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
            <p className="text-xs uppercase tracking-[0.4em] text-white/40 mb-3">
              {partData.roots?.max?.label}
            </p>
            <p className="font-mono text-2xl font-semibold text-white break-words">
              {partData.roots?.max?.formatted}
            </p>
            <p className="mt-2 text-xs text-white/50">
              Value: {partData.roots?.max?.value?.toPrecision(15)}
            </p>
          </div>
        </div>

        {partData.range && (
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            <p className="font-semibold mb-1">Range Information</p>
            <p>{partData.range.description}</p>
            <p className="mt-2 text-xs text-emerald-200/70">
              Interval: [{partData.range.min}, {partData.range.max}]
            </p>
          </div>
        )}
      </div>
    );
  };

  const renderTabContent = () => {
    if (!result) {
      return (
        <div className="rounded-2xl border border-blue-400/30 bg-blue-500/10 p-4 text-sm text-blue-200 text-center">
          <p>Enter an order N and click "Run Combined Analysis" to see results.</p>
        </div>
      );
    }

    const activeTabData = tabs.find((tab) => tab.id === activeTab);
    if (!activeTabData) {
      return (
        <div className="rounded-2xl border border-yellow-400/30 bg-yellow-500/10 p-4 text-sm text-yellow-200">
          Unknown tab selected.
        </div>
      );
    }

    const partData = result.parts?.[activeTabData.part];
    if (!partData) {
      return (
        <div className="rounded-2xl border border-yellow-400/30 bg-yellow-500/10 p-4 text-sm text-yellow-200">
          No data available for this section.
        </div>
      );
    }

    switch (activeTab) {
      case "coefficients":
        return renderCoefficients(partData);
      case "companion":
        return renderCompanionMatrix(partData);
      case "lu_roots":
        return renderLuRoots(partData);
      case "lu_solution":
        return renderLuSolution(partData);
      case "newton_raphson":
        return renderNewtonRaphson(partData);
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6"
      >
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <label className="flex-1 flex flex-col gap-2 text-sm uppercase tracking-[0.4em] text-white/40">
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
            className="button-cosmic justify-center font-semibold text-sm uppercase tracking-[0.4em] px-8"
            style={{
              filter: `drop-shadow(0 0 18px ${accent})`,
              opacity: disabled ? 0.6 : 1,
              cursor: disabled ? "not-allowed" : "pointer",
            }}
          >
            {isLoading ? "Computing..." : "Run Combined Analysis"}
          </button>
        </div>

        {result && (
          <div className="rounded-2xl border p-4 text-sm" style={{
            borderColor: 'rgba(100, 150, 255, 0.3)',
            backgroundColor: 'rgba(100, 150, 255, 0.1)',
            color: 'rgba(176, 196, 222, 0.9)'
          }}>
            <p className="font-semibold mb-2" style={{ color: 'rgba(176, 196, 222, 1)' }}>Quick Navigation</p>
            <p className="text-xs mb-3" style={{ color: 'rgba(176, 196, 222, 0.7)' }}>
              Visit individual subquestions with N={order} (N will be pre-filled):
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                to={`/assignment/assignment2/question/2-2/sub/2-2-a?n=${order}`}
                className="text-xs px-3 py-1.5 rounded transition border"
                style={{
                  backgroundColor: 'rgba(100, 150, 255, 0.2)',
                  borderColor: 'rgba(100, 150, 255, 0.4)',
                  color: 'rgba(176, 196, 222, 0.9)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(100, 150, 255, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(100, 150, 255, 0.2)';
                }}
              >
                Part A (Coefficients)
              </Link>
              <Link
                to={`/assignment/assignment2/question/2-2/sub/2-2-b?n=${order}`}
                className="text-xs px-3 py-1.5 rounded transition border"
                style={{
                  backgroundColor: 'rgba(100, 150, 255, 0.2)',
                  borderColor: 'rgba(100, 150, 255, 0.4)',
                  color: 'rgba(176, 196, 222, 0.9)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(100, 150, 255, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(100, 150, 255, 0.2)';
                }}
              >
                Part B (Companion Matrix)
              </Link>
              <Link
                to={`/assignment/assignment2/question/2-2/sub/2-2-c?n=${order}`}
                className="text-xs px-3 py-1.5 rounded transition border"
                style={{
                  backgroundColor: 'rgba(100, 150, 255, 0.2)',
                  borderColor: 'rgba(100, 150, 255, 0.4)',
                  color: 'rgba(176, 196, 222, 0.9)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(100, 150, 255, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(100, 150, 255, 0.2)';
                }}
              >
                Part C (LU Roots)
              </Link>
              <Link
                to={`/assignment/assignment2/question/2-2/sub/2-2-d?n=${order}`}
                className="text-xs px-3 py-1.5 rounded transition border"
                style={{
                  backgroundColor: 'rgba(100, 150, 255, 0.2)',
                  borderColor: 'rgba(100, 150, 255, 0.4)',
                  color: 'rgba(176, 196, 222, 0.9)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(100, 150, 255, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(100, 150, 255, 0.2)';
                }}
              >
                Part D (LU Solution)
              </Link>
              <Link
                to={`/assignment/assignment2/question/2-2/sub/2-2-e?n=${order}`}
                className="text-xs px-3 py-1.5 rounded transition border"
                style={{
                  backgroundColor: 'rgba(100, 150, 255, 0.2)',
                  borderColor: 'rgba(100, 150, 255, 0.4)',
                  color: 'rgba(176, 196, 222, 0.9)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(100, 150, 255, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(100, 150, 255, 0.2)';
                }}
              >
                Part E (Newton-Raphson)
              </Link>
            </div>
          </div>
        )}
      </form>

      {error && (
        <div className="rounded-3xl border border-red-400/30 bg-red-500/10 p-5 text-sm text-red-200">
          <p className="font-semibold mb-2">Error:</p>
          <p>{error}</p>
          <p className="mt-3 text-xs text-red-200/70">
            API URL: {API_BASE_URL}/api/assignment2/q2/combined
          </p>
          <p className="text-xs text-red-200/70">
            Please ensure the backend server is running on port 8000.
          </p>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-display text-xl text-white">Combined Analysis</h3>
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">
              Order: {formatNumber(result.order)}
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 border-b-2 border-white/10 pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition-all rounded-t-lg ${
                  activeTab === tab.id
                    ? "text-white border-t-2 border-l-2 border-r-2 bg-white/5"
                    : "text-white/50 hover:text-white/70 hover:bg-white/5"
                }`}
                style={{
                  borderColor: activeTab === tab.id ? accent : "transparent",
                  borderBottomColor: "transparent",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="rounded-b-3xl rounded-tr-3xl border border-white/10 bg-white/5 p-6 min-h-[400px] border-t-0">
            {renderTabContent()}
          </div>
        </div>
      )}
    </div>
  );
}
