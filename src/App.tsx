/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Stars, Sparkles, Music } from 'lucide-react';

export default function App() {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [isAccepted, setIsAccepted] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; left: string; size: number; duration: number }[]>([]);
  const [noCount, setNoCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate floating hearts
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev.slice(-20),
        {
          id: Date.now(),
          left: `${Math.random() * 100}%`,
          size: Math.random() * 20 + 10,
          duration: Math.random() * 3 + 4,
        },
      ]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const moveNoButton = () => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Dynamic padding based on screen size
    const padding = Math.min(rect.width * 0.15, 60);
    const safeWidth = Math.max(rect.width - padding * 2, 100);
    const safeHeight = Math.max(rect.height - padding * 2, 100);
    
    // Ensure the button jumps at least some distance from its current position
    let newX, newY;
    do {
      newX = (Math.random() - 0.5) * safeWidth;
      newY = (Math.random() - 0.5) * safeHeight;
    } while (Math.hypot(newX - noButtonPos.x, newY - noButtonPos.y) < 50);
    
    setNoButtonPos({ x: newX, y: newY });
    setNoCount(prev => prev + 1);
  };

  const phrases = [
    "No",
    "Are you sure?",
    "Really sure??",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely sure?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
  ];

  return (
    <div ref={containerRef} className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden font-sans text-pink-600">
      {/* Floating Hearts Background */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute bottom-0 animate-heart pointer-events-none opacity-40"
          style={{
            left: heart.left,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            '--duration': `${heart.duration}s`,
          } as any}
        >
          <Heart fill="currentColor" className="w-full h-full" />
        </div>
      ))}

      <AnimatePresence mode="wait">
        {!isAccepted ? (
          <motion.div
            key="proposal"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="z-10 text-center p-8 bg-white/40 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 max-w-md mx-4"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="mb-6 flex justify-center"
            >
              <Heart fill="#ec4899" className="w-24 h-24 text-pink-500 drop-shadow-lg" />
            </motion.div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-sm">
              Will you be my girlfriend?
            </h1>
            
            <p className="text-lg mb-8 text-pink-700 italic">
              "Every moment with you is like a beautiful dream..."
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 min-h-[100px]">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsAccepted(true)}
                className="px-8 py-3 bg-pink-500 text-white rounded-full font-bold text-xl shadow-lg hover:bg-pink-600 transition-colors flex items-center gap-2"
              >
                Yes <Sparkles className="w-5 h-5" />
              </motion.button>

              <motion.button
                animate={{ x: noButtonPos.x, y: noButtonPos.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                className="px-6 py-2 bg-gray-200 text-gray-600 rounded-full font-medium text-lg shadow-md hover:bg-gray-300 transition-colors whitespace-nowrap"
              >
                {phrases[Math.min(noCount, phrases.length - 1)]}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="accepted"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="z-10 text-center p-8 bg-white/60 backdrop-blur-lg rounded-3xl shadow-2xl border border-pink-200 max-w-lg mx-4"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
              transition={{ 
                scale: { type: "spring", damping: 10, stiffness: 100 },
                rotate: { duration: 0.5, ease: "easeInOut" }
              }}
              className="mb-8 flex justify-center"
            >
              <div className="relative">
                <Heart fill="#ec4899" className="w-32 h-32 text-pink-500" />
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                   <Heart fill="#ec4899" className="w-32 h-32 text-pink-500 opacity-50" />
                </motion.div>
              </div>
            </motion.div>

            <motion.h1 
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="text-5xl font-bold mb-4 text-pink-600"
            >
              YAYYY! I Knew It! ❤️
            </motion.h1>
            
            <p className="text-xl text-pink-700 mb-8">
              You've made me the happiest person in the world! 
              I promise to cherish every single moment we spend together.
            </p>

            <div className="flex justify-center gap-4">
              <Stars className="text-yellow-400 w-8 h-8 animate-pulse" />
              <Sparkles className="text-pink-400 w-8 h-8 animate-bounce" />
              <Stars className="text-yellow-400 w-8 h-8 animate-pulse" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 2, ease: "easeOut" }}
              className="mt-8 text-sm text-pink-400 uppercase tracking-widest font-semibold"
            >
              Forever & Always
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 opacity-20">
        <Sparkles className="w-12 h-12" />
      </div>
      <div className="absolute top-20 right-20 opacity-20">
        <Stars className="w-16 h-16" />
      </div>
      <div className="absolute bottom-10 left-20 opacity-20">
        <Music className="w-10 h-10" />
      </div>
    </div>
  );
}
