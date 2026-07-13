import { motion } from "framer-motion";

export default function SectionButton({
  label,
  isActive,
  onClick,
  tagline,
  delay = 0,
}) {
  return (
    <motion.button
      className={`group relative overflow-hidden rounded-2xl border border-white/10 px-6 py-5 text-left transition-all duration-300 ${
        isActive ? "bg-white/15 shadow-aureole" : "bg-white/5 hover:bg-white/10"
      }`}
      onClick={onClick}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 1, 0.5, 1] }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-white/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative z-10 flex flex-col gap-2">
        <span className="font-display text-sm uppercase tracking-[0.5em] text-white/60">
          {label}
        </span>
        {tagline && <span className="text-xs text-white/50">{tagline}</span>}
        <span
          className={`h-0.5 w-12 origin-left transform transition-transform duration-500 ${
            isActive ? "scale-x-100 bg-white" : "scale-x-50 bg-white/30"
          }`}
        />
      </div>
    </motion.button>
  );
}

