"use client";
import { motion } from "framer-motion";
import { BrainCircuit, Activity, ShieldCheck, Sparkles } from "lucide-react";
import DemoCard from "./DemoCard";

export default function DemoSection() {
  const stats = [
    { icon: <BrainCircuit size={18}/>, label: "Neural Process", val: "Active" },
    { icon: <Activity size={18}/>, label: "Data Stream", val: "Encrypted" },
    { icon: <ShieldCheck size={18}/>, label: "Accuracy", val: "99.2%" }
  ];

  return (
    <section id="demo" className="relative py-32 px-6">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/5 blur-[150px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 text-cyan-400 font-mono text-xs tracking-[0.5em] uppercase mb-4"
          >
            <Sparkles size={14} /> Neural Diagnostics v2
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white italic">
            Live AI <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-indigo-500">Analysis</span>
          </h2>
        </header>

        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Sidebar Stats */}
          <div className="lg:col-span-4 space-y-4">
            {stats.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group flex items-center justify-between p-5 rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-xl hover:border-cyan-500/30 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="text-cyan-400 group-hover:scale-110 transition-transform">{item.icon}</div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/50">{item.label}</span>
                </div>
                <span className="text-xs font-mono text-cyan-400/80">{item.val}</span>
              </motion.div>
            ))}
          </div>

          {/* The Demo Card Container */}
          <div className="lg:col-span-8">
            <DemoCard riskValue={68} level="Moderate" />
          </div>
        </div>
      </div>
    </section>
  );
}