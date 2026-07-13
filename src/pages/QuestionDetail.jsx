import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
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
import OdeSolutionTool from "../components/OdeSolutionTool.jsx";
import SectionButton from "../components/SectionButton.jsx";
import { getAssignment, getQuestion } from "../data/assignments.js";
import { sectionBlueprint } from "../data/assignments.js";

const listVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.25, 1, 0.5, 1] },
  }),
};

export default function QuestionDetail() {
  const { assignmentId, questionId } = useParams();
  const assignment = getAssignment(assignmentId);
  const question = assignment ? getQuestion(assignment, questionId) : undefined;
  const [activeSection, setActiveSection] = useState(sectionBlueprint[0].id);

  if (!assignment || !question) {
    return (
      <div className="grid min-h-screen place-items-center bg-black text-white">
        <div className="space-y-4 text-center">
          <h1 className="font-display text-3xl">Quantum state not found</h1>
          <Link to="/" className="button-cosmic inline-flex">Return to Interstellar Space</Link>
        </div>
      </div>
    );
  }

  const isAssignment2 = assignmentId === "assignment2";
  const isAssignment3Q2 = assignmentId === "assignment3" && questionId === "3-2";
  const bgClass = isAssignment2 ? "gargantua-bg" : "wormhole-bg";

  // For Assignment 3 Q2, render with all sections but without subquestion cards
  if (isAssignment3Q2) {
    const subQuestion = question.subQuestions && question.subQuestions.length > 0 
      ? question.subQuestions[0] 
      : null;

    return (
      <div className={bgClass}>
        <InterstellarField density={0.6} />
        <SpacetimeDistortion intensity={0.5} />
        <Wormhole
          size={180}
          className="absolute bottom-1/4 left-1/6 z-0"
          intensity={0.4}
        />
        <div className="cosmic-dust" style={{ opacity: 0.1 }} />
        
        {/* Quantum Mechanics Elements */}
        <QuantumMechanicsField intensity={0.3} speed={0.6} />
        <QuantumWaveInterference intensity={0.25} speed={0.8} />
        <QuantumProbabilityCloud intensity={0.2} speed={0.5} position={{ x: 20, y: 30 }} />
        <QuantumProbabilityCloud intensity={0.15} speed={0.4} position={{ x: 80, y: 70 }} />
        <QuantumSpinVisualization intensity={0.3} speed={0.7} position={{ x: 15, y: 60 }} />
        <EnergyLevelTransitions intensity={0.25} speed={0.6} position={{ x: 85, y: 25 }} />
        
        {/* Quantum Coherence Effects */}
        <div className="quantum-coherence" style={{ top: '40%', left: '25%' }} />
        <div className="quantum-measurement" style={{ top: '65%', right: '20%' }} />

        <div className="relative z-10 flex min-h-screen flex-col">
          <header className="flex items-center justify-between px-6 py-6 md:px-12">
            <Link
              to={`/assignment/${assignment.slug}`}
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.4em] transition-colors hover:text-blue-300"
              style={{ color: 'rgba(100, 150, 255, 0.8)' }}
            >
              ← Back to Quantum States
            </Link>
            <span
              className="font-display text-xs uppercase tracking-[0.6em] text-white/80"
              style={{
                textShadow: '0 0 20px rgba(100, 150, 255, 0.8)',
              }}
            >
              Spacetime Fabric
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
                    <span>Quantum State {question.id}</span>
                  </div>
                  <h1 className="font-display text-4xl text-white drop-shadow-2xl md:text-5xl">
                    {question.title}
                  </h1>
                  <p className="max-w-3xl" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
                    {question.summary}
                  </p>
                </div>
              </motion.div>

              {/* Section Buttons */}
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

              {/* Section Content */}
              <AnimatePresence mode="wait">
                <motion.section
                  key={activeSection}
                  className="panel-glass relative overflow-hidden p-8"
                  style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.3)',
                    borderColor: 'rgba(100, 150, 255, 0.15)',
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
                  <div className="relative z-10 space-y-6">
                    <h2 className="font-display text-lg uppercase tracking-[0.5em] text-white/50">
                      {sectionBlueprint.find((section) => section.id === activeSection)?.label}
                    </h2>
                    <SectionContent
                      sectionId={activeSection}
                      question={question}
                      sub={subQuestion}
                      accent="#C77DFF"
                    />
                  </div>
                </motion.section>
              </AnimatePresence>
            </section>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className={bgClass}>
      <InterstellarField density={0.8} />

      {isAssignment2 ? (
        <>
          <GravitationalWaves intensity={0.7} speed={0.8} />
          <BlackHole
            size={300}
            className="absolute top-1/3 right-1/4 z-0"
            intensity={0.6}
          />
        </>
      ) : (
        <>
          <SpacetimeDistortion intensity={0.6} />
          <Wormhole
            size={280}
            className="absolute bottom-1/3 left-1/4 z-0"
            intensity={0.5}
          />
        </>
      )}

      <div className="cosmic-dust" style={{ opacity: 0.2 }} />
      
      {/* Quantum Mechanics Elements - Subtle and Ordered */}
      <QuantumMechanicsField intensity={0.35} speed={0.7} />
      <QuantumWaveInterference intensity={0.3} speed={0.9} />
      <QuantumProbabilityCloud intensity={0.25} speed={0.6} position={{ x: 25, y: 35 }} />
      <QuantumProbabilityCloud intensity={0.2} speed={0.5} position={{ x: 75, y: 65 }} />
      <QuantumSpinVisualization intensity={0.3} speed={0.8} position={{ x: 20, y: 70 }} />
      <EnergyLevelTransitions intensity={0.28} speed={0.7} position={{ x: 80, y: 30 }} />
      
      {/* Quantum Coherence and Measurement Effects */}
      <div className="quantum-coherence" style={{ top: '45%', left: '30%' }} />
      <div className="quantum-measurement" style={{ top: '60%', right: '25%' }} />
      <div className="quantum-coherence" style={{ bottom: '25%', right: '30%' }} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="flex items-center justify-between px-6 py-6 md:px-12">
          <Link
            to={`/assignment/${assignment.slug}`}
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.4em] transition-colors hover:text-blue-300"
            style={{ color: 'rgba(100, 150, 255, 0.8)' }}
          >
            ← Back to Quantum States
          </Link>
          <span
            className="font-display text-xs uppercase tracking-[0.6em] text-white/80"
            style={{
              textShadow: '0 0 20px rgba(100, 150, 255, 0.8)',
            }}
          >
            {isAssignment2 ? "Event Horizon" : "Spacetime Fabric"}
          </span>
        </header>

        <main className="flex-1 px-6 pb-24 md:px-12">
          <section className="mx-auto flex w-full max-w-5xl flex-col gap-10 text-left">
            <motion.div
              className="panel-glass relative overflow-hidden p-8 md:p-12"
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.4)',
                borderColor: 'rgba(100, 150, 255, 0.2)',
                boxShadow: '0 0 40px rgba(100, 150, 255, 0.3)',
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5" />
              <div className="relative z-10 space-y-6">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <span className="font-display text-xs uppercase tracking-[0.6em] text-white/50">
                    {isAssignment2 ? "Black Hole Analysis" : "Wormhole Analysis"}
                  </span>
                  <span className="text-xs uppercase tracking-[0.4em]" style={{ color: 'rgba(100, 150, 255, 0.6)' }}>
                    {question.subQuestions.length} Singularity Points
                  </span>
                </div>
                <h1 className="font-display text-4xl text-white drop-shadow-2xl md:text-5xl">
                  {question.title}
                </h1>
                <p className="leading-relaxed" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
                  {question.summary}
                </p>
              </div>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2">
              {(() => {
                // Sort subquestions: Combined Analysis first, then others in original order
                const sortedSubQuestions = [...question.subQuestions].sort((a, b) => {
                  if (a.id === "2-2-combined") return -1;
                  if (b.id === "2-2-combined") return 1;
                  return 0;
                });
                
                return sortedSubQuestions.map((sub, idx) => {
                  const isCombined = sub.id === "2-2-combined";
                  // Get original index for Singularity number (exclude combined from count for others)
                  const originalIndex = question.subQuestions.findIndex(s => s.id === sub.id);
                  const singularityNumber = isCombined ? question.subQuestions.length : originalIndex + 1;
                  
                  return (
                <motion.article
                  key={sub.id}
                      className={`panel-glass relative overflow-hidden ${isCombined ? 'md:col-span-2 p-8 md:p-12' : 'p-6 md:p-8'}`}
                      style={{
                        backgroundColor: isCombined ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.3)',
                        borderColor: isCombined ? 'rgba(100, 150, 255, 0.4)' : 'rgba(100, 150, 255, 0.15)',
                        borderWidth: isCombined ? '2px' : '1px',
                        boxShadow: isCombined ? '0 0 40px rgba(100, 150, 255, 0.5), 0 0 80px rgba(100, 150, 255, 0.2)' : 'none',
                      }}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.35 }}
                  custom={0.15 + idx * 0.1}
                  variants={listVariants}
                >
                      <div 
                        className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10"
                        style={{
                          background: isCombined 
                            ? 'linear-gradient(135deg, rgba(100, 150, 255, 0.15) 0%, rgba(150, 100, 255, 0.1) 50%, rgba(100, 150, 255, 0.15) 100%)'
                            : undefined
                        }}
                      />
                      {isCombined && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" 
                          style={{ animationDuration: '3s' }}
                        />
                      )}
                      <div className={`relative z-10 flex h-full flex-col ${isCombined ? 'gap-6' : 'gap-4'}`}>
                        <div className={`flex items-center justify-between ${isCombined ? 'text-sm' : 'text-xs'} uppercase tracking-[0.4em]`} 
                          style={{ color: isCombined ? 'rgba(100, 150, 255, 1)' : 'rgba(100, 150, 255, 0.7)' }}>
                          <span className={isCombined ? 'font-bold text-lg' : ''}>{sub.label}</span>
                          <span className={isCombined ? 'font-semibold' : ''}>Singularity {singularityNumber}</span>
                        </div>
                        <p className={`${isCombined ? 'text-base md:text-lg' : 'text-sm'} leading-relaxed`} 
                          style={{ color: isCombined ? 'rgba(176, 196, 222, 1)' : 'rgba(176, 196, 222, 0.8)' }}>
                          {sub.description}
                        </p>
                        {isCombined && (
                          <div className="my-2 p-4 rounded-xl" 
                            style={{
                              backgroundColor: 'rgba(100, 150, 255, 0.1)',
                              border: '1px solid rgba(100, 150, 255, 0.3)',
                            }}>
                            <p className="text-sm font-semibold text-white mb-1">🌟 Complete Analysis</p>
                            <p className="text-xs" style={{ color: 'rgba(176, 196, 222, 0.9)' }}>
                              View all five parts (Coefficients, Companion Matrix, LU Roots, LU Solution, Newton-Raphson) in a single unified interface.
                            </p>
                    </div>
                        )}
                    <Link
                      to={`/assignment/${assignment.slug}/question/${question.id}/sub/${sub.id}`}
                          className={`button-cosmic mt-auto inline-flex w-full justify-center ${isCombined ? 'py-4 text-base font-bold' : ''}`}
                          style={{
                            backgroundColor: isCombined ? 'rgba(100, 150, 255, 0.2)' : 'rgba(0, 0, 0, 0.4)',
                            borderColor: isCombined ? 'rgba(100, 150, 255, 0.6)' : 'rgba(100, 150, 255, 0.3)',
                            borderWidth: isCombined ? '2px' : '1px',
                            boxShadow: isCombined ? '0 0 20px rgba(100, 150, 255, 0.6)' : 'none',
                          }}
                          onMouseEnter={(e) => {
                            if (isCombined) {
                              e.currentTarget.style.boxShadow = '0 0 30px rgba(100, 150, 255, 0.8)';
                              e.currentTarget.style.borderColor = 'rgba(100, 150, 255, 0.9)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (isCombined) {
                              e.currentTarget.style.boxShadow = '0 0 20px rgba(100, 150, 255, 0.6)';
                              e.currentTarget.style.borderColor = 'rgba(100, 150, 255, 0.6)';
                            }
                          }}
                        >
                          Cross Event Horizon
                    </Link>
                  </div>
                </motion.article>
                  );
                });
              })()}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

