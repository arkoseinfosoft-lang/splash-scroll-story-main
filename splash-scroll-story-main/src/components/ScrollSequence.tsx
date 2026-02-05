import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

interface ScrollPhase {
  id: string;
  startProgress: number;
  endProgress: number;
}

const phases: ScrollPhase[] = [
  { id: 'hero', startProgress: 0, endProgress: 0.3 },
  { id: 'purity', startProgress: 0.3, endProgress: 0.6 },
  { id: 'product', startProgress: 0.6, endProgress: 1 },
];

const ScrollSequence = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [currentPhaseId, setCurrentPhaseId] = useState('hero');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Control video playback based on scroll
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (videoRef.current && isVideoReady) {
      const duration = videoRef.current.duration;
      if (!isNaN(duration)) {
        videoRef.current.currentTime = latest * duration;
      }
    }

    // Determine current phase
    for (const phase of phases) {
      if (latest >= phase.startProgress && latest < phase.endProgress) {
        setCurrentPhaseId(phase.id);
        break;
      }
    }
    if (latest >= 0.95) {
      setCurrentPhaseId('product');
    }
  });

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      
      const handleLoaded = () => {
        setIsVideoReady(true);
      };

      video.addEventListener('loadedmetadata', handleLoaded);
      return () => video.removeEventListener('loadedmetadata', handleLoaded);
    }
  }, []);

  // Transform values for each phase
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12, 0.22, 0.32], [0, 1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.12, 0.28], [40, 0, -30]);
  const heroScale = useTransform(scrollYProgress, [0, 0.12, 0.28], [0.95, 1, 1.02]);

  const purityOpacity = useTransform(scrollYProgress, [0.25, 0.35, 0.5, 0.58], [0, 1, 1, 0]);
  const purityY = useTransform(scrollYProgress, [0.25, 0.35, 0.55], [40, 0, -30]);
  const purityScale = useTransform(scrollYProgress, [0.25, 0.35, 0.55], [0.95, 1, 1.02]);

  const productOpacity = useTransform(scrollYProgress, [0.52, 0.65, 0.9, 1], [0, 1, 1, 1]);
  const productY = useTransform(scrollYProgress, [0.52, 0.65, 0.9], [40, 0, 0]);
  const productScale = useTransform(scrollYProgress, [0.52, 0.65], [0.95, 1]);

  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.15, 0.25]);

  return (
    <div ref={containerRef} className="relative" style={{ height: '500vh' }}>
      {/* Fixed video container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden gradient-ice">
        {/* Video element */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/aqua-sequence.mp4"
          muted
          playsInline
          preload="auto"
        />

        {/* Glacier frost overlay */}
        <div className="absolute inset-0 frost-overlay pointer-events-none" />

        {/* Gradient overlay for text readability */}
        <motion.div
          className="absolute inset-0"
          style={{ 
            opacity: overlayOpacity,
            background: 'linear-gradient(180deg, hsl(198 50% 96% / 0.6) 0%, transparent 30%, transparent 70%, hsl(198 50% 96% / 0.6) 100%)'
          }}
        />

        {/* HUD Overlay - Hero Phase */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
        >
          <motion.div
            className="glass-panel px-12 py-10 rounded-2xl shadow-glow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <h1 className="text-display-wide text-5xl md:text-7xl lg:text-8xl text-hero-main mb-6">
              Aqua Sprinkle
            </h1>
            <div className="divider-glow max-w-40 mx-auto mb-6" />
            <p className="text-display text-base md:text-lg text-hero-sub">
              Pure Water. Fresh Life.
            </p>
          </motion.div>
        </motion.div>

        {/* HUD Overlay - Purity Phase */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          style={{ opacity: purityOpacity, y: purityY, scale: purityScale }}
        >
          <motion.div className="glass-panel px-10 py-8 rounded-2xl shadow-float">
            <span className="text-display text-xs text-primary mb-4 block animate-pulse-soft">Purity</span>
            <h2 className="text-display text-4xl md:text-6xl lg:text-7xl text-hero-main mb-6">
              Naturally Pure
            </h2>
            <div className="divider-glow max-w-32 mx-auto mb-6" />
            <p className="text-xl md:text-2xl text-hero-sub font-medium max-w-lg">
              Carefully filtered for balance and clarity
            </p>
          </motion.div>
        </motion.div>

        {/* HUD Overlay - Product Phase */}
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
          style={{ opacity: productOpacity, y: productY, scale: productScale }}
        >
          <motion.div className="glass-panel px-10 py-8 rounded-2xl shadow-float">
            <span className="text-display text-xs text-primary mb-4 block animate-shimmer">The Product</span>
            <h2 className="text-display text-4xl md:text-6xl lg:text-7xl text-hero-main mb-8">
              Perfectly Balanced
            </h2>
            <div className="divider-glow max-w-32 mx-auto mb-8" />
            <ul className="space-y-4 mb-10">
              {['Clean source', 'Balanced minerals', 'Everyday freshness'].map((item, i) => (
                <motion.li
                  key={i}
                  className="text-hero-sub font-medium text-lg md:text-xl flex items-center gap-4 justify-center"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse-soft" />
                  {item}
                </motion.li>
              ))}
            </ul>
            <motion.a
              href="#products"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full text-display text-sm font-semibold shadow-float hover:shadow-glow transition-all duration-500"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Aqua Sprinkle
              <motion.svg 
                className="w-5 h-5" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </motion.svg>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          style={{ opacity: useTransform(scrollYProgress, [0, 0.08], [1, 0]) }}
        >
          <span className="text-xs text-hero-sub uppercase tracking-[0.3em] font-medium">Scroll</span>
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-primary/40 flex justify-center pt-2"
          >
            <motion.div
              className="w-1.5 h-3 rounded-full bg-primary"
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>

        {/* Progress indicator */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4">
          {phases.map((phase, index) => (
            <motion.div
              key={phase.id}
              className="relative"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <motion.div
                className="w-2 h-10 rounded-full transition-all duration-500"
                style={{
                  backgroundColor: currentPhaseId === phase.id ? 'hsl(var(--primary))' : 'hsl(var(--border))',
                  boxShadow: currentPhaseId === phase.id ? '0 0 20px hsl(var(--primary) / 0.5)' : 'none',
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Floating ice particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-primary/20"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                x: [-10, 10, -10],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.5,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScrollSequence;
