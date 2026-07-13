import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import BlackHole from "../components/BlackHole.jsx";
import Wormhole from "../components/Wormhole.jsx";
import InterstellarField from "../components/InterstellarField.jsx";
import GravitationalWaves from "../components/GravitationalWaves.jsx";
import SpacetimeDistortion from "../components/SpacetimeDistortion.jsx";
import QuantumMechanicsField from "../components/QuantumMechanicsField.jsx";
import InfoPanel from "../components/InfoPanel.jsx";

const heroVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

const badgeVariants = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.3 } },
};

const buttonVariants = {
  initial: { opacity: 0, y: 40 },
  animate: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
  hover: {
    scale: 1.05,
    rotate: 0.5,
    boxShadow: "0 0 35px rgba(100, 150, 255, 0.65)",
  },
  tap: {
    scale: 0.92,
    rotate: -1,
    boxShadow: "0 0 0 rgba(0,0,0,0)",
  },
};

const infoCards = [
  {
    title: "Quantum Computation",
    description:
      "Harness the power of quantum algorithms to solve complex numerical problems across multiple dimensions of spacetime.",
    delay: 0.9,
  },
  {
    title: "Interstellar Algorithms",
    description:
      "Navigate through wormholes of computational complexity with adaptive algorithms that bend to your problem's geometry.",
    delay: 1.1,
  },
  {
    title: "Gravitational Precision",
    description:
      "Achieve black hole-level precision with algorithms that account for relativistic effects in numerical computation.",
    delay: 1.3,
  },
];