// SectionContent component for Assignment 3 Q2
function SectionContent({ sectionId, question, sub, accent }) {
  switch (sectionId) {
    case "problem":
      return (
        <div className="space-y-4 text-sm" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
          {sub && <div className="whitespace-pre-line">{sub.description}</div>}
          <p className="text-xs uppercase tracking-[0.35em]" style={{ color: 'rgba(100, 150, 255, 0.6)' }}>
            Quantum State: {question.summary}
          </p>
        </div>
      );
    case "explanation":
      if (sub && sub.explanation) {
        return (
          <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
            <div className="whitespace-pre-line">{sub.explanation}</div>
          </div>
        );
      }
      return (
        <div className="space-y-4 text-sm" style={{ color: 'rgba(176, 196, 222, 0.8)' }}>
          <p>
            This problem involves solving a transient heat conduction equation in a semi-infinite beam. 
            The solution process consists of three main phases:
          </p>
          <ol className="list-decimal list-inside space-y-2 ml-4">
            <li>
              <strong>Phase 1:</strong> State the governing PDE ∂T/∂τ = α ∂²T/∂X² with initial condition 
              T(X, τ&lt;0) = Ts and boundary conditions T(0, τ) = T0, T(∞, τ) = Ts.
            </li>
            <li>
              <strong>Phase 2:</strong> Introduce dimensionless variables u = (T − T0)/(Ts − T0), 
              x = X/L, t = τ·α/L² and derive the dimensionless PDE ∂u/∂t = ∂²u/∂x² with associated 
              initial/boundary conditions.
            </li>
            <li>
              <strong>Phase 3:</strong> With t = τ·α/L² and η = x/(2√t), transform the PDE to 
              f''(η) + 2η f'(η) = 0 (f(0) = 0, f(∞) = 1), solve it using Gauss–Legendre quadrature, 
              and compare the numerical profile with the analytical solution 
              T(X, τ) = T0 + (Ts − T0)·erf(X/(2√(τ·α))).
            </li>
          </ol>
          <p className="text-xs" style={{ color: 'rgba(100, 150, 255, 0.6)' }}>
            The numerical solution uses n-point Gauss–Legendre quadrature to compute the integral 
            representation of the error function, providing high accuracy for the heat conduction problem.
          </p>
        </div>
      );
    case "code":
      if (sub && sub.code) {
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
            The numerical solution employs Gauss–Legendre quadrature to compute the error function 
            integral. The key computational steps are:
          </p>
          <div className="rounded-2xl border p-4 font-mono text-xs" style={{
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            borderColor: 'rgba(100, 150, 255, 0.2)',
            color: '#87CEEB'
          }}>
            {`# Transient Heat Conduction - ODE Solution
# f''(η) + 2η f'(η) = 0, f(0) = 0, f(∞) = 1

import numpy as np
from scipy.special import erf
from numpy.polynomial.legendre import leggauss

def solve_numerical(eta_values, n=32):
    """
    Solve f(eta) = erf(eta) using n-point Gauss-Legendre quadrature.
    """
    # Get Gauss-Legendre nodes and weights
    nodes, weights = leggauss(n)
    
    # Map integration to [0, eta] for each eta value
    f_numerical = []
    for eta in eta_values:
        # Change of variables: s = (eta/2) * (x + 1), x in [-1, 1]
        s_matrix = (eta / 2.0) * (nodes + 1.0)
        integrand = np.exp(-s_matrix**2)
        integral = (eta / 2.0) * np.sum(weights * integrand)
        f_val = (2.0 / np.sqrt(np.pi)) * integral
        f_numerical.append(f_val)
    
    return np.array(f_numerical)

def solve_analytical(eta_values):
    """Analytical solution: f(eta) = erf(eta)"""
    return erf(eta_values)

# Compute errors
absolute_error = np.abs(f_numerical - f_analytical)
relative_error = np.abs((f_numerical - f_analytical) / f_analytical)`}
          </div>
        </div>
      );
    case "working":
      return <OdeSolutionTool accent={accent} />;
    default:
      return null;
  }
}
