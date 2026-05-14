"use client";

import { monthlyData, monitoringZones } from "@/lib/mockData";

function getPollutionColor(value: number): string {
  if (value > 7) return "rgba(239,68,68,0.4)";
  if (value > 4) return "rgba(245,158,11,0.35)";
  return "rgba(16,185,129,0.3)";
}

function getPollutionTextColor(value: number): string {
  if (value > 7) return "#ef4444";
  if (value > 4) return "#f59e0b";
  return "#10b981";
}

export default function HeatmapTable() {
  const months = monthlyData.map((m) => m.month);

  return (
    <div className="glass-card p-5">
      <h2 className="font-heading font-bold text-sm text-white mb-4">
        Pollution Index Heatmap — Zone × Month
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-xs font-mono">
          <thead>
            <tr>
              <th className="text-left text-gray-500 py-2 pr-4">Zone</th>
              {months.map((m) => (
                <th key={m} className="text-center text-gray-500 py-2 px-2">
                  {m.slice(0, 3)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {monitoringZones.map((zone) => {
              const zoneEntries = monthlyData.map((m) =>
                m.zones.find((z) => z.zoneId === zone.id)
              );
              return (
                <tr key={zone.id}>
                  <td className="text-gray-300 py-2 pr-4 text-[11px] whitespace-nowrap">
                    {zone.name}
                  </td>
                  {zoneEntries.map((entry, i) => {
                    if (!entry) return null;
                    const val = entry.pollution;
                    return (
                      <td
                        key={i}
                        className="text-center py-2 px-2 rounded"
                        style={{
                          background: getPollutionColor(val),
                          color: getPollutionTextColor(val),
                        }}
                      >
                        {val.toFixed(1)}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex gap-4 mt-4 justify-center text-[10px] text-gray-500 font-mono">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded inline-block" style={{ background: "rgba(16,185,129,0.4)" }} /> Low (&lt;4)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded inline-block" style={{ background: "rgba(245,158,11,0.35)" }} /> Moderate (4-7)
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded inline-block" style={{ background: "rgba(239,68,68,0.4)" }} /> High (&gt;7)
        </span>
      </div>
    </div>
  );
}
