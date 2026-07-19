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

        
      </div>
    </ErrorBoundary>
  );
}


