"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/10">
      <div className="flex items-center justify-between h-20 px-6 md:px-12">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-4 group">
          <div className="relative w-8 h-8">
            <Image 
              src="/sf.png" 
              alt="Airway" 
              fill
              className="object-contain transition-all duration-500"
            />
          </div>
          <span className="text-xl font-bold tracking-tight text-white font-sans uppercase">
            Airway
          </span>
        </Link>

        {/* Center: Nav Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-12">
          {["Governance", "Protocol", "Developers", "Community"].map((item) => (
            <Link
              key={item}
              href="#"
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors uppercase tracking-widest"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Right: Action (Desktop) */}
        <div className="hidden md:flex items-center">
          <button className="px-6 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors">
            Launch App
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-20 left-0 right-0 bg-black border-t border-white/10"
          >
            <div className="flex flex-col p-6">
              {["Governance", "Protocol", "Developers", "Community"].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="py-6 text-xl font-medium text-zinc-400 hover:text-white transition-colors uppercase tracking-widest border-b border-white/10"
                >
                  {item}
                </Link>
              ))}
              <button className="mt-8 w-full py-4 bg-white text-black font-bold uppercase tracking-widest">
                Launch App
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
