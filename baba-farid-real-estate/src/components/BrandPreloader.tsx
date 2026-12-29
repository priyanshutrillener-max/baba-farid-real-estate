import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { BRAND } from '../data/properties';

interface BrandPreloaderProps {
  onComplete: () => void;
}

export function BrandPreloader({ onComplete }: BrandPreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const finishedRef = useRef(false);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setProgress(100);
    setVisible(false);
    window.setTimeout(onComplete, 480);
  };

  useEffect(() => {
    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(finish, 120);
      }
    };

    rafId = requestAnimationFrame(tick);

    // Hard fail-safe in case requestAnimationFrame is throttled on background tabs
    const safetyTimer = window.setTimeout(finish, 1500);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06090F]"
          aria-label="Loading Baba Farid Real Estate"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(21,59,114,0.22)_0%,rgba(8,11,16,0.96)_62%)]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            {/* Crest ring */}
            <div className="relative h-24 w-24 sm:h-28 sm:w-28">
              <div className="absolute inset-0 rounded-full border border-[#D7B56D]/25" />
              <motion.div
                className="absolute inset-0 rounded-full border-t border-[#D7B56D]"
                animate={{ rotate: 360 }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
              />
              <img
                src={BRAND.crestImage}
                alt="Baba Farid Real Estate Crest"
                className="h-full w-full rounded-full object-cover p-1.5 mix-blend-lighten"
              />
            </div>

            <p className="mt-6 font-serif text-3xl sm:text-4xl tracking-[0.22em] text-[#D7B56D]">
              BABA FARID
            </p>
            <p className="mt-1.5 text-[11px] uppercase tracking-[0.42em] text-[#F5F3EE]/70">
              Real Estate · Faridkot
            </p>

            {/* Progress bar */}
            <div className="mt-8 w-48 sm:w-60">
              <div className="h-[1px] w-full bg-[#F5F3EE]/12 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#B89146] via-[#D7B56D] to-[#F4ECCB] transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#F5F3EE]/45">
                <span>LOADING</span>
                <span>{String(progress).padStart(3, '0')}%</span>
              </div>
            </div>

            <button
              type="button"
              onClick={finish}
              className="mt-8 rounded-full border border-[#F5F3EE]/15 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F3EE]/55 transition-colors hover:border-[#D7B56D]/55 hover:text-[#D7B56D]"
            >
              Skip Intro
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
