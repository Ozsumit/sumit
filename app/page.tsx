"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  Check,
  MapPin,
  Layers,
  Code2,
  Cpu,
  Smartphone,
  Zap,
} from "lucide-react";

// Components
import ExperienceSection from "@/components/experience";
import About from "@/components/about";
import ContactCTA from "@/components/cta";
import Services from "@/components/services";
import ProjectSection from "@/app/projects/page";

// --- TYPES ---
interface Project {
  id: number | string;
  title: string;
  description: string;
  category: string;
  year: string;
  tags: string[];
  theme: string;
}

// --- CONTENT ---
const CONTENT = {
  profile: {
    name: "Sumit Pokhrel",
    initials: "SP.",
    role: "Front-End Developer & UI/UX Designer",
    headline: "Developing\nMinimialism with Purpose.",
    subheadline: "Specialized in modern interfaces and fluid design systems.",
    availability: { status: true, text: "Available for projects" },
    location: "New-Baneshwor, Kathmandu",
    timeZone: "gmt+5:45",
    email: "mail@sumit.info.np",
  },
  stack: [
    { name: "Next.js", slug: "nextdotjs" },
    { name: "Prisma", slug: "prisma" },
    { name: "Tailwind", slug: "tailwindcss" },
    { name: "TypeScript", slug: "typescript" },
    { name: "JavaScript", slug: "javascript" },
    { name: "Figma", slug: "figma" },
    { name: "Vercel", slug: "vercel" },
    { name: "Github", slug: "github" },
  ],
};

// --- MICRO-COMPONENTS ---
const DotPattern = () => (
  <div className="absolute inset-0 -z-10 h-full w-full bg-[#F2F2F2] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
);

const TechLogo = ({ slug, name }: { slug: string; name: string }) => (
  <div className="relative flex items-center justify-center w-full h-full group">
    <img
      src={`https://cdn.simpleicons.org/${slug}/000000`}
      alt={name}
      className="w-8 h-8 md:w-10 md:h-10 opacity-80 group-hover:opacity-0 transition-all duration-300 group-hover:scale-110"
    />
    <span className="absolute inset-0 flex items-center justify-center text-[1rem] font-black uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-all duration-300 text-white">
      {name}
    </span>
  </div>
);

// --- INTERACTIVE COMPONENTS ---

// Configured to look for these files in your Next.js "public" directory
const IMAGE_SOURCES = ["/logos.svg", "/vass-logo.svg"];

