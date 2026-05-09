"use client"

import type { SensorReading } from "@/lib/types"
import { formatTime } from "@/lib/mock-data"

interface LiveFeedProps {
  readings: SensorReading[]
}

export default function LiveFeed({ readings }: LiveFeedProps) {
  const sorted = [...readings]
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
    .slice(0, 12)

  return (
    <div className="rounded-xl border border-card-border bg-card p-4">
      <h3 className="mb-3 text-sm font-semibold text-muted uppercase tracking-wider">
        Live Feed
      </h3>
      <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
        {sorted.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between rounded-lg bg-surface/50 px-3 py-2 text-sm"
          >
            <div className="flex items-center gap-2">
              <span className="font-medium text-accent">{r.robotId}</span>
              <span className="text-muted">{formatTime(r.timestamp)}</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-foreground">{r.temperature}°C</span>
              <span className="text-muted">pH {r.pH}</span>
              <span className="text-muted">{r.depth}m</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
