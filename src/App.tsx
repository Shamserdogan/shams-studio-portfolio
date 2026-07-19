/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectDetails from "./pages/ProjectDetails";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/ui/LoadingScreen";
import MouseGlow from "./components/ui/MouseGlow";
import BackgroundParticles from "./components/ui/BackgroundParticles";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import NotFound from "../app/not-found";
import { Terminal, Check } from "lucide-react";

function BuggyComponent(): React.ReactNode {
  throw new Error("Demonstration of the autonomous Shams Studio error telemetry catch.");
  return null;
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentHash, setCurrentHash] = useState(window.location.hash);
  const [showProject, setShowProject] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }
  if (showProject) {
  return <ProjectDetails />;
}

  // Render 404 screen if routing hash matches
  if (currentHash === "#404") {
    return <NotFound />;
  }
  if (currentHash.startsWith("#project-")) {
  return <ProjectDetails />;
}

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#020617] text-slate-100 overflow-x-hidden selection:bg-cyan-500/25 selection:text-cyan-200 relative">
        {/* Background and Interactive System layers */}
        <BackgroundParticles />
        <MouseGlow />

        {/* Trigger a simulated crash if hash is #error */}
        {currentHash === "#error" && <BuggyComponent />}
        
        {/* Primary Page Layout */}
        <Navbar />
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact />
        <Footer />

        {/* Floating Futuristic System Tester Panel */}
        <div 
          className="fixed bottom-6 right-6 z-50 p-4 rounded-xl glass-panel border border-white/10 flex flex-col gap-2 shadow-2xl max-w-xs text-xs font-mono select-none"
          id="system-telemetry-panel"
        >
          <div className="flex items-center gap-1.5 font-bold text-cyan-400 border-b border-white/5 pb-2">
            <Terminal className="w-4 h-4" />
            <span>STUDIO METRICS</span>
          </div>
          <p className="text-[10px] text-slate-400">
            Preview our newly generated core modules:
          </p>
          <div className="flex gap-2 pt-1">
            <button
              onClick={() => { window.location.hash = "#404"; }}
              className="px-2.5 py-1.5 rounded bg-slate-900 hover:bg-cyan-950 hover:text-cyan-400 border border-white/5 font-semibold cursor-pointer text-[10px]"
              id="trigger-404-btn"
            >
              Test 404
            </button>
            <button
              onClick={() => { window.location.hash = "#error"; }}
              className="px-2.5 py-1.5 rounded bg-slate-900 hover:bg-rose-950 hover:text-rose-400 border border-white/5 font-semibold cursor-pointer text-[10px]"
              id="trigger-error-btn"
            >
              Test Crash
            </button>
          </div>
          <div className="flex items-center gap-1 text-[9px] text-emerald-400 pt-1 font-semibold">
            <Check className="w-3 h-3" />
            <span>SSL TRUNKS SECURE</span>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}


