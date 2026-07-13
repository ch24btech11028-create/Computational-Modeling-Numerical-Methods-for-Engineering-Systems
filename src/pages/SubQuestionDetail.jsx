import { useMemo, useState, useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import BlackHole from "../components/BlackHole.jsx";
import Wormhole from "../components/Wormhole.jsx";
import InterstellarField from "../components/InterstellarField.jsx";
import GravitationalWaves from "../components/GravitationalWaves.jsx";
import SpacetimeDistortion from "../components/SpacetimeDistortion.jsx";
import SectionButton from "../components/SectionButton.jsx";
import HarshadFactorialTool from "../components/HarshadFactorialTool.jsx";
import HarshadConsecutiveTool from "../components/HarshadConsecutiveTool.jsx";
import ShiftedLegendreTool from "../components/ShiftedLegendreTool.jsx";
import CompanionMatrixTool from "../components/CompanionMatrixTool.jsx";
import LuSolveTool from "../components/LuSolveTool.jsx";
import LuRootsComparisonTool from "../components/LuRootsComparisonTool.jsx";
import NewtonRaphsonRootsTool from "../components/NewtonRaphsonRootsTool.jsx";
import CombinedAnalysisTool from "../components/CombinedAnalysisTool.jsx";
import GaussLegendreRootsWeightsTool from "../components/GaussLegendreRootsWeightsTool.jsx";
import GaussLegendrePlotTool from "../components/GaussLegendrePlotTool.jsx";
import CollocationMatricesTool from "../components/CollocationMatricesTool.jsx";
import OdeSolutionTool from "../components/OdeSolutionTool.jsx";
import { sectionBlueprint, getAssignment, getQuestion, getSubQuestion } from "../data/assignments.js";

const contentVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4 } },
};

