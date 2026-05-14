"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
} from "recharts";
import { monitoringZones } from "@/lib/mockData";

function SensorCard({
  icon,
  label,
  value,
  unit,
  data,
  color,
}: {
  icon: string;
  label: string;
  value: number | string;
  unit: string;
  data?: { hour: string; value: number }[];
  color?: string;
}) {
  return (
    <div className="glass-card p-4 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <span className="text-lg">{icon}</span>
        <span className="text-[10px] text-gray-500 uppercase font-mono">
          {label}
        </span>
      </div>
      <div className="font-mono text-2xl font-medium text-white" style={color ? { color } : {}}>
        {value}
        <span className="text-xs text-gray-500 ml-1">{unit}</span>
      </div>
      {data && (
        <div className="h-8 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id={`grad-${label}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color ?? "#0ea5e9"} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={color ?? "#0ea5e9"} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="value"
                stroke={color ?? "#0ea5e9"}
                strokeWidth={1.5}
                fill={`url(#grad-${label})`}
                isAnimationActive
                animationDuration={800}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

function generateMiniData(base: number, variance: number) {
  return Array.from({ length: 12 }, (_, i) => ({
    hour: `${i * 2}:00`,
    value: Math.round((base + (Math.random() - 0.5) * variance) * 10) / 10,
  }));
}

export default function SensorCards() {
  const z1 = monitoringZones[0];
  const [depth, setDepth] = useState(z1.data.depth_profile[2].depth);

  useEffect(() => {
    const id = setInterval(() => {
      setDepth((prev) => {
        const delta = (Math.random() - 0.5) * 0.2;
        return Math.round(Math.max(0, Math.min(30, prev + delta)) * 10) / 10;
      });
    }, 2000);
    return () => clearInterval(id);
  }, []);

  const tempData = useMemoData(22.4, 2);
  const salData = useMemoData(17.2, 0.5);
  const phData = useMemoData(7.8, 0.3);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <SensorCard
          icon="🌡️"
          label="Water Temperature"
          value={z1.data.temperature}
          unit="°C"
          data={tempData}
          color="#f59e0b"
        />
        <SensorCard
          icon="💧"
          label="Salinity"
          value={z1.data.salinity}
          unit="PSU"
          data={salData}
          color="#22d3ee"
        />
        <SensorCard
          icon="🌊"
          label="pH Level"
          value={z1.data.pH ?? 7.8}
          unit=""
          data={phData}
          color="#10b981"
        />
        <SensorCard
          icon="📍"
          label="ROV Depth"
          value={depth}
          unit="m"
          color="#0ea5e9"
        />
      </div>

      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] text-gray-500 uppercase font-mono">
            Last ROV Sample
          </span>
          <span className="text-[10px] text-gray-600 font-mono">
            2024-06-12T14:23:00
          </span>
        </div>
        <div className="text-xs text-gray-400 font-heading mb-2">
          Varna Port Industrial Zone
        </div>
        <div className="flex flex-wrap gap-2">
          <MiniBadge label="O₂" value={`${z1.data.oxygen} mg/L`} color="#0ea5e9" />
          <MiniBadge label="Chl" value={`${z1.data.chlorophyll} µg/L`} color="#10b981" />
          <MiniBadge label="Turb" value={`${z1.data.turbidity} NTU`} color="#f59e0b" />
          <MiniBadge label="Poll" value={`${z1.data.pollution}/10`} color="#ef4444" />
          <MiniBadge label="pH" value={`${z1.data.pH ?? 7.8}`} color="#8b5cf6" />
          <MiniBadge label="Temp" value={`${z1.data.temperature}°C`} color="#f97316" />
        </div>
      </div>
    </div>
  );
}

function MiniBadge({
  label,
  value,
  color,
}: {
  label: string;
  value: string;
  color: string;
}) {
  return (
    <span
      className="text-[10px] font-mono px-2 py-0.5 rounded"
      style={{ background: `${color}22`, color, border: `1px solid ${color}44` }}
    >
      {label}: {value}
    </span>
  );
}

function useMemoData(base: number, variance: number) {
  const [data] = useState(() => generateMiniData(base, variance));
  return data;
}
