import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, SkipForward, SkipBack, MessageCircle, Film } from 'lucide-react';
import { buildWhatsAppLink } from '../data/properties';

export interface VideoChapter {
  time: string;
  title: string;
  caption: string;
  image: string;
}

interface CinematicVideoModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  chapters: VideoChapter[];
}

export function CinematicVideoModal({ open, onClose, title, chapters }: CinematicVideoModalProps) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);

  const chapterDuration = 4500; // ms per chapter

  useEffect(() => {
    if (open) {
      setChapterIdx(0);
      setElapsed(0);
      setPlaying(true);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open || !playing) return;
    const tick = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 100 >= chapterDuration) {
          setChapterIdx((c) => (c + 1) % chapters.length);
          return 0;
        }
        return prev + 100;
      });
    }, 100);
    return () => window.clearInterval(tick);
  }, [open, playing, chapters.length]);

  const current = chapters[chapterIdx] || chapters[0];
  const overallProgress =
    ((chapterIdx * chapterDuration + elapsed) / (chapters.length * chapterDuration)) * 100;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="video-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#04070B]/95 p-3 sm:p-6 backdrop-blur-2xl"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} cinematic showcase`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-6xl overflow-hidden rounded-3xl border border-[#D7B56D]/30 bg-[#080B10] shadow-luxury-card"
          >
            {/* Header Bar */}
            <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between bg-gradient-to-b from-[#080B10]/90 to-transparent px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Film className="h-4 w-4 text-[#D7B56D]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5F3EE]">
                  {title} · Architectural Reel
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F3EE]/25 bg-[#080B10]/70 text-[#F5F3EE] hover:border-[#D7B56D] hover:text-[#D7B56D]"
                aria-label="Close video reel"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 16:9 Animated Cinematic Canvas */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#06090F]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${chapterIdx}-${current.image}`}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0.15, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1.1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.65 },
                    scale: { duration: 5.5, ease: 'linear' },
                  }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Subtle cinematic letterbox scrims */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B10] via-transparent to-[#080B10]/55" />

              {/* Chapter Caption */}
              <div className="absolute bottom-20 left-5 right-5 sm:bottom-24 sm:left-10 sm:right-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div className="max-w-xl">
                  <p className="font-mono text-[11px] tracking-[0.26em] text-[#D7B56D]">
                    CHAPTER 0{chapterIdx + 1} / 0{chapters.length} · {current.time}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl sm:text-4xl text-[#F5F3EE]">
                    {current.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#F5F3EE]/78">{current.caption}</p>
                </div>

                {chapterIdx === chapters.length - 1 && (
                  <a
                    href={buildWhatsAppLink(
                      `Hello Baba Farid Real Estate, I just watched the ${title} architectural reel and would like to enquire.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em]"
                  >
                    <MessageCircle className="h-4 w-4" /> Enquire Now
                  </a>
                )}
              </div>

              {/* Player Controls */}
              <div className="absolute bottom-0 inset-x-0 z-20 px-5 pb-4 sm:px-10 sm:pb-6">
                {/* Timeline progress bar */}
                <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-[#F5F3EE]/18">
                  <div
                    className="h-full bg-gradient-to-r from-[#B89146] via-[#D7B56D] to-[#F4ECCB] transition-all duration-100"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setChapterIdx((c) => (c - 1 + chapters.length) % chapters.length);
                        setElapsed(0);
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F3EE]/20 text-[#F5F3EE] hover:border-[#D7B56D]"
                      aria-label="Previous chapter"
                    >
                      <SkipBack className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D7B56D] text-[#080B10] transition-transform hover:scale-105"
                      aria-label={playing ? 'Pause reel' : 'Play reel'}
                    >
                      {playing ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4 ml-0.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setChapterIdx((c) => (c + 1) % chapters.length);
                        setElapsed(0);
                      }}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F3EE]/20 text-[#F5F3EE] hover:border-[#D7B56D]"
                      aria-label="Next chapter"
                    >
                      <SkipForward className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Chapter Selector Dots */}
                  <div className="hidden md:flex items-center gap-2">
                    {chapters.map((ch, idx) => (
                      <button
                        key={ch.title}
                        type="button"
                        onClick={() => {
                          setChapterIdx(idx);
                          setElapsed(0);
                        }}
                        className={`rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-[0.14em] transition-colors ${
                          idx === chapterIdx
                            ? 'bg-[#D7B56D] text-[#080B10] font-semibold'
                            : 'border border-[#F5F3EE]/16 text-[#F5F3EE]/65 hover:border-[#D7B56D]/50'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