export default function SubQuestionDetail() {
  const { assignmentId, questionId, subId } = useParams();
  const [searchParams] = useSearchParams();
  const assignment = useMemo(() => getAssignment(assignmentId), [assignmentId]);
  const question = useMemo(() => {
    if (!assignment) return undefined;
    return getQuestion(assignmentId, questionId);
  }, [assignment, assignmentId, questionId]);
  const sub = useMemo(() => {
    if (!assignment || !question) return undefined;
    return getSubQuestion(assignmentId, questionId, subId);
  }, [assignment, question, assignmentId, questionId, subId]);
  const [activeSection, setActiveSection] = useState(sectionBlueprint[0].id);
  
  // Check if this is the combined subquestion - it should only show working section
  const isCombinedSubquestion = subId === "2-2-combined";
  
  // Get N parameter from URL if available
  const nParam = searchParams.get("n");
  
  // For combined subquestion, set active section to working and don't allow changing
  useEffect(() => {
    if (isCombinedSubquestion) {
      setActiveSection("working");
    }
  }, [isCombinedSubquestion]);

  // Calculate previous and next subquestion navigation
  const navigation = useMemo(() => {
    if (!question || !sub) return { prev: null, next: null };

    const subQuestions = question.subQuestions || [];
    const currentIndex = subQuestions.findIndex((s) => s.id === subId);

    if (currentIndex === -1) return { prev: null, next: null };

    const prev = currentIndex > 0 ? subQuestions[currentIndex - 1] : null;
    const next = currentIndex < subQuestions.length - 1 ? subQuestions[currentIndex + 1] : null;

    return {
      prev: prev
        ? {
            sub: prev,
            path: `/assignment/${assignmentId}/question/${questionId}/sub/${prev.id}`,
          }
        : null,
      next: next
        ? {
            sub: next,
            path: `/assignment/${assignmentId}/question/${questionId}/sub/${next.id}`,
          }
        : null,
    };
  }, [assignmentId, questionId, subId, question, sub]);

  if (!assignment || !question || !sub) {
    return (
      <div className="grid min-h-screen place-items-center bg-black text-white">
        <div className="space-y-4 text-center">
          <h1 className="font-display text-3xl">Singularity not found</h1>
          <Link to="/" className="button-cosmic inline-flex">Return to Interstellar Space</Link>
        </div>
      </div>
    );
  }

  const isAssignment2 = assignmentId === "assignment2";
  const bgClass = isAssignment2 ? "gargantua-bg" : "wormhole-bg";

  return (
    <div className={bgClass}>
      <InterstellarField density={0.6} />

      {isAssignment2 ? (
        <>
          <GravitationalWaves intensity={0.5} speed={1} />
          <BlackHole
            size={200}
            className="absolute top-1/4 right-1/6 z-0"
            intensity={0.4}
          />
        </>
      ) : (
        <>
          <SpacetimeDistortion intensity={0.5} />
          <Wormhole
            size={180}
            className="absolute bottom-1/4 left-1/6 z-0"
            intensity={0.4}
          />
        </>
      )}

      <div className="cosmic-dust" style={{ opacity: 0.1 }} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="flex items-center justify-between px-6 py-6 md:px-12">
          <div className="flex gap-4 text-xs uppercase tracking-[0.4em]" style={{ color: 'rgba(100, 150, 255, 0.8)' }}>
            <Link to={`/assignment/${assignment.slug}`} className="hover:text-blue-300 transition-colors">
              ← Quantum State
            </Link>
            <Link to={`/assignment/${assignment.slug}/question/${question.id}`} className="hover:text-blue-300 transition-colors">
              ← Analysis
            </Link>
          </div>
          <span
            className="font-display text-xs uppercase tracking-[0.6em] text-white/80"
            style={{
              textShadow: '0 0 20px rgba(100, 150, 255, 0.8)',
            }}
          >
            {isAssignment2 ? "Event Horizon" : "Wormhole Core"}
          </span>
        </header>

        <main className="flex-1 px-6 pb-24 md:px-12">
          <section className="mx-auto flex w-full max-w-6xl flex-col gap-10">
            <motion.div
              className="panel-glass relative overflow-hidden p-8 md:p-12"
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                borderColor: 'rgba(100, 150, 255, 0.2)',
                boxShadow: '0 0 50px rgba(100, 150, 255, 0.3)',
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5" />
              <div className="relative z-10 space-y-6 text-left">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-xs uppercase tracking-[0.4em] text-white/50">
                  <span>{assignment.title}</span>
                  <span>Quantum State {question.id} · Singularity {sub.label}</span>
                </div>
                <h1 className="font-display text-4xl text-white drop-shadow-2xl md:text-5xl">
                  {question.title}
                </h1>
                <p className="max-w-3xl" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
                  {question.summary}
                </p>
              </div>
            </motion.div>

            {!isCombinedSubquestion && (
            <section className="grid gap-4 md:grid-cols-4">
              {sectionBlueprint.map((section, index) => (
                <SectionButton
                  key={section.id}
                  label={section.label}
                  tagline={section.tagline}
                  isActive={section.id === activeSection}
                  onClick={() => setActiveSection(section.id)}
                  delay={0.2 + index * 0.06}
                />
              ))}
            </section>
            )}

            {isCombinedSubquestion ? (
              // For combined subquestion, show only the tool with proper wrapper
              <motion.section
                className="panel-glass relative overflow-hidden p-8"
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.3)',
                  borderColor: 'rgba(100, 150, 255, 0.15)',
                }}
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
                <div className="relative z-10">
                  <SectionContent
                    sectionId="working"
                    assignment={assignment}
                    question={question}
                    sub={sub}
                    accent="#6495ED"
                    formId={`${assignment.id}-${question.id}-${sub.id}`}
                    nParam={nParam}
                  />
                </div>
              </motion.section>
            ) : (
              <AnimatePresence mode="wait">
                <motion.section
                  key={activeSection}
                  className="panel-glass relative overflow-hidden p-8"
                  style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.3)',
                    borderColor: 'rgba(100, 150, 255, 0.15)',
                  }}
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
                <div className="relative z-10 space-y-6">
                  <h2 className="font-display text-lg uppercase tracking-[0.5em] text-white/50">
                    {sectionBlueprint.find((section) => section.id === activeSection)?.label}
                  </h2>
                  <SectionContent
                    sectionId={activeSection}
                    assignment={assignment}
                    question={question}
                    sub={sub}
                      accent="#6495ED"
                      formId={`${assignment.id}-${question.id}-${sub.id}`}
                      nParam={nParam}
                  />
                </div>
              </motion.section>
            </AnimatePresence>
            )}
          </section>
        </main>
      </div>

      {/* Floating Navigation Buttons */}
      {(navigation.prev || navigation.next) && (
        <div className="fixed top-8 left-0 right-0 z-50 flex justify-between px-6 md:px-12 md:top-12">
          {navigation.prev ? (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Link
                to={navigation.prev.path}
                className="group flex items-center gap-3 rounded-2xl border backdrop-blur-md px-6 py-4 text-sm font-semibold uppercase tracking-[0.3em] transition-all hover:border-blue-400 hover:bg-black/80"
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  borderColor: 'rgba(100, 150, 255, 0.3)',
                  color: 'rgba(255, 255, 255, 0.9)',
                  filter: 'drop-shadow(0 0 12px rgba(100, 150, 255, 0.4))',
                }}
              >
                <svg
                  className="h-5 w-5 transition-transform group-hover:-translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                <span className="hidden md:inline">Previous</span>
                <span className="md:hidden">Prev</span>
                <span className="text-xs" style={{ color: 'rgba(100, 150, 255, 0.7)' }}>
                  ({navigation.prev.sub.label})
                </span>
              </Link>
            </motion.div>
          ) : (
            <div />
          )}

          {navigation.next ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link
                to={navigation.next.path}
                className="group flex items-center gap-3 rounded-2xl border backdrop-blur-md px-6 py-4 text-sm font-semibold uppercase tracking-[0.3em] transition-all hover:border-blue-400 hover:bg-black/80"
                style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  borderColor: 'rgba(100, 150, 255, 0.3)',
                  color: 'rgba(255, 255, 255, 0.9)',
                  filter: 'drop-shadow(0 0 12px rgba(100, 150, 255, 0.4))',
                }}
              >
                <span className="text-xs" style={{ color: 'rgba(100, 150, 255, 0.7)' }}>
                  ({navigation.next.sub.label})
                </span>
                <span className="hidden md:inline">Next</span>
                <span className="md:hidden">Next</span>
                <svg
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </motion.div>
          ) : (
            <div />
          )}
        </div>
      )}
    </div>
  );
}