const ParticleLogo = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const mouseRef = useRef({ x: -1000, y: -1000, radius: 90, hover: false });
  const particlesRef = useRef<any[]>([]);

  // Sync state to ref for the requestAnimationFrame loop
  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let animationFrameId: number;

    class Particle {
      x: number;
      y: number;
      t1: { x: number; y: number };
      t2: { x: number; y: number };
      vx: number;
      vy: number;
      friction: number;
      ease: number;
      baseSize: number;
      size: number;
      baseAlpha: number;
      alpha: number;
      colorRGB: string;
      randomOffset: number;

      constructor(
        x1: number,
        y1: number,
        x2: number,
        y2: number,
        isAccent: boolean,
      ) {
        // Start randomly dispersed
        this.x = Math.random() * 300;
        this.y = Math.random() * 300;
        this.t1 = { x: x1, y: y1 };
        this.t2 = { x: x2, y: y2 };
        this.vx = 0;
        this.vy = 0;

        // Liquid physics variables
        this.friction = 0.82 + Math.random() * 0.05;
        this.ease = 0.03 + Math.random() * 0.03;

        this.baseSize = Math.random() * 1.2 + 0.6;
        this.size = this.baseSize;

        this.baseAlpha = 0.4 + Math.random() * 0.4;
        this.alpha = this.baseAlpha;

        this.colorRGB = "255, 255, 255"; // RGB for dynamic alpha
        this.randomOffset = Math.random() * Math.PI * 2;
      }

      update(currentTargetIdx: number) {
        let tx = currentTargetIdx === 0 ? this.t1.x : this.t2.x;
        let ty = currentTargetIdx === 0 ? this.t1.y : this.t2.y;

        // Subtle organic breathing motion
        tx += Math.sin(Date.now() * 0.0015 + this.randomOffset) * 1.5;
        ty += Math.cos(Date.now() * 0.0015 + this.randomOffset) * 1.5;

        const mouse = mouseRef.current;
        let targetSize = this.baseSize;
        let targetAlpha = this.baseAlpha;

        // Fluid Repulsion & Illumination Effect
        if (mouse.hover) {
          const dxM = this.x - mouse.x;
          const dyM = this.y - mouse.y;
          const distM = Math.sqrt(dxM * dxM + dyM * dyM);

          if (distM < mouse.radius) {
            const force = (mouse.radius - distM) / mouse.radius;

            // Soft push outward
            this.vx += (dxM / distM) * force * 2.7;
            this.vy += (dyM / distM) * force * 2.7;

            // Illuminate (swell size and opacity)
            targetSize = this.baseSize + force * 3;
            targetAlpha = Math.min(1, this.baseAlpha + force);
          }
        }

        // Smoothly interpolate size and alpha
        this.size += (targetSize - this.size) * 0.15;
        this.alpha += (targetAlpha - this.alpha) * 0.15;

        // Apply spring pull towards target
        this.vx += (tx - this.x) * this.ease;
        this.vy += (ty - this.y) * this.ease;

        // Apply friction
        this.vx *= this.friction;
        this.vy *= this.friction;

        // Move particle
        this.x += this.vx;
        this.y += this.vy;
      }

      draw() {
        ctx!.fillStyle = `rgba(${this.colorRGB}, ${this.alpha})`;
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    // Safely load External SVGs into coordinates
    const getPixelsFromExternalImage = (
      url: string,
    ): Promise<{ x: number; y: number }[]> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";

        img.onload = () => {
          const oc = document.createElement("canvas");
          oc.width = 300;
          oc.height = 300;
          const octx = oc.getContext("2d", { willReadFrequently: true })!;

          const drawSize = 160;
          const offset = (300 - drawSize) / 2;

          octx.clearRect(0, 0, 300, 300);
          octx.drawImage(img, offset, offset, drawSize, drawSize);

          const data = octx.getImageData(0, 0, 300, 300).data;
          const coords = [];

          // Step by 4 for nice density
          for (let y = 0; y < 300; y += 4) {
            for (let x = 0; x < 300; x += 4) {
              if (data[(y * 300 + x) * 4 + 3] > 128) coords.push({ x, y });
            }
          }
          resolve(coords);
        };

        img.onerror = () => {
          console.error(`Failed to load: ${url}`);
          resolve([]);
        };

        img.src = url;
      });
    };

    const init = async () => {
      canvas.width = 300;
      canvas.height = 300;

      const [coords1, coords2] = await Promise.all([
        getPixelsFromExternalImage(IMAGE_SOURCES[0]),
        getPixelsFromExternalImage(IMAGE_SOURCES[1]),
      ]);

      // Fallback shapes if images are missing or broken
      if (coords1.length === 0) {
        for (let i = 0; i < 300; i += 2)
          coords1.push({
            x: 150 + Math.cos(i) * 60,
            y: 150 + Math.sin(i) * 60,
          });
      }
      if (coords2.length === 0) {
        for (let i = 0; i < 400; i += 1.5)
          coords2.push({
            x: 150 + Math.sin(i * 2) * 70,
            y: 150 + Math.cos(i * 3) * 70,
          });
      }

      const maxCount = Math.max(coords1.length, coords2.length);
      particlesRef.current = [];

      for (let i = 0; i < maxCount; i++) {
        const c1 = coords1[i % coords1.length];
        const c2 = coords2[i % coords2.length];

        // 4% chance of being the theme red accent color
        const isAccent = Math.random() > 0.96;

        particlesRef.current.push(
          new Particle(c1.x, c1.y, c2.x, c2.y, isAccent),
        );
      }

      animate();
    };

    const animate = () => {
      // Clear with slight opacity for a tiny motion blur trail
      ctx.fillStyle = "rgba(26, 26, 26, 0.4)";
      ctx.fillRect(0, 0, 300, 300);

      const currentIdx = activeIdxRef.current;

      particlesRef.current.forEach((p) => {
        p.update(currentIdx);
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Interval for morphing states
  useEffect(() => {
    const timer = setInterval(
      () => setActiveIdx((prev) => (prev === 0 ? 1 : 0)),
      6500,
    );
    return () => clearInterval(timer);
  }, []);

  // Localized Precise Mouse Tracking
  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (300 / rect.width);
    const y = (e.clientY - rect.top) * (300 / rect.height);
    mouseRef.current = { x, y, radius: 70, hover: true }; // 70px Repulsion/Lens Well
  };

  const handlePointerLeave = () => {
    mouseRef.current.hover = false;
  };

  return (
    <div
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="w-full h-full min-h-[240px] bg-[#1a1a1a] rounded-[2rem] flex flex-col items-center justify-center overflow-hidden border border-white/10 group cursor-crosshair relative transition-colors duration-500 hover:border-white/20 shadow-inner"
    >
      <canvas ref={canvasRef} className="w-[240px] h-[240px]" />

      {/* HUD Elements */}
      <div className="absolute bottom-6 flex gap-1.5 z-10">
        <div
          className={`h-1.5 rounded-full transition-all duration-700 ease-in-out ${activeIdx === 0 ? "w-6 bg-[#FF3B30]" : "w-1.5 bg-white/20"}`}
        />
        <div
          className={`h-1.5 rounded-full transition-all duration-700 ease-in-out ${activeIdx === 1 ? "w-6 bg-[#FF3B30]" : "w-1.5 bg-white/20"}`}
        />
      </div>

      <div className="absolute top-6 left-6 text-[9px] font-mono text-white/30 uppercase tracking-[0.2em] flex flex-col gap-1">
        <span>Fluid Morph Engine</span>
        <span className="text-white/80">
          Shape: {activeIdx === 0 ? "01" : "02"}
        </span>
      </div>
    </div>
  );
};
const SwissEye = () => {
  const [rotate, setRotate] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const eyes = document.getElementById("swiss-eye");
      if (!eyes) return;
      const { left, top, width, height } = eyes.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
      setRotate(angle * (180 / Math.PI));
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      id="swiss-eye"
      className="w-full h-full bg-[#1a1a1a] rounded-[2rem] flex items-center justify-center relative overflow-hidden group border border-white/10 shadow-lg"
    >
      <motion.div
        className="w-24 h-24 lg:w-32 lg:h-32 bg-[#F5F5F0] rounded-full flex items-center justify-center relative shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
      >
        <div
          className="w-10 h-10 lg:w-12 lg:h-12 bg-[#FF3B30] rounded-full absolute"
          style={{
            transform: `rotate(${rotate}deg) translate(25px)`,
            transition: "transform 0.05s cubic-bezier(0.25, 1, 0.5, 1)",
          }}
        >
          <div className="absolute top-2 right-2 w-3 h-3 bg-white rounded-full opacity-60" />
        </div>
      </motion.div>
    </div>
  );
};

