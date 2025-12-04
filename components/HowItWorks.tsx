"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const FEATURES = [
  {
    id: "01",
    title: "Deposit",
    description: "Secure collateralization of crypto assets via smart contracts.",
  },
  {
    id: "02",
    title: "Mint",
    description: "Algorithmic issuance of synthetic RWA tokens.",
  },
  {
    id: "03",
    title: "Trade",
    description: "Zero-slippage execution on supported DEXs.",
  },
  {
    id: "04",
    title: "Yield",
    description: "Automated yield generation through liquidity provision.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-black border-b border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature, index) => (
          <div
            key={feature.id}
            className="group border-b md:border-b-0 md:border-r border-white/10 p-12 min-h-[300px] flex flex-col justify-between hover:bg-white hover:text-black transition-colors duration-500 relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-8">
              <span className="text-sm font-mono opacity-50 tracking-widest">
                {feature.id}
              </span>
              <ArrowRight className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </div>

            <div>
              <h3 className="text-3xl font-bold mb-4 font-sans tracking-tight">
                {feature.title}
              </h3>
              <p className="text-sm opacity-60 leading-relaxed font-mono max-w-[200px]">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Network Strip */}
      <div className="py-20 border-t border-white/10 px-6 text-center bg-[#050505]">
        <h2 className="text-sm font-mono uppercase tracking-[0.4em] text-zinc-500 mb-12">
          Supported Networks
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
          {["ETHEREUM", "BASE", "ARBITRUM", "POLYGON", "BSC"].map((network) => (
            <span
              key={network}
              className="text-xl md:text-2xl font-bold text-zinc-600 hover:text-white transition-colors cursor-default font-sans tracking-tighter"
            >
              {network}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
