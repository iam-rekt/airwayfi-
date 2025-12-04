"use client";

import { ArrowUpRight } from "lucide-react";

const TICKER_ITEMS = [
  { symbol: "TSLAai", price: "400.28", change: "+2.4%" },
  { symbol: "AAPLai", price: "237.00", change: "+1.2%" },
  { symbol: "AMZNai", price: "234.64", change: "+0.8%" },
  { symbol: "GOOGLai", price: "200.00", change: "-0.5%" },
  { symbol: "MSFTai", price: "200.00", change: "+0.5%" },
  { symbol: "METAai", price: "200.00", change: "+3.1%" },
  { symbol: "COINai", price: "200.00", change: "+4.2%" },
];

export function Ticker() {
  return (
    <div className="w-full bg-black border-b border-white/10 overflow-hidden flex relative z-20 h-16 items-center">
      <div className="flex items-center px-6 border-r border-white/10 h-full bg-black z-30">
        <span className="text-xs font-bold uppercase tracking-widest text-white whitespace-nowrap flex items-center gap-2">
          Live Markets <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/>
        </span>
      </div>
      
      <div className="flex animate-marquee whitespace-nowrap flex-1">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex">
            {TICKER_ITEMS.map((item) => (
              <div 
                key={`${item.symbol}-${i}`} 
                className="flex items-center gap-4 px-8 border-r border-white/10 h-16 group hover:bg-white text-white hover:text-black transition-colors cursor-pointer"
              >
                <span className="font-bold text-sm tracking-wider">{item.symbol}</span>
                <span className="text-sm font-mono opacity-60">{item.price}</span>
                <span className="text-xs font-mono flex items-center gap-1">
                  {item.change}
                  <ArrowUpRight size={12} />
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
