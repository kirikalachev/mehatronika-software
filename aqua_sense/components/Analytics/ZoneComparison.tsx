"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { monthlyData, monitoringZones } from "@/lib/mockData";

const zoneColors: Record<string, string> = {
  "zone-1": "#0ea5e9",
  "zone-2": "#10b981",
  "zone-3": "#f59e0b",
  "zone-4": "#ef4444",
};

const indicators = [
  { key: "oxygen", label: "O₂ (mg/L)" },
  { key: "chlorophyll", label: "Chl (µg/L)" },
  { key: "turbidity", label: "Turb (NTU)" },
  { key: "pollution", label: "Poll (/10)" },
];

const latestMonth = monthlyData[monthlyData.length - 1];

const comparisonData = indicators.map((ind) => {
  const entry: Record<string, string | number> = { indicator: ind.label };
  monitoringZones.forEach((zone) => {
    const ze = latestMonth.zones.find((z) => z.zoneId === zone.id);
    entry[zone.id] = ze ? (ze as unknown as Record<string, number>)[ind.key] : 0;
  });
  return entry;
});

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-navy/95 border border-electric/30 rounded-lg px-4 py-3">
        <div className="font-heading text-xs font-bold text-white mb-2">{label}</div>
        {payload.map((p: { name: string; value: number; color: string }) => (
          <div key={p.name} className="text-[10px] font-mono" style={{ color: p.color }}>
            {p.name}: {p.value}
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function ZoneComparison() {
  return (
    <div className="glass-card p-5">
      <h2 className="font-heading font-bold text-sm text-white mb-4">
        Zone Comparison — Latest Month (June)
      </h2>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={comparisonData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="indicator" stroke="#94a3b8" tick={{ fontSize: 10 }} />
            <YAxis stroke="#94a3b8" tick={{ fontSize: 10 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(value) => (
                <span className="text-xs font-mono text-gray-300">
                  {monitoringZones.find((z) => z.id === value)?.name ?? value}
                </span>
              )}
            />
            {monitoringZones.map((zone) => (
              <Bar
                key={zone.id}
                dataKey={zone.id}
                fill={zoneColors[zone.id]}
                isAnimationActive
                animationDuration={800}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
