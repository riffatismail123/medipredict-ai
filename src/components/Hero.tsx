"use client";
import { motion } from "framer-motion";
import { Sparkles, Activity, ShieldCheck, ChevronRight, Microscope, Pill, HeartPulse } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden bg-linear-to-br from-slate-50 via-white to-blue-50">
      
      {/* 1. Dynamic Colorful Medical "Elements" */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Abstract "Cell" - Soft Pink/Red */}
        <motion.div 
          animate={{ 
            y: [0, 40, 0],
            rotate: [0, 20, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] left-[10%] opacity-20"
        >
          <HeartPulse size={120} className="text-rose-500 blur-[2px]" />
        </motion.div>

        {/* Abstract "Pill" - Soft Blue */}
        <motion.div 
          animate={{ 
            y: [0, -60, 0],
            rotate: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[20%] left-[15%] opacity-20"
        >
          <Pill size={100} className="text-blue-500 blur-[1px]" />
        </motion.div>

        {/* Abstract "Microscope/Lab" - Soft Emerald */}
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 45, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[12%] opacity-15"
        >
          <Microscope size={140} className="text-emerald-500 blur-[3px]" />
        </motion.div>

        {/* Large Aesthetic Color Blobs */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-200/40 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-rose-100/50 blur-[120px] rounded-full" />
      </div>

      {/* 2. Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto">
        
        {/* Glass Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 inline-flex items-center gap-3 px-6 py-2 rounded-full bg-white/40 border border-blue-100 backdrop-blur-xl shadow-sm"
        >
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Next-Gen <span className="text-blue-600">Diagnostic Suite</span>
          </span>
        </motion.div>

        {/* Headline with Soft Gradient */}
       <motion.div className="text-center">
  {/* Main Heading */}
  <motion.h1
    initial={{ y: 30, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.8 }}
    className="text-6xl md:text-8xl font-extrabold tracking-tight mb-6"
    style={{ fontFamily: "'Poppins', sans-serif" }} // Same font for both words
  >
    MediPredict{" "}
    <span className="bg-linear-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
      AI
    </span>
  </motion.h1>

  {/* Subheading */}
  <motion.h2
    initial={{ y: 30, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.8, delay: 0.2 }}
    className="text-2xl md:text-3xl font-bold tracking-tight mb-3"
    style={{ fontFamily: "'Roboto Slab', serif" }} // Different font
  >
    <span className="bg-linear-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
      Smart Disease Risk Assessment Platform
    </span>
  </motion.h2>
    </motion.div>


        {/* Description */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-6 text-slate-500 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed"
        >
          Transforming clinical data into 
          <span className="text-slate-900 font-semibold"> life-saving insights</span>. 
          Experience the intersection of neural networks and modern medicine.
        </motion.p>

        {/* Vibrant CTA Buttons */}
        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-5"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
        >
         
        </motion.div>
      </div>

      {/* 3. Bottom Floating Glass Stats */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="absolute bottom-12 left-0 w-full flex justify-center px-6"
      >
        <div className="flex gap-8 md:gap-16 px-10 py-6 rounded-3xl bg-white/40 border border-white/60 backdrop-blur-2xl shadow-xl shadow-blue-900/5">
          {[
            { label: "Precision Rate", val: "99.4%", color: "text-emerald-600" },
            { label: "Analysis Time", val: "0.2ms", color: "text-blue-600" },
            { label: "Patient Data", val: "4.2PB", color: "text-indigo-600" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                {stat.label}
              </span>
              <span className={`text-xl font-bold ${stat.color}`}>{stat.val}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Light Overlay for Depth */}
      <div className="absolute top-0 left-0 w-full h-40 bg-linear-to-b from-white to-transparent pointer-events-none" />
    </section>
  );
}
