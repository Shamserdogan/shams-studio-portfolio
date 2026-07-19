import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Video,
  Code,
  Brain,
  Palette,
  Network,
  ExternalLink,
  ArrowUpRight,
  Layers,
  FolderGit2,
  Tv
} from "lucide-react";

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const categories = [
    { id: "all", name: "All Works", icon: FolderGit2 },
    { id: "video", name: "AI Video", icon: Video },
    { id: "web", name: "Web Dev", icon: Code },
    { id: "automation", name: "AI & Automation", icon: Brain },
    { id: "design", name: "Graphic Design", icon: Palette },
    { id: "networking", name: "Networking", icon: Network }
  ];

  const projects = [
  {
    id: "proj-1",
    title: "AI Video Advertisement",
    category: "video",
    categoryName: "AI Video Production",
    

mediaType: "video",
media: "/images/projects/showroom-ad.mp4",
    description:
      "AI-generated cinematic videos and advertisements created using modern AI tools, including visual generation, storytelling, editing, and brand-focused content production.",
    fallbackGradient: "from-cyan-950 via-blue-950 to-slate-950",
    accentColor: "border-cyan-500/20 shadow-cyan-500/5",
    tags: ["AI Video", "Runway", "Midjourney", "Video Editing"],
    link: "https://wa.me/923429225675?text=Assalamualaikum%20I%20am%20interested%20in%20your%20AI%20Video%20Project"
  },

  {
    id: "proj-2",
    title: "Modern Web Development",
    category: "web",
    categoryName: "Web Development",
    image: "/images/projects/web-development.jpeg",
    mediaType: "image",
    media: "/images/projects/web-development.jpg",
    description:
      "Professional responsive websites and web applications built with React, Next.js, TypeScript, and modern UI technologies.",
    fallbackGradient: "from-blue-950 via-indigo-950 to-slate-950",
    accentColor: "border-blue-500/20 shadow-blue-500/5",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://wa.me/923429225675?text=Assalamualaikum%20I%20need%20Web%20Development%20services"
  },

  {
    id: "proj-3",
    title: "AI Automation Solutions",
    category: "automation",
    categoryName: "AI & Automation",
    image: "/images/projects/ai-automation.jpeg",
    mediaType: "image",
    media: "/images/projects/ai-automation.jpg",
    description:
      "Smart AI automation solutions including AI assistants, workflows, prompt engineering, and productivity systems.",
    fallbackGradient: "from-purple-950 via-indigo-950 to-slate-950",
    accentColor: "border-purple-500/20 shadow-purple-500/5",
    tags: ["AI Agents", "Automation", "Python", "AI Tools"],
    link: "https://wa.me/923429225675?text=Assalamualaikum%20I%20need%20AI%20Automation%20services"
  },

  {
    id: "proj-4",
    title: "Creative Graphic Design",
    category: "design",
    categoryName: "Graphic Design",
    image: "/images/projects/graphic-design.jpeg",
    mediaType: "image",
    media: "/images/projects/graphic-design.jpg",
    description:
      "Professional posters, social media designs, branding materials, and creative visual content.",
    fallbackGradient: "from-pink-950 via-purple-950 to-slate-950",
    accentColor: "border-pink-500/20 shadow-pink-500/5",
    tags: ["Photoshop", "Poster Design", "Branding"],
    link: "https://wa.me/923429225675?text=Assalamualaikum%20I%20need%20Graphic%20Design%20services"
  },

  {
    id: "proj-5",
    title: "Network Infrastructure Design",
    category: "networking",
    categoryName: "Networking Solutions",
    image: "/images/projects/networking.jpeg",
    mediaType: "image",
    media: "/images/projects/networking.jpg",
    description:
      "Cisco networking projects including LAN/WAN design, VLAN configuration, routing concepts, and network topology development.",
    fallbackGradient: "from-emerald-950 via-cyan-950 to-slate-950",
    accentColor: "border-emerald-500/20 shadow-emerald-500/5",
    tags: ["Cisco", "Packet Tracer", "VLAN", "Routing"],
    link: "https://wa.me/923429225675?text=Assalamualaikum%20I%20am%20interested%20in%20your%20Networking%20Solutions%20Project"
  },

  {
    id: "proj-6",
    title: "AI Content Creation",
    category: "video",
    categoryName: "Content Creation",
    image: "/images/projects/content-creator.jpeg",
   mediaType: "image",
    media: "/images/projects/content-creator.jpeg",
    description:
      "AI-powered podcasts, social media videos, reels, voice generation, and complete digital content production workflows.",
    fallbackGradient: "from-orange-950 via-red-950 to-slate-950",
    accentColor: "border-orange-500/20 shadow-orange-500/5",
    tags: ["AI Podcast", "Video Creation", "Voice AI", "Editing"],
    link: "https://wa.me/923429225675?text=Assalamualaikum%20I%20am%20interested%20in%20your%20AI%20Content%20Creation%20services"
  }
];

  const filteredProjects = activeTab === "all"
    ? projects
    : projects.filter(p => p.category === activeTab);

  return (
    <section
      id="portfolio"
      className="relative min-h-screen py-24 sm:py-32 bg-[#020617] overflow-hidden border-b border-white/5"
    >
      {/* Visual Direction Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[35%] h-[35%] bg-blue-600/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[35%] h-[35%] bg-purple-600/5 rounded-full blur-[140px]" />

        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 w-full">

        {/* Header Block */}
        <div className="max-w-3xl mb-16 sm:mb-20" id="portfolio-header">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-4"
          >
            <span className="h-[1px] w-8 bg-cyan-400" />
            <span className="text-cyan-400 uppercase tracking-[0.3em] text-xs font-bold font-display">
              Works & Labs
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-display"
          >
            Bespoke Portfolios.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg text-gray-400 leading-relaxed font-sans"
          >
            Explore high-fidelity solutions created by Shams Ud Din at SHAMS STUDIO, bridging full-stack software development with artificial intelligence, design systems, and Cisco enterprise networks.
          </motion.p>
        </div>

        {/* Categories Tab Bar */}
        <div className="mb-12 flex flex-wrap gap-2.5 border-b border-white/5 pb-6 overflow-x-auto scrollbar-none" id="portfolio-tabs">
          {categories.map((cat, idx) => {
            const CatIcon = cat.icon;
            const isSelected = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`relative flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${isSelected
                    ? "text-black z-10"
                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-white/5"
                  }`}
                id={`portfolio-tab-btn-${cat.id}`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeCategoryBg"
                    className="absolute inset-0 bg-white rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  />
                )}
                <CatIcon className="w-4 h-4 shrink-0" />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          id="portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                onClick={() => setSelectedProject(project)}
                className={`group rounded-2xl bg-white/[0.02] border ${project.accentColor} p-6 backdrop-blur-xl flex flex-col justify-between overflow-hidden shadow-2xl relative`}
                id={`project-card-${project.id}`}
              >
                <div>
                  {/* Image Block with Fallback Styles */}
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-white/5 mb-6 group-hover:border-white/10 transition-colors">
                    {/* Dark gradient fallback backdrop */}
                    <div className={`absolute inset-0 bg-gradient-to-tr ${project.fallbackGradient} flex flex-col items-center justify-center p-4 text-center z-0`}>
                      <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-500 uppercase mb-1">
                        {project.categoryName}
                      </span>
                      <p className="text-sm font-bold text-slate-400 max-w-xs px-2 line-clamp-1">{project.title}</p>
                    </div>

                    {/* Styled Tech Mesh in background of fallback */}
                    <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:16px_16px] opacity-5 pointer-events-none" />

                    {project.id === "proj-1" ? (
  <video
    src={project.media}
    autoPlay
    muted
    loop
    playsInline
    className="w-full h-full object-cover relative z-10"
  />
) : (
  <img
    src={project.image}
    alt={project.title}
    className="w-full h-full object-cover relative z-10 transition-transform duration-700 group-hover:scale-105"
  />
)}
                     

                    {/* Top glass category indicator inside image container */}
                    <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded bg-slate-950/80 border border-white/10 text-[9px] font-mono tracking-widest font-bold text-cyan-400 uppercase backdrop-blur-md">
                      {project.categoryName}
                    </div>
                  </div>

                  {/* Project Copy */}
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-white font-display tracking-tight group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer and Tags */}
                <div className="mt-6 pt-6 border-t border-white/5 space-y-4">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-mono font-semibold text-gray-400 bg-white/[0.03] border border-white/5 px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* WhatsApp Action Button */}
                  <motion.button
                    onClick={() => window.location.hash = `project-${project.id}`}
                    className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-black transition-all group-hover:border-cyan-500/20 cursor-pointer"
                    id={`project-btn-${project.id}`}
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Global Stats Matrix Banner */}
        <div
          className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 p-8 rounded-2xl bg-white/[0.01] border border-white/5 backdrop-blur-xl"
          id="portfolio-stats-grid"
        >
          <div className="space-y-1 text-center md:text-left">
            <span className="text-3xl font-extrabold text-white font-display tracking-tight block">15+</span>
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block font-semibold">AI Video Ads Created</span>
          </div>
          <div className="space-y-1 text-center md:text-left">
            <span className="text-3xl font-extrabold text-cyan-400 font-display tracking-tight block">10+</span>
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block font-semibold">React/Vite Interfaces</span>
          </div>
          <div className="space-y-1 text-center md:text-left">
            <span className="text-3xl font-extrabold text-white font-display tracking-tight block">30k+</span>
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block font-semibold">Social Media Video Views</span>
          </div>
          <div className="space-y-1 text-center md:text-left">
            <span className="text-3xl font-extrabold text-cyan-400 font-display tracking-tight block">100%</span>
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block font-semibold">SLA Client Retention</span>
          </div>
        </div>

      </div>
      
 
  {selectedProject && (
  <div
    className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    onClick={() => setSelectedProject(null)}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-7xl h-[90vh] bg-[#0b1120] rounded-2xl border border-white/10 overflow-hidden flex flex-col lg:flex-row"
    >

      {/* LEFT SIDE */}
<div className="lg:w-1/2 w-full bg-black flex items-center justify-center">

  {selectedProject.mediaType === "video" ? (
    <video
      src={selectedProject.media}
      controls
      autoPlay
      muted
      playsInline
      className="w-full h-full object-contain"
    />
  ) : (
    <img
      src={selectedProject.image}
      alt={selectedProject.title}
      className="w-full h-full object-contain"
    />
  )}

</div>

      {/* RIGHT SIDE */}
      <div className="lg:w-1/2 w-full overflow-y-auto p-8">

        <button
          onClick={() => setSelectedProject(null)}
          className="absolute top-5 right-5 text-white hover:text-cyan-400 text-2xl"
        >
          ✕
        </button>

        <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs uppercase tracking-wider">
          {selectedProject.categoryName}
        </span>

        <h2 className="mt-5 text-4xl font-bold text-white">
          {selectedProject.title}
        </h2>

        <p className="mt-6 text-gray-300 leading-8">
          {selectedProject.description}
        </p>
                {/* Technologies */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-white mb-4">
            Technologies Used
          </h3>

          <div className="flex flex-wrap gap-2">
            {selectedProject.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-3 py-2 rounded-lg bg-cyan-500/20 text-cyan-300 text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* WhatsApp Button */}
        <a
          href={selectedProject.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center justify-center w-full rounded-xl bg-green-600 hover:bg-green-700 transition-all py-4 text-white font-bold text-lg"
        >
          Contact on WhatsApp
       </a>
      </div>
    </div>
  </div>
)}
    </section>
  );
}
