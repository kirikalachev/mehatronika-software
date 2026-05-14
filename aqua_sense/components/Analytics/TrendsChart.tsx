"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useState } from "react";
import { monthlyData } from "@/lib/mockData";

const indicators = [
  { key: "oxygen", label: "Dissolved Oxygen", color: "#0ea5e9" },
  { key: "chlorophyll", label: "Chlorophyll", color: "#10b981" },
  { key: "turbidity", label: "Turbidity", color: "#f59e0b" },
  { key: "salinity", label: "Salinity", color: "#8b5cf6" },
  { key: "pollution", label: "Pollution Index", color: "#ef4444" },
];

export default function TrendsChart() {
  const [hidden, setHidden] = useState<Set<string>>(new Set());

  const avgData = monthlyData.map((m) => {
    const entry: Record<string, number | string> = { month: m.month };
    const sum: Record<string, number> = {};
    const count: Record<string, number> = {};
    m.zones.forEach((z) => {
      for (const ind of indicators) {
        const k = ind.key;
        sum[k] = (sum[k] ?? 0) + (z as unknown as Record<string, number>)[k];
        count[k] = (count[k] ?? 0) + 1;
      }
    });
    for (const k of Object.keys(sum)) {
      entry[k] = Math.round((sum[k] / count[k]) * 10) / 10;
    }
    return entry;
  });

  const toggleLine = (key: string) => {
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-navy/95 border border-electric/30 rounded-lg px-4 py-3">
        <div className="font-heading font-bold text-sm text-white mb-2">{label}</div>
        {payload.map((p: { name: string; value: number; color: string }) => (
            <div key={p.name} className="text-xs font-mono flex items-center gap-2" style={{ color: p.color }}>
              <span className="w-2 h-2 rounded-full inline-block" style={{ background: p.color }} />
              {p.name}: {p.value}
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card p-5">
      <h2 className="font-heading font-bold text-sm text-white mb-4">
        Monthly Parameter Trends
      </h2>

      <div className="flex flex-wrap gap-3 mb-4">
        {indicators.map((ind) => (
          <button
            key={ind.key}
            onClick={() => toggleLine(ind.key)}
            className={`text-xs font-mono px-2 py-1 rounded transition-all ${
              hidden.has(ind.key)
                ? "bg-white/5 text-gray-600 line-through"
                : "text-white"
            }`}
            style={
              !hidden.has(ind.key)
                ? { background: `${ind.color}22`, border: `1px solid ${ind.color}44` }
                : {}
            }
          >
            {ind.label}
          </button>
        ))}
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={avgData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="month" stroke="#94a3b8" tick={{ fontSize: 11 }} />
            <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {indicators
              .filter((ind) => !hidden.has(ind.key))
              .map((ind) => (
                <Line
                  key={ind.key}
                  type="monotone"
                  dataKey={ind.key}
                  name={ind.label}
                  stroke={ind.color}
                  strokeWidth={2}
                  dot={{ r: 3, fill: ind.color }}
                  isAnimationActive
                  animationDuration={800}
                />
              ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
