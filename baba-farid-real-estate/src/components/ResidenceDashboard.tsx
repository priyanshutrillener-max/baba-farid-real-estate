import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Layers,
  Eye,
  Play,
  Pause,
  Info,
  Sparkles,
  MessageCircle,
  ChevronUp,
  ChevronDown,
  Menu,
} from 'lucide-react';
import { RESIDENCE_WAYPOINTS, STACK_LEVELS, buildWhatsAppLink } from '../data/properties';
import { FloorRoom } from '../types/property';

type DashboardMode = 'interior' | 'cutaway' | 'stacking';

export function ResidenceDashboard() {
  const [mode, setMode] = useState<DashboardMode>('interior');
  const [activeWaypointIdx, setActiveWaypointIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [showHotspots, setShowHotspots] = useState(true);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Stacking plan state (Drampek pure CSS 3D stacking floor explorer)
  const [selectedLevelIdx, setSelectedLevelIdx] = useState(1); // Level 03 Duplex Living
  const [hoveredLevelIdx, setHoveredLevelIdx] = useState<number | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<FloorRoom>(STACK_LEVELS[1].rooms[0]);

  const activeWaypoint = RESIDENCE_WAYPOINTS[activeWaypointIdx];
  const activeLevel = STACK_LEVELS[selectedLevelIdx];
  const progressPct = ((activeWaypointIdx + 1) / RESIDENCE_WAYPOINTS.length) * 100;

  useEffect(() => {
    setActiveHotspotId(null);
  }, [activeWaypointIdx]);

  useEffect(() => {
    setSelectedRoom(activeLevel.rooms[0]);
  }, [activeLevel]);

  useEffect(() => {
    if (!autoPlay || mode !== 'interior') return;
    const id = window.setInterval(() => {
      setActiveWaypointIdx((prev) => (prev + 1) % RESIDENCE_WAYPOINTS.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [autoPlay, mode]);

  const stepWaypoint = (dir: -1 | 1) => {
    setAutoPlay(false);
    setActiveWaypointIdx(
      (prev) => (prev + dir + RESIDENCE_WAYPOINTS.length) % RESIDENCE_WAYPOINTS.length
    );
  };

  return (
    <section
      id="inside-residence-dashboard"
      className="relative bg-[#080B10] py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#D7B56D]">
              Interactive Spatial Dashboard · Demo Experience
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] text-[#F5F3EE]">
              Inside the <span className="italic text-[#D7B56D]">Residence</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#F5F3EE]/62">
              Navigate room-by-room through our architectural camera tour, slice open the
              4-level cross-section, or separate floors in our interactive 3D stacking plan.
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['interior', 'Interior Tour', Eye],
                ['cutaway', '3D Cutaway', Compass],
                ['stacking', '3D Stacking Plan', Layers],
              ] as [DashboardMode, string, typeof Eye][]
            ).map(([id, label, Icon]) => {
              const active = mode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMode(id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium tracking-[0.08em] transition-all ${
                    active
                      ? 'border-[#D7B56D] bg-gold-gradient text-[#080B10] font-semibold'
                      : 'border-[#F5F3EE]/14 bg-[#0D131C] text-[#F5F3EE]/78 hover:border-[#D7B56D]/50 hover:text-[#F5F3EE]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* DRAMPEK-INSPIRED DARK-FRAMED INTERACTIVE DASHBOARD */}
        <div className="relative overflow-hidden rounded-[26px] border border-[#D7B56D]/26 bg-[#0B1018] shadow-[0_32px_90px_rgba(0,0,0,0.72)]">
          {/* Thin Champagne Gold Top Progress Line (Signature Drampek detail) */}
          <div className="relative z-30 h-[2.5px] w-full bg-[#F5F3EE]/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[#B89146] via-[#D7B56D] to-[#F4ECCB]"
              animate={{
                width:
                  mode === 'interior'
                    ? `${progressPct}%`
                    : mode === 'cutaway'
                    ? `${((STACK_LEVELS.length - selectedLevelIdx) / STACK_LEVELS.length) * 100}%`
                    : `${((STACK_LEVELS.length - selectedLevelIdx) / STACK_LEVELS.length) * 100}%`,
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Floating Top-Center Glassmorphic Circular Menu Button (Drampek Signature — Interior Mode Only) */}
          {mode === 'interior' && (
            <div className="pointer-events-none absolute top-4 sm:top-5 left-1/2 z-30 -translate-x-1/2 flex flex-col items-center">
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                className="pointer-events-auto flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#F5F3EE]/25 bg-[#0A111B]/58 text-[#F5F3EE] backdrop-blur-xl transition-all hover:border-[#D7B56D] hover:scale-105"
                aria-label="Toggle dashboard view switcher"
              >
                <Menu className="h-4 w-4" />
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    className="pointer-events-auto mt-2.5 flex items-center gap-1 rounded-full border border-[#D7B56D]/30 bg-[#071426]/92 p-1.5 backdrop-blur-xl shadow-luxury-card"
                  >
                    {(
                      [
                        ['interior', 'Tour'],
                        ['cutaway', 'Section'],
                        ['stacking', 'Stacking'],
                      ] as [DashboardMode, string][]
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setMode(id);
                          setMenuOpen(false);
                        }}
                        className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-colors ${
                          mode === id
                            ? 'bg-[#D7B56D] text-[#080B10]'
                            : 'text-[#F5F3EE]/78 hover:text-[#D7B56D]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* MODE 1: DRAMPEK INSIDE-THE-APARTMENT VIEWPORT */}
          {mode === 'interior' && (
            <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9] min-h-[500px] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWaypoint.id}
                  initial={{ opacity: 0, scale: 1.045 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={activeWaypoint.image}
                    alt={activeWaypoint.title}
                    className={`h-full w-full object-cover ${
                      autoPlay ? 'animate-ken-burns' : ''
                    }`}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Dark Blue-Slate Left & Bottom Scrim for High-Contrast Editorial Text */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#07101E]/95 via-[#071426]/42 to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 left-0 w-3/4 bg-gradient-to-r from-[#07101E]/85 via-[#071426]/32 to-transparent" />

              {/* Interactive Architectural Hotspot Pins */}
              {showHotspots &&
                activeWaypoint.hotspots.map((hs) => {
                  const open = activeHotspotId === hs.id;
                  return (
                    <div
                      key={hs.id}
                      className="absolute z-20 -translate-x-1/2 -translate-y-1/2 hidden sm:block"
                      style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveHotspotId(open ? null : hs.id)}
                        className="group relative flex h-8 w-8 items-center justify-center rounded-full border border-[#F4ECCB]/70 bg-[#071426]/65 text-[#F4ECCB] backdrop-blur-md transition-transform hover:scale-110"
                        aria-label={hs.title}
                      >
                        <span className="absolute inset-0 rounded-full border border-[#D7B56D]/60 animate-ping opacity-45" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#D7B56D]" />
                      </button>

                      <AnimatePresence>
                        {open && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.95 }}
                            className="absolute left-1/2 bottom-11 w-60 -translate-x-1/2 rounded-2xl border border-[#D7B56D]/45 bg-[#071426]/92 p-3.5 text-left backdrop-blur-xl shadow-luxury-card"
                          >
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D7B56D]">
                              {hs.title}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#F5F3EE]/82">
                              {hs.detail}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

              {/* Bottom-Left Drampek Editorial Info Panel */}
              <div className="absolute bottom-5 left-5 right-14 sm:bottom-10 sm:left-10 sm:right-auto z-20 max-w-md">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWaypoint.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-mono text-xs tracking-[0.18em] text-[#F5F3EE]/78">
                      {activeWaypoint.index}{' '}
                      <span className="text-[#F5F3EE]/35">
                        / {String(RESIDENCE_WAYPOINTS.length).padStart(2, '0')}
                      </span>
                    </p>
                    <p className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#D7B56D]">
                      {activeWaypoint.code}
                    </p>
                    <h3 className="mt-2 font-sans text-2xl sm:text-4xl font-semibold tracking-tight text-[#F5F3EE] leading-tight">
                      {activeWaypoint.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#F5F3EE]/76">
                      {activeWaypoint.subtitle}
                    </p>

                    {/* Warm Champagne Cream Area Badge (Exact Drampek Signature!) */}
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-[#F4ECCB] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#080B10] shadow-md">
                        {activeWaypoint.areaSqM}
                      </span>
                      <span className="inline-flex items-center rounded-full border border-[#F5F3EE]/22 bg-[#071426]/68 px-3 py-1.5 font-mono text-[11px] text-[#F5F3EE]/88 backdrop-blur-md">
                        {activeWaypoint.areaGajj} · {activeWaypoint.areaSqFt}
                      </span>
                    </div>

                    {/* Finishes micro-chips */}
                    <div className="mt-3 hidden sm:flex flex-wrap gap-1.5">
                      {activeWaypoint.finishes.map((finish) => (
                        <span
                          key={finish}
                          className="rounded-full border border-[#F5F3EE]/14 bg-[#080B10]/55 px-2.5 py-1 text-[10px] tracking-[0.06em] text-[#F5F3EE]/72 backdrop-blur-md"
                        >
                          {finish}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Far Bottom-Left Interactive Controls */}
                <div className="mt-5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAutoPlay((v) => !v)}
                    className="relative flex h-9 items-center gap-2 rounded-full border border-[#F5F3EE]/22 bg-[#071426]/72 px-3.5 text-[11px] font-medium text-[#F5F3EE] backdrop-blur-md transition-colors hover:border-[#D7B56D]"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        autoPlay ? 'bg-[#D7B56D] animate-pulse' : 'bg-[#F5F3EE]/35'
                      }`}
                    />
                    {autoPlay ? (
                      <>
                        <Pause className="h-3 w-3" /> Pause Tour
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3" /> Auto Tour
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowHotspots((v) => !v)}
                    className={`hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[11px] backdrop-blur-md transition-colors ${
                      showHotspots
                        ? 'border-[#D7B56D]/55 bg-[#D7B56D]/16 text-[#F4ECCB]'
                        : 'border-[#F5F3EE]/20 bg-[#071426]/65 text-[#F5F3EE]/70'
                    }`}
                  >
                    <Info className="h-3 w-3" />
                    Pins {showHotspots ? 'On' : 'Off'}
                  </button>
                  <button
                    type="button"
                    onClick={() => stepWaypoint(-1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F3EE]/20 bg-[#071426]/65 text-[#F5F3EE] backdrop-blur-md hover:border-[#D7B56D]"
                    aria-label="Previous room"
                  >
                    <ChevronUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepWaypoint(1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F3EE]/20 bg-[#071426]/65 text-[#F5F3EE] backdrop-blur-md hover:border-[#D7B56D]"
                    aria-label="Next room"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right-Edge Vertical Waypoint Stepper Rail (Exact Drampek Signature!) */}
              <div className="absolute right-3 sm:right-6 top-1/2 z-20 -translate-y-1/2 flex flex-col items-end">
                <div className="relative flex flex-col items-center gap-5 py-2">
                  {/* Connecting vertical axis line */}
                  <div className="pointer-events-none absolute top-4 bottom-4 w-px bg-[#F5F3EE]/22" />
                  {RESIDENCE_WAYPOINTS.map((wp, idx) => {
                    const active = idx === activeWaypointIdx;
                    return (
                      <button
                        key={wp.id}
                        type="button"
                        onClick={() => {
                          setAutoPlay(false);
                          setActiveWaypointIdx(idx);
                        }}
                        className="group relative flex items-center justify-center p-1 focus:outline-none"
                        aria-label={`View ${wp.shortLabel}`}
                      >
                        {/* Floating Tooltip Pill on Left */}
                        <span
                          className={`pointer-events-none absolute right-7 whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-xl transition-all duration-300 hidden sm:inline-flex ${
                            active
                              ? 'border-[#D7B56D]/55 bg-[#071426]/86 text-[#F5F3EE] opacity-100 translate-x-0'
                              : 'border-[#F5F3EE]/12 bg-[#071426]/75 text-[#F5F3EE]/70 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                          }`}
                        >
                          {wp.shortLabel}
                        </span>
                        {/* Glowing Dot */}
                        <span
                          className={`relative z-10 block rounded-full transition-all duration-300 ${
                            active
                              ? 'h-3.5 w-3.5 bg-[#D7B56D] shadow-[0_0_16px_#D7B56D]'
                              : 'h-2 w-2 bg-[#F5F3EE]/45 group-hover:bg-[#D7B56D]/80 group-hover:scale-125'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Subtle Top-Left Demo Pill */}
              <div className="absolute top-5 left-5 z-20 hidden sm:flex items-center gap-2 rounded-full border border-[#F5F3EE]/14 bg-[#071426]/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F3EE]/72 backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-[#D7B56D]" /> Demo Spatial Walkthrough
              </div>
            </div>
          )}

          {/* MODE 2: INTERACTIVE 4-LEVEL ARCHITECTURAL CUTAWAY */}
          {mode === 'cutaway' && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative lg:col-span-8 aspect-[16/10] sm:aspect-[16/9] min-h-[380px] bg-[#071426] overflow-hidden">
                <img
                  src="./images/architectural-cutaway.jpg"
                  alt="4-level architectural cross-section cutaway"
                  className="h-full w-full object-cover"
                />
                {/* Interactive horizontal floor highlight bands */}
                <div className="absolute inset-x-[14%] sm:inset-x-[20%] top-[14%] bottom-[12%] flex flex-col">
                  {STACK_LEVELS.map((lvl, idx) => {
                    const active = idx === selectedLevelIdx;
                    return (
                      <button
                        key={lvl.id}
                        type="button"
                        onClick={() => setSelectedLevelIdx(idx)}
                        className={`group relative flex-1 border transition-all duration-300 text-left ${
                          active
                            ? 'border-[#D7B56D] bg-[#D7B56D]/14 shadow-[inset_0_0_30px_rgba(215,181,109,0.22)]'
                            : 'border-transparent hover:border-[#F4ECCB]/45 hover:bg-[#071426]/20'
                        }`}
                      >
                        <span
                          className={`absolute -left-2 sm:-left-16 top-1/2 -translate-y-1/2 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold backdrop-blur-md transition-all ${
                            active
                              ? 'border-[#D7B56D] bg-[#D7B56D] text-[#080B10]'
                              : 'border-[#F5F3EE]/22 bg-[#071426]/80 text-[#F5F3EE]/80 opacity-85 group-hover:opacity-100'
                          }`}
                        >
                          L{lvl.levelNumber}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#D7B56D]/18 bg-[#080D15] p-6 sm:p-8">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#D7B56D]">
                    Level {activeLevel.levelNumber} · Cross-Section Focus
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-[#F5F3EE]">{activeLevel.name}</h3>
                  <p className="mt-2 text-sm text-[#F5F3EE]/65 leading-relaxed">
                    {activeLevel.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#F4ECCB] px-3 py-1 font-mono text-xs font-semibold text-[#080B10]">
                      {activeLevel.areaSqFt}
                    </span>
                    <span className="rounded-full border border-[#D7B56D]/35 px-3 py-1 font-mono text-xs text-[#D7B56D]">
                      {activeLevel.areaGajj}
                    </span>
                  </div>

                  <div className="mt-6 space-y-2.5">
                    {activeLevel.rooms.map((room) => (
                      <div
                        key={room.id}
                        className="flex items-center justify-between rounded-xl border border-[#F5F3EE]/10 bg-[#0D131C] px-3.5 py-2.5"
                      >
                        <div>
                          <p className="text-xs font-medium text-[#F5F3EE]">
                            <span className="mr-2 font-mono text-[#D7B56D]">{room.code}</span>
                            {room.name}
                          </p>
                          <p className="text-[11px] text-[#F5F3EE]/50 mt-0.5">{room.areaSqM} m²</p>
                        </div>
                        <span className="font-mono text-xs text-[#F4ECCB]">
                          {room.areaSqFt} sq.ft
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={buildWhatsAppLink(
                    `Hello Baba Farid Real Estate, I would like details similar to Level ${activeLevel.levelNumber}: ${activeLevel.name} (Demo Concept).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-6 flex items-center justify-center gap-2 rounded-full py-3 text-xs font-semibold uppercase tracking-[0.18em]"
                >
                  <MessageCircle className="h-4 w-4" /> Enquire About This Tier
                </a>
              </div>
            </div>
          )}

          {/* MODE 3: DRAMPEK-INSPIRED PURE CSS 3D STACKING PLAN */}
          {mode === 'stacking' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
              {/* Left: Isometric Exploded 3D Floor Stack */}
              <div className="relative lg:col-span-6 flex flex-col items-center justify-between bg-[radial-gradient(circle_at_50%_40%,#13294A_0%,#071426_60%,#080B10_100%)] px-6 py-7 sm:p-10 min-h-[480px] overflow-hidden">
                <p className="w-full text-left font-mono text-[10px] uppercase tracking-[0.26em] text-[#D7B56D] z-10">
                  Pure CSS 3D Stacking Plan · Hover / Click Levels
                </p>

                <div className="stack-perspective mt-16 mb-2 sm:my-10 flex h-[270px] sm:h-[310px] w-full max-w-[340px] items-center justify-center scale-[0.78] sm:scale-100">
                  <div
                    className="stack-preserve-3d relative h-[220px] w-[260px]"
                    style={{ transform: 'rotateX(58deg) rotateZ(-36deg)' }}
                  >
                    {STACK_LEVELS.map((lvl, idx) => {
                      const active = idx === selectedLevelIdx;
                      const hovered = idx === hoveredLevelIdx;
                      // Explode floors gracefully when hovered or below/above selected
                      let zOffset = lvl.elevationY * 54;
                      if (idx < selectedLevelIdx) zOffset += 38;
                      if (hovered) zOffset += 12;

                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onMouseEnter={() => setHoveredLevelIdx(idx)}
                          onMouseLeave={() => setHoveredLevelIdx(null)}
                          onClick={() => setSelectedLevelIdx(idx)}
                          style={{
                            transform: `translateZ(${zOffset}px)`,
                          }}
                          className={`absolute inset-0 rounded-xl border-2 p-4 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            active
                              ? 'border-[#D7B56D] bg-[#D7B56D]/28 shadow-[0_0_40px_rgba(215,181,109,0.42)]'
                              : hovered
                              ? 'border-[#F4ECCB]/70 bg-[#153B72]/55'
                              : 'border-[#F5F3EE]/24 bg-[#0D1A2E]/78'
                          }`}
                        >
                          <div className="flex h-full flex-col justify-between">
                            <div className="flex items-start justify-between">
                              <span className="font-mono text-lg font-bold text-[#F5F3EE]">
                                L{lvl.levelNumber}
                              </span>
                              <span className="rounded-full bg-[#080B10]/70 px-2 py-0.5 font-mono text-[9px] text-[#F4ECCB]">
                                {lvl.areaGajj}
                              </span>
                            </div>
                            {/* Mini architectural partition lines */}
                            <div className="grid grid-cols-3 gap-1.5 opacity-60">
                              <div className="col-span-2 h-10 rounded border border-[#F5F3EE]/40" />
                              <div className="h-10 rounded border border-[#F5F3EE]/40" />
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick level selector pills */}
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {STACK_LEVELS.map((lvl, idx) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setSelectedLevelIdx(idx)}
                      className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-all ${
                        idx === selectedLevelIdx
                          ? 'border-[#D7B56D] bg-[#D7B56D] text-[#080B10] font-semibold'
                          : 'border-[#F5F3EE]/16 bg-[#080B10]/60 text-[#F5F3EE]/72 hover:border-[#D7B56D]/50'
                      }`}
                    >
                      Level {lvl.levelNumber}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Architectural Floor Plan SVG Blueprint & Room Inspector */}
              <div className="lg:col-span-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#D7B56D]/18 bg-[#080D15] p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#D7B56D]">
                      Level {activeLevel.levelNumber} · {activeLevel.status}
                    </span>
                    <span className="rounded-full bg-[#F4ECCB] px-3 py-1 font-mono text-[11px] font-semibold text-[#080B10]">
                      {activeLevel.areaSqFt} · {activeLevel.areaGajj}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-3xl text-[#F5F3EE]">{activeLevel.name}</h3>
                  <p className="mt-1 text-xs text-[#F5F3EE]/55">{activeLevel.samplePrice}</p>

                  {/* Interactive Architectural Blueprint Canvas */}
                  <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#D7B56D]/25 bg-[#071426] p-3">
                    {/* Subtle blueprint grid */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, #31568B 1px, transparent 1px), linear-gradient(to bottom, #31568B 1px, transparent 1px)',
                        backgroundSize: '24px 24px',
                      }}
                    />
                    <div className="relative h-full w-full">
                      {activeLevel.rooms.map((room) => {
                        const isSel = selectedRoom.id === room.id;
                        return (
                          <button
                            key={room.id}
                            type="button"
                            onClick={() => setSelectedRoom(room)}
                            style={{
                              left: `${room.x}%`,
                              top: `${room.y}%`,
                              width: `${room.w}%`,
                              height: `${room.h}%`,
                            }}
                            className={`absolute flex flex-col items-start justify-between rounded-xl border p-2.5 sm:p-3 text-left transition-all duration-300 ${
                              isSel
                                ? 'border-[#D7B56D] bg-[#D7B56D]/22 shadow-[0_0_24px_rgba(215,181,109,0.28)]'
                                : 'border-[#F5F3EE]/26 bg-[#0E1E36]/72 hover:border-[#D7B56D]/60'
                            }`}
                          >
                            <span className="font-mono text-[10px] font-semibold text-[#D7B56D]">
                              {room.code}
                            </span>
                            <div>
                              <p className="text-[11px] sm:text-xs font-medium text-[#F5F3EE] leading-tight">
                                {room.name}
                              </p>
                              <p className="font-mono text-[10px] text-[#F4ECCB]/85 mt-0.5">
                                {room.areaSqM} m²
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Selected Room Spec Card */}
                  <div className="mt-4 rounded-2xl border border-[#F5F3EE]/12 bg-[#0D131C] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D7B56D]">
                          Zone {selectedRoom.code} · Selected Space
                        </p>
                        <p className="mt-1 text-base font-medium text-[#F5F3EE]">
                          {selectedRoom.name}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#D7B56D]/35 bg-[#D7B56D]/12 px-3 py-1 font-mono text-[11px] text-[#F4ECCB]">
                        {selectedRoom.areaSqFt} sq. ft.
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#F5F3EE]/68">
                      {selectedRoom.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppLink(
                      `Hello Baba Farid Real Estate, I inspected Level ${activeLevel.levelNumber} (${activeLevel.name}) in the interactive stacking plan and would like live options.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-xs font-semibold uppercase tracking-[0.18em]"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp Enquiry
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
