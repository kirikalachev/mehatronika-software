"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { MonitoringZone } from "@/lib/types";
import { getZoneColor } from "@/lib/colorScales";

const typeConfig: Record<
  string,
  { emoji: string; label: string; color: string }
> = {
  industrial: { emoji: "⚠️", label: "INDUSTRIAL", color: "#f59e0b" },
  eutrophication: { emoji: "🌿", label: "EUTROPHICATION", color: "#10b981" },
  clean: { emoji: "✅", label: "CLEAN", color: "#22d3ee" },
  pollution: { emoji: "🚨", label: "POLLUTION", color: "#ef4444" },
};

interface ZonePopupProps {
  zone: MonitoringZone;
  overlay: string | null;
}

export default function ZonePopup({ zone, overlay }: ZonePopupProps) {
  const [showDepth, setShowDepth] = useState(false);
  const tc = typeConfig[zone.type] ?? typeConfig.industrial;

  const indicator = overlay ?? "oxygen";
  const depthData = [...zone.data.depth_profile].reverse();

  return (
    <div className="font-heading" style={{ minWidth: 280, maxWidth: 340 }}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-bold text-white leading-tight">
          {zone.name}
        </h3>
      </div>
      <span
        className="inline-block text-[10px] font-bold px-2 py-0.5 rounded mb-3"
        style={{
          background: `${tc.color}22`,
          color: tc.color,
          border: `1px solid ${tc.color}44`,
        }}
      >
        {tc.emoji} {tc.label}
      </span>

      <div className="grid grid-cols-3 gap-1.5 mb-3">
        <Reading label="Oxygen" value={zone.data.oxygen} unit="mg/L" indicator="oxygen" />
        <Reading label="Chlorophyll" value={zone.data.chlorophyll} unit="µg/L" indicator="chlorophyll" />
        <Reading label="Turbidity" value={zone.data.turbidity} unit="NTU" indicator="turbidity" />
        <Reading label="Pollution" value={zone.data.pollution} unit="/10" indicator="pollution" />
        <Reading label="Temp" value={zone.data.temperature} unit="°C" />
        <Reading label="Salinity" value={zone.data.salinity} unit="PSU" />
      </div>

      <p className="text-[10px] text-gray-400 leading-relaxed mb-3">
        {zone.data.description}
      </p>

      <button
        onClick={() => setShowDepth(!showDepth)}
        className="text-[11px] text-electric hover:text-cyan transition-colors font-semibold"
      >
        📊 {showDepth ? "Hide" : "Show"} Depth Profile
      </button>

      {showDepth && (
        <div className="mt-3" style={{ height: 180 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={depthData}
              margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis
                dataKey={indicator === "chlorophyll" ? "chlorophyll" : indicator}
                stroke="#94a3b8"
                tick={{ fontSize: 10 }}
                type="number"
                domain={["auto", "auto"]}
              />
              <YAxis
                dataKey="depth"
                stroke="#94a3b8"
                tick={{ fontSize: 10 }}
                reversed
                label={{
                  value: "Depth (m)",
                  angle: -90,
                  position: "insideLeft",
                  style: { fill: "#94a3b8", fontSize: 10 },
                }}
              />
              <Line
                type="monotone"
                dataKey={
                  indicator === "chlorophyll" ? "chlorophyll" : indicator
                }
                stroke={getZoneColor(indicator, zone.data[indicator as keyof typeof zone.data] as number)}
                strokeWidth={2}
                dot={{ fill: getZoneColor(indicator, zone.data[indicator as keyof typeof zone.data] as number), r: 3 }}
                isAnimationActive
                animationDuration={500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

function Reading({
  label,
  value,
  unit,
  indicator,
}: {
  label: string;
  value: number;
  unit: string;
  indicator?: string;
}) {
  const color = indicator ? getZoneColor(indicator, value) : "#94a3b8";
  return (
    <div className="bg-white/5 rounded-lg p-1.5">
      <div className="text-[9px] text-gray-500 uppercase">{label}</div>
      <div className="font-mono text-sm font-medium" style={{ color }}>
        {value}{" "}
        <span className="text-[9px] text-gray-500">{unit}</span>
      </div>
    </div>
  );
}
