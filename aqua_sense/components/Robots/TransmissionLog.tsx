"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ROVTransmission } from "@/lib/types";
import { rovTransmissions, generateNewTransmission } from "@/lib/mockData";
import { useEffect } from "react";

export default function TransmissionLog() {
  const [transmissions, setTransmissions] =
    useState<ROVTransmission[]>(rovTransmissions);

  useEffect(() => {
    const id = setInterval(() => {
      const newTx = generateNewTransmission();
      setTransmissions((prev) => [newTx, ...prev.slice(0, 19)]);
    }, 8000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading font-bold text-sm text-white">
          Recent Transmissions
        </h2>
        <span className="text-[10px] text-gray-500 font-mono">
          Live
          <span className="inline-block w-1.5 h-1.5 bg-emerald rounded-full ml-1 pulse-dot" />
        </span>
      </div>

      <div className="space-y-1 max-h-80 overflow-y-auto">
        <AnimatePresence initial={false}>
          {transmissions.map((tx, i) => (
            <motion.div
              key={tx.id}
              initial={i === 0 ? { opacity: 0, y: -10 } : { opacity: 1 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-3 text-[10px] font-mono py-1.5 px-2 rounded hover:bg-white/5 transition-colors"
            >
              <span className="text-gray-500 min-w-[60px]">
                {tx.timestamp.slice(11, 19)}
              </span>
              <span className="text-gray-300 min-w-[100px] truncate">
                {tx.zoneName}
              </span>
              <span className="text-electric">O₂:{tx.oxygen}</span>
              <span className="text-emerald">Chl:{tx.chlorophyll}</span>
              <span className="text-amber">Turb:{tx.turbidity}</span>
              <span className="text-gray-500">D:{tx.depth}m</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
