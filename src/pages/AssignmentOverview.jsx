import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import BlackHole from "../components/BlackHole.jsx";
import Wormhole from "../components/Wormhole.jsx";
import InterstellarField from "../components/InterstellarField.jsx";
import GravitationalWaves from "../components/GravitationalWaves.jsx";
import SpacetimeDistortion from "../components/SpacetimeDistortion.jsx";
import QuantumMechanicsField from "../components/QuantumMechanicsField.jsx";
import QuantumProbabilityCloud from "../components/QuantumProbabilityCloud.jsx";
import QuantumSpinVisualization from "../components/QuantumSpinVisualization.jsx";
import EnergyLevelTransitions from "../components/EnergyLevelTransitions.jsx";
import QuantumWaveInterference from "../components/QuantumWaveInterference.jsx";
import { getAssignment } from "../data/assignments.js";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function AssignmentOverview() {
  const { assignmentId } = useParams();
  const assignment = getAssignment(assignmentId);

  if (!assignment) {
    return (
      <div className="grid min-h-screen place-items-center bg-black text-white">
        <div className="space-y-4 text-center">
          <h1 className="font-display text-3xl">Mission not found</h1>
          <Link to="/" className="button-cosmic inline-flex">Return Home</Link>
        </div>
      </div>
    );
  }

  const isAssignment2 = assignmentId === "assignment2";
  const bgClass = isAssignment2 ? "gargantua-bg" : "wormhole-bg";

  return (
    <div className={bgClass}>
      {/* Interstellar Background */}
      <InterstellarField density={1.2} />

      {/* Theme-specific effects */}
      {isAssignment2 ? (
        <>
          <GravitationalWaves intensity={0.9} speed={0.6} />
          <BlackHole
            size={400}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0"
            intensity={0.8}
          />
          <div className="cosmic-dust" />
          <div className="quantum-foam" />
        </>
      ) : (
        <>
          <SpacetimeDistortion intensity={0.8} />
          <Wormhole
            size={350}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0"
            intensity={0.7}
          />
          <GravitationalWaves intensity={0.6} speed={1.2} />
          <div className="nebula-cloud" />
          <div className="nebula-cloud" />
        </>
      )}

      {/* Hawking Radiation for Black Hole theme */}
      {isAssignment2 && (
        <>
          <div className="hawking-radiation" />
          <div className="hawking-radiation" />
          <div className="hawking-radiation" />
        </>
      )}

      {/* Gravitational Lensing for Wormhole theme */}
      {!isAssignment2 && (
        <>
          <div className="gravitational-lens" />
          <div className="gravitational-lens" />
        </>
      )}

      {/* Quantum Mechanics Elements - Neat and Ordered */}
      <QuantumMechanicsField intensity={0.4} speed={0.8} />
      <QuantumWaveInterference intensity={0.3} speed={1.0} />
      <QuantumProbabilityCloud intensity={0.25} speed={0.6} position={{ x: 20, y: 25 }} />
      <QuantumProbabilityCloud intensity={0.2} speed={0.5} position={{ x: 80, y: 75 }} />
      <QuantumSpinVisualization intensity={0.35} speed={0.9} position={{ x: 15, y: 65 }} />
      <EnergyLevelTransitions intensity={0.3} speed={0.7} position={{ x: 85, y: 35 }} />
      
      {/* Quantum Coherence and Measurement Effects */}
      <div className="quantum-coherence" style={{ top: '30%', left: '25%' }} />
      <div className="quantum-measurement" style={{ top: '70%', right: '20%' }} />
      <div className="quantum-coherence" style={{ bottom: '20%', right: '30%' }} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="flex items-center justify-between px-6 py-6 md:px-12">
          <Link
            to="/"
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.4em] transition-colors hover:text-blue-300"
            style={{ color: 'rgba(100, 150, 255, 0.8)' }}
          >
            ← Return to Interstellar Space
          </Link>
          <span
            className="font-display text-xs uppercase tracking-[0.6em] text-white/80"
            style={{
              textShadow: '0 0 20px rgba(100, 150, 255, 0.8)',
              background: isAssignment2
                ? 'linear-gradient(135deg, #FFD700, #FFA500, #FF4500)'
                : 'linear-gradient(135deg, #9370DB, #4B0082, #8A2BE2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {isAssignment2 ? "Gargantua Event Horizon" : "Wormhole Singularity"}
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
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5" />
              <div className="relative z-10 space-y-4 text-left">
                <span className="font-display text-xs uppercase tracking-[0.6em] text-white/50">
                  {isAssignment2 ? "Black Hole Mission" : "Wormhole Mission"}
                </span>
                <h1 className="font-display text-4xl text-white drop-shadow-2xl md:text-5xl">
                  {assignment.title}
                </h1>
                <p className="max-w-3xl" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
                  {assignment.overview}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.4em]" style={{ color: 'rgba(100, 150, 255, 0.6)' }}>
                  <span>{assignment.questions.length} Quantum States</span>
                  <span>
                    {assignment.questions.reduce((sum, q) => sum + q.subQuestions.length, 0)} Singularity Points
                  </span>
                </div>
              </div>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2">
              {assignment.questions.map((question, idx) => (
                <motion.article
                  key={question.id}
                  className="panel-glass relative overflow-hidden p-6 md:p-8"
                  style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.3)',
                    borderColor: 'rgba(100, 150, 255, 0.15)',
                  }}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  custom={0.1 + idx * 0.1}
                  variants={cardVariants}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10" />
                  <div className="relative z-10 flex h-full flex-col gap-4 text-left">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em]" style={{ color: 'rgba(100, 150, 255, 0.7)' }}>
                      <span>Quantum State {idx + 1}</span>
                      {question.id === "3-2" ? (
                        <span>Direct Problem</span>
                      ) : (
                        <span>{question.subQuestions.length} Singularity Points</span>
                      )}
                    </div>
                    <h2 className="font-display text-2xl text-white drop-shadow-xl">
                      {question.title}
                    </h2>
                    <p className="leading-relaxed" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
                      {question.summary}
                    </p>
                    {question.id !== "3-2" && (
                      <div className="mt-auto flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em]" style={{ color: 'rgba(100, 150, 255, 0.5)' }}>
                      {question.subQuestions.map((sub) => (
                          <span
                            key={sub.id}
                            className="px-2 py-1"
                            style={{
                              backgroundColor: 'rgba(0, 0, 0, 0.3)',
                              border: '1px solid rgba(100, 150, 255, 0.2)'
                            }}
                          >
                            {sub.label}
                          </span>
                      ))}
                    </div>
                    )}
                    <Link
                      to={`/assignment/${assignment.slug}/question/${question.id}`}
                      className="button-cosmic mt-4 inline-flex w-full justify-center"
                      style={{
                        backgroundColor: 'rgba(0, 0, 0, 0.4)',
                        borderColor: 'rgba(100, 150, 255, 0.3)',
                      }}
                    >
                      Enter Event Horizon
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
