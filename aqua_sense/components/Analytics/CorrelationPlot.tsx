"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceArea,
  ZAxis,
} from "recharts";
import { monthlyData } from "@/lib/mockData";

const zoneColors: Record<string, string> = {
  "zone-1": "#0ea5e9",
  "zone-2": "#10b981",
  "zone-3": "#f59e0b",
  "zone-4": "#ef4444",
};

const zoneNames: Record<string, string> = {
  "zone-1": "Varna Port",
  "zone-2": "Lake Estuary",
  "zone-3": "North Beach",
  "zone-4": "Asparuhovo",
};

const scatterData = monthlyData.flatMap((m) =>
  m.zones.map((z) => ({
    temperature: z.temperature,
    chlorophyll: z.chlorophyll,
    turbidity: z.turbidity,
    zone: zoneNames[z.zoneId] ?? z.zoneId,
    month: m.month,
    fill: zoneColors[z.zoneId] ?? "#0ea5e9",
  }))
);

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { payload: { zone: string; month: string; temperature: number; chlorophyll: number; turbidity: number } }[] }) => {
  if (active && payload?.length) {
    const d = payload[0].payload;
    return (
      <div className="bg-navy/95 border border-electric/30 rounded-lg px-4 py-3">
        <div className="font-heading text-xs font-bold text-white mb-1">
          {d.zone} — {d.month}
        </div>
        <div className="text-[10px] font-mono text-gray-300">
          Temp: {d.temperature}°C
        </div>
        <div className="text-[10px] font-mono text-gray-300">
          Chlorophyll: {d.chlorophyll} µg/L
        </div>
        <div className="text-[10px] font-mono text-gray-300">
          Turbidity: {d.turbidity} NTU
        </div>
      </div>
    );
  }
  return null;
};

export default function CorrelationPlot() {
  return (
    <div className="glass-card p-5">
      <h2 className="font-heading font-bold text-sm text-white mb-4">
        Parameter Correlation — Temp vs Chlorophyll
      </h2>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
            <XAxis
              dataKey="temperature"
              name="Temperature"
              unit="°C"
              stroke="#94a3b8"
              tick={{ fontSize: 10 }}
              domain={[5, 28]}
            />
            <YAxis
              dataKey="chlorophyll"
              name="Chlorophyll"
              unit="µg/L"
              stroke="#94a3b8"
              tick={{ fontSize: 10 }}
              domain={[0, 40]}
            />
            <ZAxis dataKey="turbidity" range={[30, 200]} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceArea
              x1={18}
              x2={28}
              y1={15}
              y2={40}
              fill="#ef4444"
              fillOpacity={0.08}
              stroke="#ef4444"
              strokeOpacity={0.2}
              strokeDasharray="4 4"
            />
            {["zone-1", "zone-2", "zone-3", "zone-4"].map((zoneId) => (
              <Scatter
                key={zoneId}
                name={zoneNames[zoneId]}
                data={scatterData.filter((d) => {
                  const zn = zoneNames[zoneId];
                  return d.zone === zn;
                })}
                fill={zoneColors[zoneId]}
                stroke="transparent"
                isAnimationActive
                animationDuration={800}
              />
            ))}
            <Legend
              formatter={(value) => (
                <span className="text-xs font-mono text-gray-300">{value}</span>
              )}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <div className="text-[10px] text-red/50 font-mono text-center mt-1">
        Shaded: Eutrophication Risk Zone
      </div>
    </div>
  );
}
