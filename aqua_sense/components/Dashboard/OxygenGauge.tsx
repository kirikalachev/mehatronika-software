"use client";

import { useMemo } from "react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { OxygenHour, MonitoringZone } from "@/lib/types";
import { getAverageOxygen, oxygenHistory24h } from "@/lib/mockData";

interface OxygenGaugeProps {
  zones: MonitoringZone[];
}

function getStatus(avg: number): { label: string; color: string } {
  if (avg < 4) return { label: "HYPOXIC RISK", color: "#ef4444" };
  if (avg < 6) return { label: "SUBOPTIMAL", color: "#f59e0b" };
  return { label: "HEALTHY", color: "#10b981" };
}

function getTrend(data: OxygenHour[]): { arrow: string; label: string } {
  if (data.length < 2) return { arrow: "→", label: "stable" };
  const first = data[0].value;
  const last = data[data.length - 1].value;
  if (last > first + 0.3) return { arrow: "↑", label: "improving" };
  if (last < first - 0.3) return { arrow: "↓", label: "declining" };
  return { arrow: "→", label: "stable" };
}

function GaugeSVG({ value, color }: { value: number; color: string }) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const maxVal = 12;
  const offset = circumference * (1 - value / maxVal);

  return (
    <svg viewBox="0 0 170 120" className="w-full h-auto">
      <path
        d={`M 15 100 A ${radius} ${radius} 0 1 1 155 100`}
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth={14}
        strokeLinecap="round"
      />
      <path
        d={`M 15 100 A ${radius} ${radius} 0 1 1 155 100`}
        fill="none"
        stroke={color}
        strokeWidth={14}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 1s ease, stroke 0.5s ease" }}
      />
      <text
        x={85}
        y={85}
        textAnchor="middle"
        fill="white"
        fontFamily="'JetBrains Mono', monospace"
        fontSize={28}
        fontWeight={500}
      >
        {value.toFixed(1)}
      </text>
      <text
        x={85}
        y={105}
        textAnchor="middle"
        fill="#94a3b8"
        fontFamily="'Space Grotesk', sans-serif"
        fontSize={10}
      >
        mg/L
      </text>
    </svg>
  );
}

export default function OxygenGauge({ zones }: OxygenGaugeProps) {
  const avg = useMemo(() => getAverageOxygen(zones), [zones]);
  const status = getStatus(avg);
  const trend = getTrend(oxygenHistory24h);

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) => {
    if (active && payload?.length) {
      return (
        <div className="bg-navy/95 border border-electric/30 rounded-lg px-3 py-2 text-xs font-mono">
          <div className="text-gray-400">{label}</div>
          <div className="text-white">{payload[0].value} mg/L</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading font-bold text-sm text-white">
          Dissolved Oxygen Monitor
        </h2>
        <span
          className="text-[10px] font-bold px-2 py-0.5 rounded font-mono"
          style={{ background: `${status.color}22`, color: status.color, border: `1px solid ${status.color}44` }}
        >
          {status.label}
        </span>
      </div>

      <GaugeSVG value={avg} color={status.color} />

      <div className="flex items-center justify-center gap-2 mt-2 mb-4">
        <span className="text-xl" style={{ color: status.color }}>
          {trend.arrow}
        </span>
        <span className="text-xs text-gray-400 font-mono">{trend.label}</span>
      </div>

      <div className="mb-3">
        <div className="text-[10px] text-gray-500 uppercase mb-1">
          24h Oxygen Trend
        </div>
        <div className="h-16">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={oxygenHistory24h}>
              <defs>
                <linearGradient id="oxyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={status.color} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={status.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="hour" hide />
              <YAxis hide domain={["dataMin - 0.5", "dataMax + 0.5"]} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke={status.color}
                strokeWidth={2}
                fill="url(#oxyGrad)"
                isAnimationActive
                animationDuration={800}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="text-[10px] text-amber font-mono">
        ⚠️ 2 zones showing hypoxic conditions below 10m depth
      </div>
    </div>
  );
}
