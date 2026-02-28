import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Skull, MapPin, ChevronRight, Droplet, Zap } from 'lucide-react';

const enigmas = [
  {
    id: 1,
    title: "Circle I: The Rooted Behemoth",
    riddle: "Seek the oldest soul in the common space, the one whose roots reach deepest into the abyss. Find the largest tree.",
    icon: <MapPin className="w-12 h-12 text-red-600 mb-4" />,
    actionText: "I stand before the Behemoth"
  },
  {
    id: 2,
    title: "Circle II: The Black Elixir",
    riddle: "Seek the dark monolith that brews the black blood. The machine that forces your eyes open when the abyss calls for eternal sleep.",
    icon: <Droplet className="w-12 h-12 text-red-600 mb-4" />,
    actionText: "I have found the Elixir"
  },
  {
    id: 3,
    title: "Circle III: The False Light",
    riddle: "Where the broken are mended, stand before the sign of healing ('Infirmerie'). Turn your gaze to the light that opposes it. Look above the glow to find your salvation.",
    icon: <Zap className="w-12 h-12 text-red-600 mb-4" />,
    actionText: "I see the Salvation"
  }
];

export default function App() {
  const [stage, setStage] = useState(0); 
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextStage = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setStage(s => s + 1);
      setIsTransitioning(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen hell-gradient flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden selection:bg-red-900 selection:text-white">
      <div className="noise-overlay"></div>
      
      <AnimatePresence mode="wait">
        {stage === 0 && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="max-w-2xl text-center z-10 relative"
          >
            <Skull className="w-20 h-20 mx-auto text-red-700 mb-8 flicker" />
            <h1 className="font-cinzel text-5xl md:text-7xl font-bold text-white mb-6 tracking-widest text-glow uppercase leading-tight">
              Descent into <br/><span className="text-red-600">Centrale</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-12 leading-relaxed max-w-lg mx-auto font-light">
              Three trials await in the depths of Casablanca. Only those with sharp eyes and a fearless soul will uncover the truth hidden in the shadows.
            </p>
            <button 
              onClick={nextStage}
              className="group relative px-10 py-5 bg-transparent border border-red-900/50 text-red-500 font-cinzel text-lg tracking-[0.2em] uppercase hover:border-red-500 hover:text-white transition-all duration-500 overflow-hidden rounded-sm cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-3">
                Begin the Trials <Flame className="w-5 h-5 group-hover:text-red-400 transition-colors" />
              </span>
              <div className="absolute inset-0 bg-red-900/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
            </button>
          </motion.div>
        )}

        {stage > 0 && stage <= 3 && (
          <motion.div
            key={`enigma-${stage}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl w-full z-10"
          >
            <div className="flex flex-col items-center text-center border border-red-900/40 bg-black/80 backdrop-blur-md p-10 md:p-14 rounded-sm shadow-[0_0_50px_rgba(139,0,0,0.15)] relative overflow-hidden">
              
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-800 to-transparent opacity-70"></div>
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-900/50 to-transparent"></div>
              
              <div className="text-red-800 font-cinzel text-xs md:text-sm tracking-[0.4em] uppercase mb-10 font-bold">
                Trial {stage} of 3
              </div>

              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                {enigmas[stage - 1].icon}
              </motion.div>

              <h2 className="font-cinzel text-3xl md:text-4xl text-white mb-8 text-glow leading-tight">
                {enigmas[stage - 1].title}
              </h2>

              <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-14 italic font-light">
                "{enigmas[stage - 1].riddle}"
              </p>

              <button 
                onClick={nextStage}
                className="group w-full py-5 border border-red-900/40 text-gray-400 hover:text-white hover:border-red-600 hover:bg-red-950/40 transition-all duration-500 font-cinzel tracking-[0.15em] uppercase flex items-center justify-center gap-3 text-sm md:text-base rounded-sm cursor-pointer"
              >
                {enigmas[stage - 1].actionText}
                <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </div>
          </motion.div>
        )}

        {stage === 4 && (
          <motion.div
            key="outro"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="max-w-2xl text-center z-10 relative"
          >
            <Flame className="w-24 h-24 mx-auto text-red-600 mb-10 animate-pulse drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]" />
            <h1 className="font-cinzel text-5xl md:text-7xl font-bold text-white mb-8 tracking-widest text-glow uppercase leading-tight">
              You Have <br/><span className="text-red-600">Survived</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-lg mx-auto border-t border-b border-red-900/30 py-8 font-light">
              The trials of Centrale Casablanca are complete. You have navigated the abyss, found the behemoth, tasted the black elixir, and discovered the false light.
            </p>
            <div className="mt-14 text-red-800 font-cinzel tracking-[0.3em] text-xs md:text-sm uppercase font-bold">
              The Underworld Acknowledges You
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 bg-[#030101] z-50 flex items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Flame className="w-20 h-20 text-red-700" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
