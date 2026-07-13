import { motion } from "framer-motion";

export default function QuestionOrbit({
  index,
  title,
  summary,
  subQuestions = [],
  accent = "#4ADEDE",
}) {
  return (
    <motion.div
      className="panel-glass relative overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10" />
      <div className="relative z-10 p-6 md:p-8 space-y-6">
        <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <span
            className="font-display text-xs uppercase tracking-[0.6em] text-white/50"
          >
            Q{index + 1}
          </span>
          <span
            className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent md:w-1/2"
            aria-hidden
          />
        </header>

        <div className="space-y-4">
          <h3 className="font-display text-2xl text-white drop-shadow-xl">{title}</h3>
          <p className="text-white/70 leading-relaxed">{summary}</p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <div className="absolute inset-y-0 left-0 w-1" style={{ background: accent }} />
          <ul className="relative divide-y divide-white/5">
            {subQuestions.map((sub, idx) => (
              <li key={sub.id} className="flex flex-col gap-1 px-5 py-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-display text-xs uppercase tracking-[0.4em] text-white/60">
                    {sub.label}
                  </span>
                  <span className="text-white/80">{sub.description}</span>
                </div>
                <span className="text-xs uppercase tracking-[0.3em] text-white/40">
                  Orbit #{idx + 1}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

