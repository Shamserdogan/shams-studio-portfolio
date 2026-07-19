import { motion } from "motion/react";
import { 
  Sparkles, 
  Code, 
  Cpu, 
  Palette, 
  Video, 
  Terminal, 
  Network, 
  Brain, 
  ArrowUpRight, 
  Globe, 
  ArrowRight,
  MousePointerClick
} from "lucide-react";

export default function Hero() {
  const whatsappUrl = "https://wa.me/923429225675";

  // Animated floating dots behind everything
  const backgroundParticles = Array.from({ length: 15 });

  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-28 pb-20 flex items-center justify-center bg-[#030712] overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Editorial Blur Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/10 rounded-full blur-[150px]" />
        
        {/* Radial Micro Dotted Overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="h-full w-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {backgroundParticles.map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-cyan-500/20"
            style={{
              width: Math.random() * 5 + 2,
              height: Math.random() * 5 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: Math.random() * 6 + 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full pb-10 sm:pb-16">
        
        {/* Left Side: Headline and copy */}
        <div className="lg:col-span-7 space-y-8 flex flex-col items-start text-left" id="hero-left-container">
          
          {/* Editorial Tagline Indicator */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
            id="hero-tagline-tag"
          >
            <span className="h-[1px] w-8 bg-cyan-400" />
            <span className="text-cyan-400 uppercase tracking-[0.3em] text-xs font-bold font-display">
              The Future of Digital Intelligence
            </span>
          </motion.div>

          {/* Main Title */}
          <div className="space-y-4" id="hero-main-title">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-500"
            >
              Engineering Futures.<br />
              <span className="text-cyan-400">Designing</span> Intelligence.
            </motion.h1>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-lg text-gray-400 max-w-lg leading-relaxed font-sans"
              id="hero-subtext"
            >
              I am <span className="text-white font-medium">Shams Ud Din</span>, founder of SHAMS STUDIO. I create AI-powered videos, modern digital experiences, and intelligent web solutions tailored for the next generation of business.
            </motion.p>
          </div>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap gap-4 items-center w-full sm:w-auto"
            id="hero-buttons"
          >
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto text-sm"
              id="hero-btn-primary"
            >
              START PROJECT
            </motion.a>

            <motion.a
              href="#services"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm flex items-center justify-center cursor-pointer w-full sm:w-auto text-sm"
              id="hero-btn-secondary"
            >
              VIEW SERVICES
            </motion.a>
          </motion.div>

          {/* Skill Badges Block */}
          <div className="space-y-3 pt-6 w-full" id="hero-badges-container">
            <span className="text-xs font-mono tracking-widest text-slate-500 uppercase block font-semibold">CORE DISCIPLINES</span>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1.5 bg-cyan-950/30 border border-cyan-500/20 rounded-md text-[10px] font-bold text-cyan-400 uppercase tracking-wider backdrop-blur-sm transition-all hover:border-cyan-500/40">
                AI Creator
              </span>
              <span className="px-3 py-1.5 bg-blue-950/30 border border-blue-500/20 rounded-md text-[10px] font-bold text-blue-400 uppercase tracking-wider backdrop-blur-sm transition-all hover:border-blue-500/40">
                Designer
              </span>
              <span className="px-3 py-1.5 bg-indigo-950/30 border border-indigo-500/20 rounded-md text-[10px] font-bold text-indigo-400 uppercase tracking-wider backdrop-blur-sm transition-all hover:border-indigo-500/40">
                Web Developer
              </span>
              <span className="px-3 py-1.5 bg-slate-900 border border-white/10 rounded-md text-[10px] font-bold text-gray-400 uppercase tracking-wider backdrop-blur-sm transition-all hover:border-white/20">
                Network Engineer
              </span>
            </div>
          </div>

        </div>

        {/* Right Side: Portrait Image inside Futuristic Frame */}
        <div className="lg:col-span-5 flex items-center justify-center relative mt-8 lg:mt-0" id="hero-right-container">
          
          {/* Decorative rotating back circles */}
          <div className="absolute w-full h-full flex justify-center items-center pointer-events-none">
            <div className="w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] md:w-[440px] md:h-[440px] rounded-full border border-cyan-500/10 animate-pulse" />
            <div className="absolute w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[380px] md:h-[380px] rounded-full border border-blue-500/20" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-400/10 blur-xl rounded-full" />
            <div className="absolute bottom-10 left-10 w-32 h-32 bg-blue-600/10 blur-2xl rounded-full" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative z-10"
            id="hero-portrait-frame-wrapper"
          >
            {/* Main Circle Image Container */}
            <div className="w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[400px] md:h-[400px] rounded-full p-2 bg-gradient-to-tr from-cyan-500 via-blue-600 to-transparent shadow-[0_0_50px_rgba(6,182,212,0.2)]">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#0a0a0a] border-2 border-black relative">
                {/* Professional Portrait of Shams Ud Din */}
                <img
                  src="/images/shams-profile.jpg"
                  alt="Shams Ud Din - AI Creator & Web Developer"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  id="portrait-img"
                />
                
                {/* Overlay/Glass Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 pointer-events-none" />
                
                {/* Glassmorphic Badge inside circular frame */}
                <div className="absolute bottom-8 left-0 right-0 text-center z-20">
                  <p className="text-xs font-bold tracking-[0.2em] text-cyan-400 drop-shadow-md uppercase">
                    Visionary Director
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Tech Elements (Abstract) */}
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-black/40 border border-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-lg transform rotate-12" id="floating-square-decoration">
              <div className="w-6 h-6 border-2 border-cyan-400 rounded-sm opacity-50" />
            </div>
            
            <div className="absolute bottom-10 -left-6 w-14 h-14 bg-black/40 border border-white/10 backdrop-blur-xl rounded-full flex items-center justify-center shadow-lg" id="floating-circle-decoration">
              <div className="w-2 h-2 bg-cyan-400 rounded-full" />
              <div className="absolute w-8 h-8 border border-cyan-500/30 rounded-full animate-ping" />
            </div>

          </motion.div>

        </div>

      </div>

      {/* Editorial Status Bar */}
      <div 
        className="absolute bottom-8 w-full left-0 px-10 flex justify-between items-end text-[10px] text-gray-500 tracking-[0.2em] uppercase font-bold pointer-events-none hidden md:flex" 
        id="editorial-status-bar"
      >
        <div>Est. 2024 / Based in Dera Ismail Khan, Pakistan</div>
        <div className="flex gap-6">
          <span>Scroll To Explore</span>
          <span className="text-cyan-500">Next Gen Portfolio</span>
        </div>
      </div>
    </section>
  );
}

