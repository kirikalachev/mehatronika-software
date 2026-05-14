"use client";

import {
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line,
  ComposedChart,
} from "recharts";
import { monthlyData } from "@/lib/mockData";

const amplitudeData = monthlyData.map((m) => {
  const oxygens = m.zones.map((z) => z.oxygen);
  const avg = oxygens.reduce((a, b) => a + b, 0) / oxygens.length;
  return {
    month: m.month,
    min: Math.min(...oxygens),
    max: Math.max(...oxygens),
    avg: Math.round(avg * 10) / 10,
  };
});

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-navy/95 border border-electric/30 rounded-lg px-4 py-3">
        <div className="font-heading font-bold text-sm text-white mb-2">{label}</div>
        {payload.map((p: { name: string; value: number; color: string }) => (
          <div key={p.name} className="text-xs font-mono" style={{ color: p.color }}>
            {p.name}: {p.value} mg/L
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AmplitudeChart() {
  return (
    <div className="glass-card p-5">
      <h2 className="font-heading font-bold text-sm text-white mb-4">
        Monthly Oxygen Amplitude
      </h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={amplitudeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="month" stroke="#94a3b8" tick={{ fontSize: 10 }} />
            <YAxis stroke="#94a3b8" tick={{ fontSize: 10 }} domain={[0, 12]} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="max"
              stroke="transparent"
              fill="#0ea5e9"
              fillOpacity={0.15}
            />
            <Area
              type="monotone"
              dataKey="min"
              stroke="transparent"
              fill="#0ea5e9"
              fillOpacity={0.05}
            />
            <Line
              type="monotone"
              dataKey="avg"
              stroke="#0ea5e9"
              strokeWidth={2}
              dot={{ r: 4, fill: "#0ea5e9" }}
              isAnimationActive
              animationDuration={800}
            />
            <Line
              type="monotone"
              dataKey="max"
              stroke="#22d3ee"
              strokeWidth={1}
              strokeDasharray="4 4"
              dot={false}
              isAnimationActive
              animationDuration={800}
            />
            <Line
              type="monotone"
              dataKey="min"
              stroke="#94a3b8"
              strokeWidth={1}
              strokeDasharray="4 4"
              dot={false}
              isAnimationActive
              animationDuration={800}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-3 justify-center text-[10px] text-gray-500 font-mono">
        <span className="flex items-center gap-1">
          <span className="w-3 h-0.5 bg-electric inline-block" /> Avg
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-0.5 bg-cyan inline-block border-dashed" style={{ borderTop: "1px dashed #22d3ee", height: 1 }} /> Max
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-0.5 bg-gray-400 inline-block border-dashed" style={{ borderTop: "1px dashed #94a3b8", height: 1 }} /> Min
        </span>
      </div>
    </div>
  );
}
