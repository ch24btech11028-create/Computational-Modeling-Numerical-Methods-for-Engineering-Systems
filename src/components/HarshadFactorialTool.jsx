import { useMemo, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

function ResultBadge({ label, value }) {
  return (
    <div className="flex flex-col rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left shadow-glow">
      <span className="text-xs uppercase tracking-[0.4em] text-white/40">{label}</span>
      <span className="mt-1 font-display text-lg text-white">{value}</span>
    </div>
  );
}

export default function HarshadFactorialTool({ accent = "#4ADEDE" }) {
  const [start, setStart] = useState("1");
  const [end, setEnd] = useState("20");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const isDisabled = useMemo(() => {
    const startValue = Number(start);
    const endValue = Number(end);
    return Number.isNaN(startValue) || Number.isNaN(endValue) || startValue < 0 || endValue < 0;
  }, [start, end]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setResult(null);

    const payload = {
      start: Number(start),
      end: Number(end),
    };

    if (!Number.isFinite(payload.start) || !Number.isFinite(payload.end)) {
      setError("Both range bounds must be valid integers.");
      return;
    }

    if (payload.start === payload.end && payload.start <= 0) {
      setError("Provide at least one positive integer within the range.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/assignment2/q1/part-a`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail ?? "The backend rejected this range.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message ?? "Unable to locate a response from the backend.");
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
          Start (inclusive)
          <input
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            value={start}
            onChange={(event) => setStart(event.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white shadow-inner focus:border-white/40 focus:outline-none"
            placeholder="e.g. 1"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.4em] text-white/40">
          End (inclusive)
          <input
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            value={end}
            onChange={(event) => setEnd(event.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white shadow-inner focus:border-white/40 focus:outline-none"
            placeholder="e.g. 500"
          />
        </label>

        <button
          type="submit"
          disabled={isDisabled || isLoading}
          className="button-cosmic md:col-span-2 justify-center font-semibold text-sm uppercase tracking-[0.4em]"
          style={{
            filter: `drop-shadow(0 0 18px ${accent})`,
            opacity: isDisabled ? 0.6 : 1,
            cursor: isDisabled ? "not-allowed" : "pointer",
          }}
        >
          {isLoading ? "Scanning…" : "Find first non-Harshad factorial"}
        </button>
      </form>

      {error && (
        <div className="rounded-3xl border border-red-400/40 bg-red-500/10 p-5 text-sm text-red-200">
          {error}
        </div>
      )}

      {result && (
        <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl text-white">Range summary</h3>
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">
              {formatNumber(result.start)} → {formatNumber(result.end)}
            </p>
          </div>

          <div
            className={`grid gap-4 ${result.totalNonHarshad > 0 ? "md:grid-cols-4" : "md:grid-cols-3"}`}
          >
            <ResultBadge label="Checked factorials" value={formatNumber(result.checked ?? 0)} />
            <ResultBadge
              label="Lower bound"
              value={`${formatNumber(result.start ?? 0)}!`}
            />
            <ResultBadge label="Upper bound" value={`${formatNumber(result.end ?? 0)}!`} />
            {result.totalNonHarshad > 0 && (
              <ResultBadge
                label="Non-Harshad found"
                value={formatNumber(result.totalNonHarshad)}
              />
            )}
          </div>

          <p className="text-sm text-white/60">{result.message}</p>

          {!result.firstNonHarshad && (
            <p className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200">
              🟢 Every factorial in this span satisfies the Harshad property.
            </p>
          )}

          {result.firstNonHarshad && (
            <div className="space-y-4 rounded-2xl border border-white/10 bg-black/40 p-5">
              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-[0.4em] text-white/40">
                  First non-Harshad factorial
                </span>
                <span className="font-display text-3xl text-white">
                  {formatNumber(result.firstNonHarshad.n)}!
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <ResultBadge
                  label="Digit length"
                  value={formatNumber(result.firstNonHarshad.digitLength)}
                />
                <ResultBadge
                  label="Digit sum"
                  value={formatNumber(result.firstNonHarshad.digitSum)}
                />
                <ResultBadge label="Harshad check" value="Fails (remainder ≠ 0)" />
              </div>

              <div className="space-y-2 rounded-xl border border-white/10 bg-black/60 p-4 text-xs text-white/70">
                <span className="uppercase tracking-[0.35em] text-white/40">
                  Factorial preview
                </span>
                <p className="font-mono text-sm text-white">
                  {result.firstNonHarshad.preview}
                  {result.firstNonHarshad.leadingDigits.length + result.firstNonHarshad.trailingDigits.length <
                    result.firstNonHarshad.digitLength && (
                    <span className="text-white/40"> (showing leading & trailing digits)</span>
                  )}
                </p>
              </div>

              {Array.isArray(result.nonHarshadFactorials) && result.nonHarshadFactorials.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-display text-lg text-white">Non-Harshad factorials (full list)</h4>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-white/10 text-sm text-white/80">
                      <thead className="text-xs uppercase tracking-[0.35em] text-white/40">
                        <tr>
                          <th className="px-4 py-3 text-left">n</th>
                          <th className="px-4 py-3 text-left">Digits</th>
                          <th className="px-4 py-3 text-left">Digit sum</th>
                          <th className="px-4 py-3 text-left">Preview</th>
                        </tr>
                      </thead>
                      <tbody>
                        {result.nonHarshadFactorials.map((entry, index) => (
                          <tr
                            key={`${entry.n}-${index}`}
                            className={`border-b border-white/5 ${index === 0 ? "bg-white/5" : ""}`}
                          >
                            <td className="px-4 py-3 font-display text-base text-white">
                              {formatNumber(entry.n)}!
                              {index === 0 && (
                                <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-xs uppercase tracking-[0.35em] text-white/60">
                                  first
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3">{formatNumber(entry.digitLength)}</td>
                            <td className="px-4 py-3">{formatNumber(entry.digitSum)}</td>
                            <td className="px-4 py-3 font-mono text-xs text-white/70">{entry.preview}</td>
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
      )}
    </div>
  );
}

