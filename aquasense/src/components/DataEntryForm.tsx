"use client"

import type { FormEvent } from "react"

export default function DataEntryForm() {
  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    alert("Reading submitted (demo mode)")
  }

  return (
    <div className="rounded-xl border border-card-border bg-card p-5">
      <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">
        Manual Data Entry
      </h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-muted mb-1">Robot</label>
            <select className="w-full rounded-lg border border-card-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-accent">
              <option>ROV-1</option>
              <option>ROV-2</option>
              <option>ROV-3</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">Depth (m)</label>
            <input
              type="number"
              step="0.1"
              placeholder="12.4"
              className="w-full rounded-lg border border-card-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-accent placeholder:text-muted/50"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-muted mb-1">
              Temperature (°C)
            </label>
            <input
              type="number"
              step="0.1"
              placeholder="22.4"
              className="w-full rounded-lg border border-card-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-accent placeholder:text-muted/50"
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">pH</label>
            <input
              type="number"
              step="0.01"
              placeholder="8.1"
              className="w-full rounded-lg border border-card-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-accent placeholder:text-muted/50"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-muted mb-1">
              Dissolved O₂ (mg/L)
            </label>
            <input
              type="number"
              step="0.01"
              placeholder="6.8"
              className="w-full rounded-lg border border-card-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-accent placeholder:text-muted/50"
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">
              Turbidity (NTU)
            </label>
            <input
              type="number"
              step="0.1"
              placeholder="2.1"
              className="w-full rounded-lg border border-card-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-accent placeholder:text-muted/50"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-muted mb-1">Latitude</label>
            <input
              type="number"
              step="0.0001"
              placeholder="44.1600"
              className="w-full rounded-lg border border-card-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-accent placeholder:text-muted/50"
            />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1">Longitude</label>
            <input
              type="number"
              step="0.0001"
              placeholder="28.6600"
              className="w-full rounded-lg border border-card-border bg-surface px-3 py-2 text-sm text-foreground outline-none focus:border-accent placeholder:text-muted/50"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-background transition-all hover:bg-accent/90"
        >
          Submit Reading
        </button>
      </form>
    </div>
  )
}
