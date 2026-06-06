import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";

export default function Loader({ onFinish }) {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const totalDuration = 900;
    let frame;

    const tick = (now) => {
      const ratio = Math.min((now - start) / totalDuration, 1);
      setProgress(Math.round(ratio * 100));
      if (ratio < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        // Le contenu s'affiche dès la fin de la barre : son fondu d'entrée
        // se superpose au fondu de sortie du loader (transition perçue plus rapide).
        onFinish?.();
        setVisible(false);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-wood-950"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-3"
          >
            <span className="font-display text-4xl sm:text-5xl tracking-[0.2em] text-gradient-amber">
              ALIA
            </span>
            <span className="text-xs sm:text-sm uppercase tracking-[0.4em] text-opal-200/70">
              {t.loader.tagline}
            </span>
          </motion.div>

          <div className="w-56 sm:w-72">
            <div className="h-px w-full overflow-hidden bg-wood-800">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-400 via-amber-300 to-opal-300"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
            <div className="mt-3 flex justify-between text-[11px] uppercase tracking-[0.3em] text-wood-400">
              <span>Djibouti</span>
              <span>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
