import { useMemo, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

function displayScalar(value) {
  if (value === null || value === undefined) {
    return "—";
  }
  if (typeof value === "number") {
    if (Number.isSafeInteger(value)) {
      return formatNumber(value);
    }
    return value.toString();
  }
  return String(value);
}

function getMessage(length) {
  if (length === 10) {
    return "Goal: locate ten consecutive Harshad numbers.";
  }
  return `Goal: locate ${length} consecutive Harshad numbers.`;
}

export default function HarshadConsecutiveTool({ accent = "#4ADEDE" }) {
  const [length, setLength] = useState("10");
  const [start, setStart] = useState("110");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const disabled = useMemo(() => {
    const lengthNumber = Number(length);
    const startNumber = Number(start);
    return (
      Number.isNaN(lengthNumber) ||
      Number.isNaN(startNumber) ||
      lengthNumber <= 0 ||
      lengthNumber > 20 ||
      startNumber < 0
    );
  }, [length, start]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setResult(null);

    const payload = {
      length: Number(length),
      start: Number(start),
    };

    if (!Number.isFinite(payload.length) || !Number.isFinite(payload.start)) {
      setError("Both fields must be valid integers.");
      return;
    }

    if (payload.length <= 0) {
      setError("Length must be positive.");
      return;
    }

    if (payload.length > 20) {
      setError("Runs of 20 or more consecutive Harshad numbers are impossible.");
      return;
    }

    if (payload.start < 0) {
      setError("Start must be non-negative.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/assignment2/q1/part-b`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.detail ?? "Backend rejected this search request.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message ?? "Unable to contact the backend.");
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
          Consecutive count (≤ 20)
          <input
            type="number"
            min="1"
            max="20"
            step="1"
            inputMode="numeric"
            value={length}
            onChange={(event) => setLength(event.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white shadow-inner focus:border-white/40 focus:outline-none"
            placeholder="10"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm uppercase tracking-[0.4em] text-white/40">
          Start searching from
          <input
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            value={start}
            onChange={(event) => setStart(event.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white shadow-inner focus:border-white/40 focus:outline-none"
            placeholder="110"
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
          {isLoading ? "Searching…" : "Find consecutive Harshad numbers"}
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
            <h3 className="font-display text-xl text-white">Search summary</h3>
            <p className="text-xs uppercase tracking-[0.4em] text-white/40">
              Start: {displayScalar(result.startFrom)}
            </p>
          </div>

          <p className="text-sm text-white/60">{getMessage(Number(length))}</p>

          {result.sequence ? (
            <>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left shadow-glow">
                  <span className="text-xs uppercase tracking-[0.4em] text-white/40">Length</span>
                  <span className="mt-1 block font-display text-lg text-white break-all">
                    {formatNumber(result.targetLength ?? 0)}
                  </span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left shadow-glow">
                  <span className="text-xs uppercase tracking-[0.4em] text-white/40">Start</span>
                  <span className="mt-1 block font-mono text-base text-white break-all">
                    {displayScalar(result.sequence.start)}
                  </span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left shadow-glow">
                  <span className="text-xs uppercase tracking-[0.4em] text-white/40">End</span>
                  <span className="mt-1 block font-mono text-base text-white break-all">
                    {displayScalar(result.sequence.end)}
                  </span>
                </div>
              </div>

              {Array.isArray(result.sequence.numbers) && result.sequence.numbers.length > 0 ? (
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-black/40">
                  <table className="min-w-full divide-y divide-white/10 text-sm text-white/80">
                    <thead className="text-xs uppercase tracking-[0.35em] text-white/40">
                      <tr>
                        <th className="px-4 py-3 text-left">n</th>
                        <th className="px-4 py-3 text-left">Digit sum σ(n)</th>
                        <th className="px-4 py-3 text-left">Harshad check</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.sequence.numbers.map((value, index) => (
                        <tr key={`${value}-${index}`} className="border-b border-white/10">
                          <td className="px-4 py-3 font-mono text-sm text-white break-all">
                            {displayScalar(value)}
                          </td>
                          <td className="px-4 py-3 font-mono text-sm text-white break-all">
                            {result.sequence.digitSums[index] == null
                              ? "—"
                              : formatNumber(result.sequence.digitSums[index])}
                          </td>
                          <td className="px-4 py-3 text-emerald-300">Harshad ✓</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-black/40 p-5 text-sm text-white/70">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/40">
                    Compact representation
                  </p>
                  <p className="mt-2">
                    The known constructive sequence begins at{" "}
                    <span className="font-mono text-white break-all">
                      {displayScalar(result.sequence.representation?.start)}
                    </span>{" "}
                    and ends at{" "}
                    <span className="font-mono text-white break-all">
                      {displayScalar(result.sequence.representation?.end)}
                    </span>
                    . All intermediate values follow the referenced closed-form expression.
                  </p>
                </div>
              )}
            </>
          ) : (
            <p className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-200">
              {result.message}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

