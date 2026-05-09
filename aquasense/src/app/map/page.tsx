"use client"

import dynamic from "next/dynamic"
import { staticReadings, robots } from "@/lib/mock-data"

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] rounded-xl border border-card-border bg-card flex items-center justify-center text-muted">
      Loading map...
    </div>
  ),
})

export default function MapPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Map View</h1>
        <p className="text-sm text-muted mt-1">
          ROV positions and sensor readings across the Black Sea
        </p>
      </div>

      <MapView readings={staticReadings} robots={robots} />

      <div className="rounded-xl border border-card-border bg-card p-4">
        <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-3">
          Legend
        </h3>
        <div className="flex flex-wrap gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full bg-[#ef4444]" />
            <span className="text-muted">&gt; 25°C</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full bg-[#f59e0b]" />
            <span className="text-muted">22–25°C</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full bg-[#00d4aa]" />
            <span className="text-muted">&lt; 22°C</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full bg-white border-2 border-white shadow-[0_0_8px_#00d4aa88]" />
            <span className="text-muted">Active ROV</span>
          </div>
        </div>
      </div>
    </div>
  )
}
