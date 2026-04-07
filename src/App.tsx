import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, ChevronDown, Star, Users, Globe, ArrowRight } from 'lucide-react';
import spidermanBackground from './images/background.jpeg';
import spidermanCutout from './images/spiderman.png';
import spidermanLogo from './images/spidermanlogo.png';

export default function App() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 md:p-8 overflow-hidden bg-[radial-gradient(circle_at_50%_35%,#ff2a2a_0%,#ba0000_38%,#5b0000_78%,#230000_100%)]">

      <AnimatePresence mode="wait">
        {!showDetails ? (
          <motion.div
            key="hero"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="idle-card-float relative z-10 w-full max-w-md aspect-[9/16] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-red-500/20 border border-white/10 group"
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <img
                src={spidermanBackground}
                alt="Spider-Man background"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/55" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-between py-12 px-8 text-center">
              {/* Logo Top Center */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col items-center"
              >
                <img
                  src={spidermanLogo}
                  alt="Spider-Man logo"
                  className="w-[260px] md:w-[300px] h-auto drop-shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
                />
              </motion.div>

              {/* Middle Section */}
              <div className="absolute left-1/2 bottom-28 -translate-x-1/2 flex flex-col items-center gap-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <h2 className="font-display text-4xl font-normal mb-1">Our Origin</h2>
                  <p className="text-red-100/70 text-sm font-medium">2024 | Heroics | Queens</p>
                  <div className="flex justify-center gap-1 mt-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className={`w-4 h-4 ${i < 5 ? 'fill-yellow-400 text-yellow-400' : 'text-slate-400'}`} />
                    ))}
                  </div>
                </motion.div>

                {/* Comic Brutal Play Button */}
                <div className="comic-brutal-container">
                  <button 
                    className="comic-brutal-button"
                    onClick={() => setShowDetails(true)}
                  >
                    <div className="button-inner">
                      <span className="button-text">THWIP!</span>
                      <div className="halftone-overlay" />
                      <div className="ink-splatter" />
                      <div className="action-lines-overlay" />
                    </div>
                    <div className="button-shadow" />
                    <div className="button-frame" />
                  </button>
                </div>
              </div>

              {/* Bottom Section */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col items-center gap-2 cursor-pointer"
                onClick={() => setShowDetails(true)}
              >
                <span className="text-xs font-semibold tracking-wide text-red-100/80">Web Swing</span>
                <ChevronDown className="w-5 h-5 text-red-200 animate-bounce" />
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="details"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative z-10 w-full max-w-4xl bg-slate-900/50 backdrop-blur-2xl rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            {/* Left Side - Visual */}
            <div className="w-full md:w-2/5 relative h-64 md:h-auto bg-[radial-gradient(circle_at_50%_70%,#ff2a2a_0%,#bf0202_55%,#25001a_100%)]">
              <img
                src={spidermanCutout}
                alt="Spider-Man swinging"
                className="relative z-10 w-full h-full object-contain object-center p-2 md:p-4"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent md:bg-gradient-to-r" />
              <button
                onClick={() => setShowDetails(false)}
                className="absolute top-6 left-6 z-20 p-2 bg-black/20 backdrop-blur-md rounded-full border border-white/10 hover:bg-black/40 transition-colors"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Right Side - Info */}
            <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-red-400 font-bold tracking-widest text-xs uppercase mb-4 block">About SpideyCorp</span>
                <h2 className="text-4xl md:text-5xl font-display font-normal mb-6 leading-tight">
                  Protecting the <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-300">Digital Neighborhood</span>
                </h2>
                <p className="text-slate-300 text-lg leading-relaxed mb-8">
                  Founded in 2024, SpideyCorp has been at the forefront of the digital neighborhood. We specialize in creating high-tension digital webs that connect users across the globe with the speed and agility of a radioactive spider.
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-red-500/10 rounded-2xl border border-red-500/20">
                      <Users className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">500+</div>
                      <div className="text-xs text-slate-400 uppercase tracking-wider">Web-Slingers</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-orange-500/10 rounded-2xl border border-orange-500/20">
                      <Globe className="w-6 h-6 text-orange-400" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">24</div>
                      <div className="text-xs text-slate-400 uppercase tracking-wider">Neighborhoods</div>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-3 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-red-600/20"
                >
                  Explore Our Webs
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
