"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col pt-20 border-b border-white/10">
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left Panel: Typography */}
        <div className="flex-1 border-r border-white/10 p-8 md:p-16 flex flex-col justify-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-bold text-white leading-[0.9] tracking-tighter mb-8 md:mb-12">
              SYNTHETIC
              <br />
              REAL WORLD
              <br />
              ASSETS
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-400 max-w-md leading-relaxed mb-8 md:mb-12 font-mono">
              The infrastructure for creating, trading, and managing synthetic assets on-chain. Stocks, commodities, and more.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <button className="group flex items-center gap-3 text-white hover:text-zinc-300 transition-colors uppercase tracking-widest text-sm font-bold">
                <span className="border-b border-white pb-1 group-hover:border-zinc-300 transition-all">
                  Read Documentation
                </span>
                <ArrowUpRight size={16} />
              </button>
              <button className="group flex items-center gap-3 text-white hover:text-zinc-300 transition-colors uppercase tracking-widest text-sm font-bold">
                <span className="border-b border-white pb-1 group-hover:border-zinc-300 transition-all">
                  Start Building
                </span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Panel: Visual */}
        <div className="flex-1 relative min-h-[60vh] md:min-h-auto overflow-hidden bg-[#050505] flex items-center justify-center border-t md:border-t-0 md:border-l border-white/10 pb-24 md:pb-0">
          {/* Abstract Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:40px_40px]" />
          
          {/* Center Element */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative z-10 group"
          >
            {/* Burst of light effect */}
            <div className="absolute inset-0 bg-blue-500/30 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="w-64 h-64 md:w-96 md:h-96 border border-white/20 rounded-full flex items-center justify-center relative bg-black/40 backdrop-blur-sm overflow-hidden">
              {/* Holographic Grid Background */}
              <div className="absolute inset-0 hologram-grid opacity-50" />
              
              <div className="absolute inset-0 border border-white/10 rounded-full animate-[spin_30s_linear_infinite]" />
              <div className="absolute inset-8 border border-white/10 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
              
              <div className="w-32 h-32 relative animate-float z-10">
                 <Image 
                  src="/sf.png" 
                  alt="Airway Core" 
                  fill
                  className="object-contain drop-shadow-[0_0_15px_rgba(59,130,246,0.5)] brightness-110 contrast-125"
                />
                {/* Hologram Scanline Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px] opacity-20 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-500/10 to-transparent opacity-50 pointer-events-none mix-blend-overlay" />
              </div>
            </div>

            {/* Cosmos Effects - Overlaid */}
            <div className="absolute inset-0 pointer-events-none z-20">
              {/* Outer Orbit Ring */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[65%] h-[65%] border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
              
              {/* Orbiting Star 1 */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55%] h-[55%] animate-[spin_15s_linear_infinite]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
              </div>

              {/* Orbiting Star 2 */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] animate-[spin_25s_linear_infinite_reverse]">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
              </div>
              
              {/* Elliptical Planet Ring */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[25%] border border-white/10 rounded-full -rotate-12 opacity-0 group-hover:opacity-40 transition-opacity duration-1000" />
            </div>
          </motion.div>

          {/* Stats - Responsive positioning */}
          <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 grid grid-cols-3 divide-x divide-white/10 bg-black/80 backdrop-blur-sm">
            {[
              { label: "TVL", value: "$24M+" },
              { label: "Assets", value: "45+" },
              { label: "Networks", value: "5" },
            ].map((stat) => (
              <div key={stat.label} className="p-6 text-center">
                <div className="text-xs text-zinc-500 uppercase tracking-widest mb-2 font-mono">
                  {stat.label}
                </div>
                <div className="text-xl md:text-2xl font-bold text-white font-mono">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