const SwissMouth = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 });
  const gap = useTransform(springY, [-150, 150], [60, 5]);
  const tongueX = useTransform(springX, [-150, 150], [-40, 40]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(150);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full h-full bg-[#1a1a1a] rounded-[2rem] relative overflow-hidden flex flex-col items-center justify-center cursor-crosshair group"
    >
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
      <div className="relative z-10 flex flex-col items-center justify-center h-32 w-48">
        <motion.div
          className="w-32 h-8 bg-[#F5F5F0] rounded-full z-20 shadow-lg"
          style={{ marginBottom: gap }}
        />
        <motion.div
          className="absolute w-16 h-16 bg-[#FF3B30] rounded-full z-10"
          style={{ x: tongueX, scale: useTransform(gap, [5, 60], [0.5, 1.2]) }}
        />
        <motion.div
          className="w-32 h-8 bg-[#F5F5F0] rounded-full z-20 shadow-lg"
          style={{ marginTop: gap }}
        />
      </div>
    </div>
  );
};

const RadarWidget = () => (
  <div className="w-full h-full bg-[#ffffff] rounded-[2rem]  border border-black/5 relative overflow-hidden flex flex-col justify-between p-6 group">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] opacity-20 group-hover:opacity-30 transition-opacity">
      <div className="absolute inset-0 border border-black/20 rounded-full animate-[ping_3s_linear_infinite]" />
      <div className="absolute inset-0 border border-black/20 rounded-full animate-[ping_3s_linear_infinite_1s]" />
    </div>
    <div className="relative z-10 flex justify-between items-start">
      <div className="bg-white/50 backdrop-blur-md p-2 rounded-full">
        <MapPin size={20} />
      </div>
      <span className="font-mono text-xs font-bold bg-black/10 px-2 py-1 rounded-md">
        {CONTENT.profile.timeZone}
      </span>
    </div>
    <div className="relative z-10">
      <h3 className="text-2xl font-bold tracking-tight">
        {CONTENT.profile.location}
      </h3>
      <div className="flex items-center gap-2 mt-1">
        <span className="w-2 h-2 bg-[#FF3B30] rounded-full animate-pulse" />
        <span className="text-xs font-bold uppercase tracking-widest opacity-60">
          Remote Available
        </span>
      </div>
    </div>
  </div>
);

