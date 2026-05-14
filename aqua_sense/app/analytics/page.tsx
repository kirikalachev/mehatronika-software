"use client";

import TrendsChart from "@/components/Analytics/TrendsChart";
import AmplitudeChart from "@/components/Analytics/AmplitudeChart";
import HeatmapTable from "@/components/Analytics/HeatmapTable";
import CorrelationPlot from "@/components/Analytics/CorrelationPlot";
import ZoneComparison from "@/components/Analytics/ZoneComparison";

export default function AnalyticsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-xl font-bold text-white">
          Environmental Analytics — Black Sea Varna Coast
        </h1>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-gray-500 font-mono">Date Range:</span>
          <div className="glass-card px-3 py-1.5 text-xs font-mono text-gray-300">
            Jan 2024 — Jun 2024
          </div>
        </div>
      </div>

      <TrendsChart />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AmplitudeChart />
        <CorrelationPlot />
      </div>

      <HeatmapTable />
      <ZoneComparison />
    </div>
  );
}
