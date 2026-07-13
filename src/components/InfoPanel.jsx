import { motion } from "framer-motion";

const defaultVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.25, 1, 0.5, 1] },
  }),
};

export default function InfoPanel({
  title,
  eyebrow,
  description,
  children,
  delay = 0,
  variants = defaultVariants,
  className = "",
}) {
  return (
    <motion.article
      className={`panel-glass relative overflow-hidden p-6 md:p-8 ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      custom={delay}
      variants={variants}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10" />
      <div className="relative z-10 space-y-3">
        {eyebrow && (
          <p className="font-display text-xs uppercase tracking-[0.5em] text-white/50">
            {eyebrow}
          </p>
        )}
        {title && (
          <h3 className="font-display text-xl text-white drop-shadow-lg">{title}</h3>
        )}
        {description && (
          <p className="text-sm text-white/70 leading-relaxed">{description}</p>
        )}
        {children}
      </div>
    </motion.article>
  );
}