export default function Home() {
  return (
    <div className="interstellar-bg">
      {/* Interstellar Field Background */}
      <InterstellarField density={1.5} />

      {/* Gravitational Waves */}
      <GravitationalWaves intensity={0.8} speed={0.8} />

      {/* Spacetime Distortion */}
      <SpacetimeDistortion intensity={0.6} />

      {/* Cosmic Dust */}
      <div className="cosmic-dust" />

      {/* Nebula Clouds */}
      <div className="nebula-cloud" />
      <div className="nebula-cloud" />
      <div className="nebula-cloud" />

      {/* Quantum Foam */}
      <div className="quantum-foam" />

      {/* Quantum Mechanics Field - Electron Orbitals, Wave Functions */}
      <QuantumMechanicsField intensity={0.5} speed={0.8} />

      {/* Quantum Field Fluctuations */}
      <div className="quantum-field" />

      {/* Electron Orbitals */}
      <div className="electron-orbital electron-orbital-s" />
      <div className="electron-orbital electron-orbital-p" />
      <div className="electron-orbital electron-orbital-s" />

      {/* Quantum Wave Functions */}
      <div className="quantum-wave" />
      <div className="quantum-wave" />
      <div className="quantum-wave" />

      {/* Quantum Interference Pattern */}
      <div className="quantum-interference" />

      {/* Quantum Tunneling Effects */}
      <div className="quantum-tunnel" />
      <div className="quantum-tunnel" />
      <div className="quantum-tunnel" />

      {/* Particle-Wave Duality Indicators */}
      <div className="quantum-duality" />
      <div className="quantum-duality" />

      {/* Heisenberg Uncertainty Clouds */}
      <div className="uncertainty-cloud" />
      <div className="uncertainty-cloud" />

      {/* Quantum Entanglement Links */}
      <div className="entanglement-link" />
      <div className="entanglement-link" />

      {/* Gargantua Black Hole */}
      <BlackHole
        size={350}
        className="absolute top-1/4 left-1/4 z-0"
        intensity={0.7}
      />

      {/* Wormhole */}
      <Wormhole
        size={250}
        className="absolute bottom-1/4 right-1/4 z-0"
        intensity={0.6}
      />

      {/* Hawking Radiation */}
      <div className="hawking-radiation" />
      <div className="hawking-radiation" />
      <div className="hawking-radiation" />

      {/* Gravitational Lensing */}
      <div className="gravitational-lens" />
      <div className="gravitational-lens" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="flex items-center justify-between px-6 py-6 md:px-12">
          <motion.span
            className="font-display text-sm uppercase tracking-[0.6em] text-white/80"
            style={{
              textShadow: '0 0 20px rgba(100, 150, 255, 0.8)',
              background: 'linear-gradient(135deg, #ffffff, #6495ed, #9370db)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            variants={badgeVariants}
            initial="initial"
            animate="animate"
          >
            Interstellar Numerical Methods
          </motion.span>
          <motion.a
            href="#missions"
            className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.4em] uppercase transition-colors hover:text-blue-300"
            style={{ color: 'rgba(100, 150, 255, 0.8)' }}
            whileHover={{ scale: 1.05 }}
          >
            Explore Missions →
          </motion.a>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center px-6 pb-20 text-center md:px-12">
          <motion.div
            className="flex flex-col items-center gap-8"
            initial="hidden"
            animate="visible"
          >
            <motion.div
              className="rounded-full border backdrop-blur-md px-6 py-2 text-xs uppercase tracking-[0.5em]"
              style={{
                borderColor: 'rgba(100, 150, 255, 0.3)',
                color: 'rgba(100, 150, 255, 0.9)',
                background: 'rgba(0, 0, 0, 0.3)',
                boxShadow: '0 0 30px rgba(100, 150, 255, 0.3)',
              }}
              custom={0.1}
              variants={heroVariants}
            >
              Interstellar Computation
            </motion.div>

            <motion.h1
              className="max-w-4xl font-display text-3xl leading-tight text-white drop-shadow-2xl md:text-6xl"
              custom={0.3}
              variants={heroVariants}
            >
              Numerical Methods
              <span
                className="block"
                style={{
                  background: 'linear-gradient(135deg, #6495ed, #9370db, #ff6b9d)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: '0 0 40px rgba(100, 150, 255, 0.6)',
                }}
              >
                Beyond Black Holes
              </span>
            </motion.h1>

            <motion.p
              className="max-w-2xl text-base md:text-lg"
              style={{ color: 'rgba(176, 196, 222, 0.8)' }}
              custom={0.5}
              variants={heroVariants}
            >
              Journey through the fabric of spacetime with algorithms that bend reality.
              Solve numerical mysteries across event horizons and quantum singularities.
            </motion.p>

            <motion.div
              className="mt-6 flex flex-col gap-4 md:flex-row"
              initial="initial"
              animate="animate"
              id="missions"
            >
              <motion.div
                variants={buttonVariants}
                custom={0.7}
                whileHover="hover"
                whileTap="tap"
              >
                <Link
                  to="/assignment/assignment2"
                  className="button-cosmic group"
                  style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.4)',
                    borderColor: 'rgba(100, 150, 255, 0.4)',
                  }}
                >
                  <span className="relative z-10 flex items-center gap-3 text-sm md:text-base text-white">
                    <span
                      className="h-2 w-2 rounded-full animate-pulse"
                      style={{
                        backgroundColor: '#1E41FF',
                        boxShadow: '0 0 15px #1E41FF',
                      }}
                    />
                    Assignment 2
                    <span className="text-xs tracking-[0.4em]" style={{ color: 'rgba(176, 196, 222, 0.6)' }}>
                      Black Hole Physics
                    </span>
                  </span>
                </Link>
              </motion.div>

              <motion.div
                variants={buttonVariants}
                custom={0.85}
                whileHover="hover"
                whileTap="tap"
              >
                <Link to="/assignment/assignment3" className="button-cosmic group">
                  <span className="relative z-10 flex items-center gap-3 text-sm md:text-base text-white">
                    <span
                      className="h-2 w-2 rounded-full animate-pulse"
                      style={{
                        backgroundColor: '#DC0000',
                        boxShadow: '0 0 15px #DC0000',
                      }}
                    />
                    Assignment 3
                    <span className="text-xs tracking-[0.4em]" style={{ color: 'rgba(176, 196, 222, 0.6)' }}>
                      Wormhole Dynamics
                    </span>
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </main>

        <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 pb-24 md:px-12">
          <motion.h2
            className="text-left font-display text-lg uppercase tracking-[0.5em]"
            style={{ color: 'rgba(100, 150, 255, 0.5)' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            custom={0.4}
            variants={heroVariants}
          >
            Quantum Capabilities
          </motion.h2>
          <div className="grid gap-6 md:grid-cols-3">
            {infoCards.map((card) => (
              <InfoPanel
                key={card.title}
                title={card.title}
                description={card.description}
                delay={card.delay}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
