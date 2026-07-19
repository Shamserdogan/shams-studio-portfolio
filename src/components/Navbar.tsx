import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const menuItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Portfolio", id: "portfolio" },
    { name: "Testimonials", id: "testimonials" },
    { name: "Contact", id: "contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const scrollPosition = window.scrollY + 200;
      for (const item of menuItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled 
          ? "backdrop-blur-xl bg-slate-950/80 border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)] py-4" 
          : "backdrop-blur-md bg-black/10 border-white/5 py-5"
      }`}
      id="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <motion.a
            href="#home"
            className="flex items-center gap-3 group cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            id="nav-logo"
            onClick={() => setActiveSection("home")}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-shadow group-hover:shadow-[0_0_22px_rgba(34,211,238,0.6)]">
              <span className="font-bold text-black text-sm italic font-display">S</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tighter uppercase text-white">
                SHAMS <span className="text-cyan-400">STUDIO</span>
              </span>
              <span className="text-[8px] font-mono tracking-widest text-slate-500 uppercase -mt-1 transition-colors group-hover:text-cyan-400">
                BY SHAMS UD DIN
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8" id="nav-links">
            {menuItems.map((item, index) => {
              const isActive = activeSection === item.id;
              return (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative text-xs uppercase tracking-widest font-semibold transition-all py-2 cursor-pointer ${
                    isActive ? "text-cyan-400" : "text-gray-400 hover:text-white"
                  }`}
                  id={`nav-link-${item.id}`}
                >
                  {item.name}
                  <AnimatePresence>
                    {isActive && (
                      <motion.span 
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-400"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </AnimatePresence>
                </motion.a>
              );
            })}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:block" id="nav-cta">
            <motion.a
              href="https://wa.me/923429225675"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-300 shadow-sm"
              id="nav-cta-btn"
            >
              Let's Chat
            </motion.a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center" id="nav-mobile-toggle">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white transition-colors focus:outline-none relative w-10 h-10 flex items-center justify-center"
              aria-label="Toggle Menu"
              id="mobile-menu-btn"
            >
              <div className="flex flex-col gap-1.5 w-6 items-end justify-center">
                <span className={`h-0.5 bg-current rounded-full transition-all duration-300 ${isOpen ? "w-6 rotate-45 translate-y-2" : "w-6"}`} />
                <span className={`h-0.5 bg-current rounded-full transition-all duration-300 ${isOpen ? "w-0 opacity-0" : "w-4"}`} />
                <span className={`h-0.5 bg-current rounded-full transition-all duration-300 ${isOpen ? "w-6 -rotate-45 -translate-y-2" : "w-5"}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="md:hidden border-t border-white/5 bg-slate-950/95 backdrop-blur-xl absolute top-full left-0 right-0 shadow-2xl overflow-hidden"
            id="mobile-nav-drawer"
          >
            <div className="px-6 py-8 flex flex-col gap-4">
              {menuItems.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    onClick={() => {
                      setActiveSection(item.id);
                      setIsOpen(false);
                    }}
                    className={`text-base uppercase tracking-widest font-bold py-3 border-b border-white/5 last:border-0 transition-all ${
                      isActive ? "text-cyan-400 pl-2" : "text-slate-300 hover:text-white"
                    }`}
                    id={`mobile-link-${item.id}`}
                  >
                    {item.name}
                  </motion.a>
                );
              })}
              <motion.a
                href="https://wa.me/923429225675"
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="flex items-center justify-center gap-2 w-full mt-4 px-6 py-3 rounded-xl bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all"
                id="mobile-cta-btn"
              >
                <MessageSquare className="w-4 h-4" />
                Start Project
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
