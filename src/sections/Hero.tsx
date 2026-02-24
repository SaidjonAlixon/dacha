import { useState, useEffect } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { ChevronDown, MousePointer2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HERO_TEXTS = [
  "ajoyib dam olish",
  "arzon narxlarda",
  "hamkasblar bilan",
  "yaqinlar bilan",
  "oilangiz bilan",
  "do'stlar davrasida",
  "sokin muhitda"
];

// public papkadagi rasmlar — JPG formatida
const BASE = import.meta.env.BASE_URL;
const IMAGES = [
  `${BASE}hero-bg.jpg`,
  `${BASE}photo_2026-02-24_13-38-20.jpg`,
  `${BASE}photo_2026-02-24_13-38-28.jpg`,
  `${BASE}photo_2026-02-24_13-38-34.jpg`,
  `${BASE}photo_2026-02-24_13-38-39.jpg`,
  `${BASE}photo_2026-02-24_13-38-44.jpg`,
  `${BASE}photo_2026-02-24_13-39-01.jpg`,
];

function InteractiveClickText() {
  const [clickCount, setClickCount] = useState(0);

  // Auto-click logic
  useEffect(() => {
    const interval = setInterval(() => {
      setClickCount((prev) => prev + 1);
    }, 2000); // Cycles every 2 seconds

    return () => clearInterval(interval);
  }, []);

  // Default, Red, Blue, Green
  const colors = [
    "linear-gradient(to right, #4fd1c5, #2dd4bf)", // Original Mint/Teal gradient
    "linear-gradient(to right, #ef4444, #f87171)", // Red
    "linear-gradient(to right, #3b82f6, #60a5fa)", // Blue
    "linear-gradient(to right, #22c55e, #4ade80)", // Green
  ];

  const shadows = [
    "0 0 15px rgba(79,209,197,0.4)", // Teal glow
    "0 0 15px rgba(239,68,68,0.5)",  // Red glow
    "0 0 15px rgba(59,130,246,0.5)", // Blue glow
    "0 0 15px rgba(34,197,94,0.5)",  // Green glow
  ];

  const currentColorIndex = clickCount % colors.length;

  return (
    <motion.span
      onClick={() => setClickCount(prev => prev + 1)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      // Use keyframes for scale to simulate a click pressing down shortly before the color changes
      animate={{
        background: colors[currentColorIndex],
        boxShadow: shadows[currentColorIndex],
        scale: [1, 0.95, 1] // The button "presses" automatically
      }}
      transition={{
        duration: 0.4,
        ease: "easeInOut",
        scale: { duration: 0.3, ease: "easeOut" } // Faster press animation
      }}
      className="relative inline-flex items-center justify-center px-4 py-1.5 text-slate-900 font-bold rounded-full cursor-pointer overflow-hidden transform group select-none"
      style={{
        // Define initial styles to prevent flash
        background: colors[0],
        boxShadow: shadows[0]
      }}
    >
      {/* Ripple/Glow effect on click could be layered here if needed, but framer motion handles the smooth bg transition well */}
      <span className="relative z-10 flex items-center gap-1.5">
        3 klikda
        {/* Animate the pointer to make it look active with the click */}
        <motion.div
          key={`cursor-${clickCount}`} // Re-triggers animation on count change
          animate={{ scale: [1, 0.8, 1], y: [0, 2, 0] }}
          transition={{ duration: 0.3 }}
        >
          <MousePointer2 className="w-4 h-4 text-slate-900 drop-shadow-sm group-active:scale-90 transition-transform" />
        </motion.div>
      </span>
    </motion.span>
  );
}

function AnimatedStat({
  value,
  suffix,
  label,
  delay,
  floatDelay,
  colorClasses,
  hasStar = false,
  isFloat = false
}: {
  value: number;
  suffix: string;
  label: string;
  delay: number;
  floatDelay: number;
  colorClasses: {
    text: string;
    bgHover: string;
    borderHover: string;
    shadowActive: string;
  };
  hasStar?: boolean;
  isFloat?: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    const duration = 2000;

    const animateNumber = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      const easePercentage = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);

      setCount(value * easePercentage);

      if (percentage < 1) {
        requestAnimationFrame(animateNumber);
      }
    };

    const timeout = setTimeout(() => {
      requestAnimationFrame(animateNumber);
    }, delay * 1000);

    return () => clearTimeout(timeout);
  }, [value, delay]);

  const displayValue = isFloat ? count.toFixed(1) : Math.floor(count);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay, duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        whileHover={{ scale: 1.05 }}
        transition={{
          y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: floatDelay },
          scale: { duration: 0.2 }
        }}
        className={`text-center w-[140px] p-4 rounded-xl border border-white/10 bg-black/20 backdrop-blur-md transition-all duration-300 hover:${colorClasses.bgHover} hover:${colorClasses.borderHover} hover:shadow-[${colorClasses.shadowActive}] cursor-default group relative overflow-hidden`}
      >
        {/* Shine effect on hover */}
        <div className={`absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

        <div className={`relative font-montserrat font-black text-3xl text-white mb-1 flex items-center justify-center gap-1 group-hover:${colorClasses.text} transition-colors duration-300`}>
          {displayValue}{suffix}
          {hasStar && <span className="text-orange-400 text-2xl leading-none group-hover:scale-125 transition-transform duration-300">★</span>}
        </div>
        <div className="relative text-white/70 text-sm font-medium group-hover:text-white transition-colors duration-300">{label}</div>
      </motion.div>
    </motion.div>
  );
}

const STATS = [
  { value: 500, suffix: "+", label: "Dacha va obyektlar", delay: 0.6, floatDelay: 0, colorClasses: { text: "text-mint", bgHover: "bg-mint/10", borderHover: "border-mint/50", shadowActive: "0_0_20px_rgba(79,209,197,0.3)" } },
  { value: 10, suffix: "k+", label: "Mamnun mijozlar", delay: 0.7, floatDelay: 0.5, colorClasses: { text: "text-blue-400", bgHover: "bg-blue-400/10", borderHover: "border-blue-400/50", shadowActive: "0_0_20px_rgba(96,165,250,0.3)" } },
  { value: 4.9, suffix: "", label: "O'rtacha reyting", delay: 0.8, floatDelay: 1.0, hasStar: true, isFloat: true, colorClasses: { text: "text-orange-400", bgHover: "bg-orange-400/10", borderHover: "border-orange-400/50", shadowActive: "0_0_20px_rgba(251,146,60,0.3)" } },
  { value: 24, suffix: "/7", label: "Qo'llab-quvvatlash", delay: 0.9, floatDelay: 1.5, colorClasses: { text: "text-purple-400", bgHover: "bg-purple-400/10", borderHover: "border-purple-400/50", shadowActive: "0_0_20px_rgba(192,132,252,0.3)" } },
];

export function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  // Background image rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % IMAGES.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  // Text rotation
  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % HERO_TEXTS.length);
    }, 5000); // Change text every 5 seconds to sync with images

    return () => clearInterval(textInterval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slider */}
      <div className="absolute inset-0">
        {IMAGES.map((src, index) => (
          <img
            key={src}
            src={src}
            alt="Dacha background"
            loading={index === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out scale-105
              ${index === currentImageIndex ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'}
            `}
          />
        ))}
        {/* Overlay — yanada qorong‘i, yozuvlar aniq o‘qilsin */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/70 via-black/55 to-black/85 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full section-padding py-20 mt-16">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-5 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-white/90 text-sm mb-6 animate-fade-in-up shadow-[0_0_20px_rgba(255,255,255,0.05)]">
              <Sparkles className="w-4 h-4 text-mint animate-pulse" />
              <span className="font-medium tracking-wide">O'zbekistonning yetakchi dacha bron qilish platformasi</span>
            </div>

            {/* Animated Title */}
            <div className="text-center mb-6 sm:mb-8 px-4 flex-1 flex flex-col justify-center animate-fade-in-up w-full">
              <h1 className="font-montserrat font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-2 sm:mb-6 leading-tight tracking-tight animate-fade-in-up animate-delay-100 flex flex-col justify-center items-center gap-y-1 sm:gap-y-2">
                <span className="drop-shadow-2xl">Tabiat bag'rida</span>
                <div className="relative h-[60px] sm:h-[80px] md:h-[120px] lg:h-[140px] w-full flex items-center justify-center overflow-visible">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentTextIndex}
                      initial={{ y: 30, opacity: 0, filter: 'blur(8px)' }}
                      animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                      exit={{ y: -30, opacity: 0, filter: 'blur(8px)' }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="absolute whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-mint via-[#4fd1c5] to-coral pb-2 sm:pb-4 drop-shadow-[0_0_25px_rgba(255,255,255,0.4)]"
                    >
                      {HERO_TEXTS[currentTextIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </h1>
            </div>

            {/* Subtitle */}
            <div className="font-outfit text-base sm:text-xl text-white/90 mb-8 sm:mb-12 max-w-3xl mx-auto text-center px-4 animate-fade-in-up animate-delay-200 leading-relaxed font-light">
              O'zbekiston va MDH mamlakatlarida eng yaxshi dachalarni toping va bron qiling.
              <br className="hidden md:block" />
              <span className="mt-4 sm:mt-2 font-medium flex flex-wrap items-center justify-center gap-x-1.5 gap-y-3">
                <span>Orzuyingizdagi dam olish joyini atigi</span>
                <InteractiveClickText />
                <span>toping.</span>
              </span>
            </div>

            {/* Search Bar */}
            <div className="w-full animate-fade-in-up animate-delay-300">
              <SearchBar variant="hero" />
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-12 relative z-20">
              {STATS.map((stat, idx) => (
                <AnimatedStat key={idx} {...stat} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/60" />
      </div>
    </section>
  );
}