const StackGrid = () => (
  <div className="w-full h-full bg-white rounded-[2rem] p-6 lg:p-8 flex flex-col border border-black/5">
    <div className="flex items-center gap-2 mb-6 opacity-40">
      <Layers size={16} />
      <span className="text-xs font-bold uppercase tracking-widest">
        Toolkit
      </span>
    </div>
    <div className="grid grid-cols-4 gap-2 h-full">
      {CONTENT.stack.map((t, i) => (
        <div
          key={i}
          className="aspect-square bg-[#F5F5F0] rounded-2xl flex flex-col items-center justify-center hover:bg-black transition-all duration-300 cursor-default group overflow-hidden"
        >
          <TechLogo slug={t.slug} name={t.name} />
        </div>
      ))}
    </div>
  </div>
);

// --- MAIN PAGE ---
export default function Home() {
  const [toast, setToast] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(CONTENT.profile.email);
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] text-[#111] font-sans selection:bg-[#FF3B30] selection:text-white pb-24">
      <DotPattern />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-black text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl"
          >
            <Check size={14} className="text-green-400" />
            <span className="font-bold text-sm">Email Copied</span>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-screen mx-auto px-4 md:px-8 pt-32">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 auto-rows-[minmax(180px,auto)]">
          {/* MAIN INTRO */}
          <motion.div className="col-span-1 md:col-span-4 lg:col-span-4 row-span-2 bg-white rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-between group border border-transparent hover:border-black/5 transition-all">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <div
                  className={`w-2 h-2 ${CONTENT.profile.availability.status ? "bg-[#FF3B30]" : "bg-gray-400"} rounded-full animate-pulse`}
                />
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                  {CONTENT.profile.availability.text}
                </span>
              </div>
              <ArrowUpRight
                size={32}
                className="text-[#FF3B30] opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0"
              />
            </div>
            <div className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
                {CONTENT.profile.name}
              </h1>
              <p className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.04] whitespace-pre-line">
                {CONTENT.profile.headline}
              </p>
              <p className="text-lg md:text-xl font-medium text-neutral-500 max-w-lg leading-relaxed pt-4">
                {CONTENT.profile.subheadline}
              </p>
            </div>
          </motion.div>

          {/* RADAR */}
          <motion.div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 min-h-[220px]">
            <RadarWidget />
          </motion.div>

          {/* EYE */}
          <motion.div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-1 min-h-[220px]">
            <SwissEye />
          </motion.div>

          {/* MOUTH */}
          <motion.div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2">
            <SwissMouth />
          </motion.div>

          {/* STACK GRID */}
          <motion.div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2">
            <StackGrid />
          </motion.div>

          {/* PARTICLE LOGO (Replaced InteractiveLogos) */}
          <motion.div className="col-span-1 md:col-span-2 row-span-1">
            <ParticleLogo />
          </motion.div>

          {/* CONTACT ACTION */}
          <motion.button
            onClick={copyEmail}
            whileHover={{ scale: 0.98 }}
            whileTap={{ scale: 0.95 }}
            className="col-span-1 md:col-span-2 bg-[#F5F5F0] border-2 border-[#1a1a1a] rounded-[2rem] p-6 flex items-center justify-center gap-3 hover:bg-[#1a1a1a] hover:text-white transition-colors group"
          >
            <Copy size={24} />
            <span className="font-bold text-lg tracking-tight">Copy Email</span>
          </motion.button>
        </div>

        <ProjectSection />
        <ExperienceSection />
        <Services />
        <ContactCTA />
        <About />
      </main>
    </div>
  );
}
