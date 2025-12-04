import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="flex flex-col md:flex-row min-h-[400px]">
        {/* Left: Branding */}
        <div className="flex-1 p-12 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 font-sans">
              AIRWAY
            </h2>
            <p className="text-zinc-500 font-mono text-sm max-w-xs leading-relaxed">
              The premier protocol for synthetic real-world assets. Decentralized, transparent, and efficient.
            </p>
          </div>
          
          <div className="mt-12">
            <div className="text-xs text-zinc-600 font-mono uppercase tracking-widest mb-4">
              Status
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-sm font-bold">All Systems Operational</span>
            </div>
          </div>
        </div>

        {/* Right: Links Grid */}
        <div className="flex-[2] grid grid-cols-2 md:grid-cols-3">
          {[
            {
              category: "Protocol",
              links: ["Governance", "Docs", "Audits", "Bug Bounty"]
            },
            {
              category: "Ecosystem",
              links: ["Apps", "Grants", "Analytics", "Brand Assets"]
            },
            {
              category: "Connect",
              links: ["Twitter", "Discord", "Telegram", "Blog"]
            }
          ].map((column, i) => (
            <div 
              key={column.category} 
              className={`p-12 border-b md:border-b-0 ${i !== 2 ? 'border-r' : ''} border-white/10 hover:bg-white/5 transition-colors`}
            >
              <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-8">
                {column.category}
              </h3>
              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link}>
                    <Link 
                      href="#" 
                      className="group flex items-center gap-2 text-lg font-bold hover:text-zinc-300 transition-colors"
                    >
                      {link}
                      <ArrowUpRight 
                        size={12} 
                        className="opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" 
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="border-t border-white/10 p-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-600">
        <div>
          © {new Date().getFullYear()} AIRWAY FOUNDATION. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-white transition-colors">PRIVACY POLICY</Link>
          <Link href="#" className="hover:text-white transition-colors">TERMS OF USE</Link>
        </div>
      </div>
    </footer>
  );
}
