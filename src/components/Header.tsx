"use client";
import { motion } from "framer-motion";
import { Dna, Fingerprint, Zap } from "lucide-react";

export default function Header() {
  return (
    <div className="fixed top-6 w-full z-100 px-6">
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="max-w-5xl mx-auto rounded-2xl border border-white/20 bg-white/60 backdrop-blur-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] overflow-hidden"
      >
        <nav className="flex justify-between items-center px-6 py-3">
          
          {/* Logo Section with Pulsing Icon */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-400 blur-md opacity-20 group-hover:opacity-50 transition-opacity" />
              <div className="relative w-10 h-10 bg-linear-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg transform group-hover:rotate-15 transition-transform">
                <Dna size={22} className="animate-pulse" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tighter text-slate-900 leading-none">
                MEDIPREDICT <span className="text-blue-600">AI</span>
              </span>
              <span className="text-[12px] font-bold text-slate-400 tracking-[0.2em] uppercase">
                riffat ismail
              </span>
            </div>
          </div>

          {/* Futuristic Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { name: "Intelligence", href: "#features" },
              { name: "Diagnostics", href: "#demo" },
              { name: "Network", href: "#contact" }
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-blue-600 transition-colors group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-4">
            <div className="h-6 w-px bg-slate-200 hidden sm:block" />
            <button className="relative group px-5 py-2.5 rounded-xl bg-slate-900 overflow-hidden transition-all active:scale-95">
              <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2 text-white text-xs font-bold tracking-wider">
                <Zap size={14} className="fill-current" />
                API ACCESS
              </span>
            </button>
          </div>

        </nav>

        {/* Bottom Decorative Scanning Line */}
        <motion.div 
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="h-px w-1/3 bg-linear-to-r from-transparent via-blue-500 to-transparent opacity-30"
        />
      </motion.header>
    </div>
  );
}