"use client";
import { Activity, Zap, Shield, Cpu, MousePointer2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: <Cpu size={32} />, title: "Neural Logic", desc: "AI-driven layout optimization.", color: "from-cyan-400 to-blue-600" },
  { icon: <Zap size={32} />, title: "Silky Motion", desc: "60fps liquid-smooth transitions.", color: "from-purple-500 to-pink-500" },
  { icon: <Shield size={32} />, title: "Code Integrity", desc: "Clean, SEO-optimized structures.", color: "from-amber-400 to-orange-500" },
  { icon: <Activity size={32} />, title: "Live Sync", desc: "Real-time data visualization.", color: "from-emerald-400 to-teal-600" },
];

export default function Features() {
  return (
    <section id="features" className="relative py-32 px-6 overflow-hidden bg-slate-950">
      
      {/* 1. Background Grid & Hanging Elements */}
      <div className="absolute inset-0 z-0 opacity-20 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-size-[4rem_4rem]" />
      
      {/* 2. Floating Decorative Shapes */}
      <motion.div 
        animate={{ y: [0, -40, 0], rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-[10%] w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full"
      />
      <motion.div 
        animate={{ x: [0, 30, 0], y: [0, 50, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-[5%] w-48 h-48 bg-purple-500/10 blur-[80px] rounded-full"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex items-center justify-center gap-2 text-cyan-400 font-mono text-[10px] tracking-[0.5em] uppercase"
          >
            <Sparkles size={12} /> System Capabilities
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter italic">
            Neural <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-indigo-500">Engines</span>
          </h2>
        </div>

        {/* 3. The Grid with Hanging Effect */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                type: "spring", 
                stiffness: 100, 
                damping: 20, 
                delay: i * 0.1 
              }}
              whileHover={{ y: -15 }}
              className="group relative"
            >
              {/* Card Decoration: The "Hanger" */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-px h-8 bg-linear-to-b from-transparent to-white/20 group-hover:to-cyan-400 transition-colors" />

              <div className="relative glass-card p-8 rounded-[2.5rem] bg-white/[0.03] border border-white/10 backdrop-blur-3xl overflow-hidden h-full flex flex-col items-center text-center group-hover:border-white/20 transition-all duration-500">
                
                {/* Glow Effect */}
                <div className={`absolute -inset-20 bg-linear-to-br ${f.color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-500`} />

                {/* Icon Circle */}
                <div className={`relative mb-6 p-5 rounded-2xl bg-linear-to-br ${f.color} text-white shadow-lg shadow-black/40 group-hover:scale-110 transition-transform duration-500`}>
                  {f.icon}
                  <MousePointer2 className="absolute -bottom-2 -right-2 text-white/40 opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
                </div>

                <h3 className="text-xl font-bold text-white mb-2 tracking-tight">{f.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>

                {/* Bottom Interactive Line */}
                <div className="mt-8 w-full h-px bg-white/5 relative overflow-hidden">
                  <motion.div 
                    initial={{ x: "-100%" }}
                    whileInView={{ x: "100%" }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className={`absolute inset-0 bg-linear-to-r ${f.color} opacity-40`} 
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}