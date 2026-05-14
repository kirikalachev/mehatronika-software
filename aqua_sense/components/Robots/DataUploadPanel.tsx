"use client";

import { useState } from "react";

export default function DataUploadPanel() {
  const [status, setStatus] = useState<"idle" | "uploading" | "complete">(
    "idle"
  );
  const [progress, setProgress] = useState(0);

  const handleUpload = () => {
    setStatus("uploading");
    setProgress(0);
    const start = Date.now();
    const duration = 2000;

    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        requestAnimationFrame(tick);
      } else {
        setStatus("complete");
      }
    };
    requestAnimationFrame(tick);
  };

  return (
    <div className="glass-card p-5">
      <h2 className="font-heading font-bold text-sm text-white mb-4">
        Data Upload
      </h2>

      {status === "idle" && (
        <button
          onClick={handleUpload}
          className="w-full py-3 px-4 rounded-lg bg-electric/20 border border-electric/30 text-electric text-xs font-mono font-semibold hover:bg-electric/30 transition-colors"
        >
          📤 Upload CSV from ROV
        </button>
      )}

      {status === "uploading" && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
            <span>Uploading...</span>
            <span>{progress}%</span>
          </div>
          <div className="h-3 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-electric transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {status === "complete" && (
        <div className="text-center">
          <div className="text-emerald text-lg mb-1">✅</div>
          <div className="text-xs font-mono text-emerald">
            47 data points imported successfully
          </div>
          <button
            onClick={() => setStatus("idle")}
            className="mt-3 text-[10px] text-gray-500 hover:text-gray-300 font-mono underline"
          >
            Upload another file
          </button>
        </div>
      )}
    </div>
  );
}