// Keep the existing SectionContent function
function SectionContent({ sectionId, assignment, question, sub, accent, formId, nParam }) {
  switch (sectionId) {
    case "problem":
      return (
        <div className="space-y-4 text-sm" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
          <div className="whitespace-pre-line">{sub.description}</div>
          <p className="text-xs uppercase tracking-[0.35em]" style={{ color: 'rgba(100, 150, 255, 0.6)' }}>
            Quantum State: {question.summary}
          </p>
        </div>
      );
    case "explanation":
      if (sub.explanation) {
        return (
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
            <div className="whitespace-pre-line">{sub.explanation}</div>
          </div>
        );
      }
      return (
        <div className="space-y-4 text-sm" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
          <ol className="list-decimal list-inside space-y-2">
            <li>Analyze the spacetime curvature unique to {sub.label.toLowerCase()}.</li>
            <li>Detail the quantum computation approach, highlighting singularity handling.</li>
            <li>Document convergence behavior and any quantum tunneling effects encountered.</li>
          </ol>
          <p className="text-xs" style={{ color: 'rgba(100, 150, 255, 0.6)' }}>
            Supplement with spacetime diagrams or quantum field computations.
          </p>
        </div>
      );
    case "code":
      if (sub.code) {
        return (
          <div className="space-y-3">
            <p className="text-sm" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
              Implementation code for {sub.label}:
            </p>
            <div className="rounded-2xl border p-4 font-mono text-xs overflow-x-auto" style={{
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              borderColor: 'rgba(100, 150, 255, 0.2)',
              color: '#87CEEB'
            }}>
              <pre className="whitespace-pre-wrap">{sub.code}</pre>
            </div>
          </div>
        );
      }
      return (
        <div className="space-y-3">
          <p className="text-sm" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
            Deploy the algorithmic warp drive powering this singularity point. Note quantum gates, error correction,
            and event horizon conditions relevant to {sub.label.toLowerCase()}.
          </p>
          <div className="rounded-2xl border p-4 font-mono text-xs" style={{
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            borderColor: 'rgba(100, 150, 255, 0.2)',
            color: '#87CEEB'
          }}>
            {`// ${question.title} — ${sub.label} Singularity
const spacetime = new QuantumField();
let quantumState = initializeSuperposition();
const eventHorizon = spacetime.createHorizon();

while (quantumState.entanglement < MAX_ENTANGLEMENT) {
  const gravitationalWave = spacetime.computeWave(quantumState);
  const lensingEffect = eventHorizon.applyLensing(gravitationalWave);

  if (lensingEffect.singularityDetected) {
    quantumState = spacetime.quantumTunnel(quantumState);
    break;
  }

  quantumState = spacetime.evolveState(quantumState, gravitationalWave);
  quantumState.entanglement += 1;
}

return spacetime.collapseWavefunction(quantumState);`}
          </div>
        </div>
      );
    case "working":
      if (assignment.slug === "assignment2" && question.id === "2-1" && sub.id === "2-1-a") {
        return <HarshadFactorialTool accent={accent} />;
      }
      if (assignment.slug === "assignment2" && question.id === "2-1" && sub.id === "2-1-b") {
        return <HarshadConsecutiveTool accent={accent} />;
      }
      if (assignment.slug === "assignment2" && question.id === "2-2" && sub.id === "2-2-a") {
        return <ShiftedLegendreTool accent={accent} initialOrder={nParam ? parseInt(nParam) : null} />;
      }
      if (assignment.slug === "assignment2" && question.id === "2-2" && sub.id === "2-2-b") {
        return <CompanionMatrixTool accent={accent} initialOrder={nParam ? parseInt(nParam) : null} />;
      }
      if (assignment.slug === "assignment2" && question.id === "2-2" && sub.id === "2-2-c") {
        return <LuRootsComparisonTool accent={accent} initialOrder={nParam ? parseInt(nParam) : null} />;
      }
      if (assignment.slug === "assignment2" && question.id === "2-2" && sub.id === "2-2-d") {
        return <LuSolveTool accent={accent} initialOrder={nParam ? parseInt(nParam) : null} />;
      }
      if (assignment.slug === "assignment2" && question.id === "2-2" && sub.id === "2-2-e") {
        return <NewtonRaphsonRootsTool accent={accent} initialOrder={nParam ? parseInt(nParam) : null} />;
      }
      if (assignment.slug === "assignment2" && question.id === "2-2" && sub.id === "2-2-combined") {
        return <CombinedAnalysisTool accent={accent} initialOrder={nParam ? parseInt(nParam) : null} />;
      }
      if (assignment.slug === "assignment3" && question.id === "3-1" && sub.id === "3-1-a") {
        return <GaussLegendreRootsWeightsTool accent={accent} />;
      }
      if (assignment.slug === "assignment3" && question.id === "3-1" && sub.id === "3-1-b") {
        return <GaussLegendrePlotTool accent={accent} />;
      }
      if (assignment.slug === "assignment3" && question.id === "3-1" && sub.id === "3-1-c") {
        return <CollocationMatricesTool accent={accent} />;
      }
      if (assignment.slug === "assignment3" && question.id === "3-2" && sub.id === "3-2-main") {
        return <OdeSolutionTool accent={accent} />;
      }
      return <WorkingForm accent={accent} sub={sub} formId={formId} />;
    default:
      return null;
  }
}

