"use client";
import { motion } from "framer-motion";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import { AlertCircle, Activity } from "lucide-react";
import "react-circular-progressbar/dist/styles.css";

interface DemoCardProps {
  riskValue: number;
  level: string;
}

export default function DemoCard({ riskValue, level }: DemoCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      className="relative p-px rounded-[3rem] bg-linear-to-br from-white/20 via-cyan-500/40 to-transparent shadow-2xl"
    >
      <div className="relative bg-slate-950/90 backdrop-blur-3xl rounded-[2.9rem] p-8 md:p-12 overflow-hidden">
        
        {/* Silky Scanning Effect */}
        <motion.div 
          animate={{ top: ["0%", "100%", "0%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-[2px] bg-linear-to-r from-transparent via-cyan-400/50 to-transparent z-20 pointer-events-none"
        />

        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Progress Section */}
          <div className="relative w-44 h-44 shrink-0">
            <div className="absolute inset-0 bg-cyan-500/15 blur-3xl rounded-full" />
            <CircularProgressbar
              value={riskValue}
              text={`${riskValue}%`}
              strokeWidth={10}
              styles={buildStyles({
                pathColor: "#22d3ee",
                textColor: "#fff",
                trailColor: "rgba(255,255,255,0.05)",
                pathTransitionDuration: 2,
              })}
            />
          </div>

          {/* Details Section */}
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div>
              <p className="text-white/40 font-mono text-[10px] tracking-[0.3em] uppercase mb-1">Diagnosis Core</p>
              <h4 className="text-3xl font-black text-white italic">
                Diabetes Risk: <span className="text-cyan-400">{level}</span>
              </h4>
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex gap-4 items-start text-left">
              <AlertCircle className="text-amber-500 shrink-0" size={18} />
              <p className="text-xs text-amber-200/70 leading-relaxed">
                <span className="font-bold text-amber-400 uppercase">Protocol:</span> Increase cardio activity and sync blood sugar data daily.
              </p>
            </div>
          </div>
        </div>

        {/* Decorative Background Icon */}
        <Activity size={120} className="absolute -bottom-10 -right-10 text-white/[0.03] -rotate-12" />
      </div>
    </motion.div>
  );
}