function WorkingForm({ accent, sub, formId }) {
  return (
    <form className="grid gap-3">
      <label htmlFor={`${formId}-input`} className="flex flex-col gap-2 text-xs uppercase tracking-[0.35em]" style={{ color: 'rgba(100, 150, 255, 0.7)' }}>
        Quantum Input
        <input
          id={`${formId}-input`}
          type="text"
          placeholder={`Enter ${sub.label.toLowerCase()} spacetime parameter`}
          className="rounded-xl border px-4 py-3 text-white shadow-inner focus:border-blue-400 focus:outline-none"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            borderColor: 'rgba(100, 150, 255, 0.3)',
          }}
        />
      </label>
      <label htmlFor={`${formId}-tolerance`} className="flex flex-col gap-2 text-xs uppercase tracking-[0.35em]" style={{ color: 'rgba(100, 150, 255, 0.7)' }}>
        Event Horizon Tolerance
        <input
          id={`${formId}-tolerance`}
          type="number"
          min="0"
          step="0.0001"
          placeholder="e.g. 0.0001"
          className="rounded-xl border px-4 py-3 text-white shadow-inner focus:border-blue-400 focus:outline-none"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            borderColor: 'rgba(100, 150, 255, 0.3)',
          }}
        />
      </label>
      <label htmlFor={`${formId}-notes`} className="flex flex-col gap-2 text-xs uppercase tracking-[0.35em]" style={{ color: 'rgba(100, 150, 255, 0.7)' }}>
        Quantum Field Notes
        <textarea
          id={`${formId}-notes`}
          rows="3"
          placeholder={`Log spacetime evolution for ${sub.label}`}
          className="rounded-2xl border px-4 py-3 text-white shadow-inner focus:border-blue-400 focus:outline-none"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            borderColor: 'rgba(100, 150, 255, 0.3)',
          }}
        />
      </label>
      <button
        type="button"
        className="button-cosmic justify-start gap-3"
        style={{
          filter: `drop-shadow(0 0 18px ${accent}60)`,
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          borderColor: accent + '40',
        }}
      >
        Initialize {sub.label} Quantum Computation
      </button>
    </form>
  );
}
