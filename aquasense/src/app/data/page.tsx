"use client"

import { useState } from "react"
import SensorChart from "@/components/SensorChart"
import {
  staticReadings,
  getReadingsByRobot,
  formatDate,
} from "@/lib/mock-data"
import type { SensorReading } from "@/lib/types"

type ParamKey = keyof Pick<
  SensorReading,
  "temperature" | "pH" | "dissolvedOxygen" | "turbidity" | "salinity"
>

const params: { key: ParamKey; label: string; color: string }[] = [
  { key: "temperature", label: "Температура", color: "#00d4aa" },
  { key: "pH", label: "pH", color: "#3b82f6" },
  { key: "dissolvedOxygen", label: "Разтворен O₂", color: "#8b5cf6" },
  { key: "turbidity", label: "Мътност", color: "#f59e0b" },
  { key: "salinity", label: "Соленост", color: "#ec4899" },
]

const robotIds = ["rov-1", "rov-2", "rov-3"]

function Stats({ readings, label }: { readings: SensorReading[]; label: string }) {
  const values = readings.map((r) => r[label as keyof SensorReading] as number)
  const mean = values.reduce((a, b) => a + b, 0) / values.length
  const sorted = [...values].sort((a, b) => a - b)
  const min = sorted[0]
  const max = sorted[sorted.length - 1]

  return (
    <div className="text-sm">
      <p><span className="text-muted">Мин: </span><span className="font-medium text-foreground">{min.toFixed(2)}</span></p>
      <p><span className="text-muted">Макс: </span><span className="font-medium text-foreground">{max.toFixed(2)}</span></p>
      <p><span className="text-muted">Средно: </span><span className="font-medium text-foreground">{mean.toFixed(2)}</span></p>
      <p><span className="text-muted">Брой: </span><span className="font-medium text-foreground">{values.length}</span></p>
    </div>
  )
}

export default function DataPage() {
  const [selectedParam, setSelectedParam] = useState<ParamKey>("temperature")
  const [selectedRobot, setSelectedRobot] = useState<string>("all")

  const filtered =
    selectedRobot === "all"
      ? staticReadings
      : getReadingsByRobot(staticReadings, selectedRobot)

  const recent = [...filtered]
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
    .slice(0, 10)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Анализ на данни</h1>
        <p className="text-sm text-muted mt-1">
          Детайлен анализ и сравнение на сензорни данни
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <select
          value={selectedParam}
          onChange={(e) => setSelectedParam(e.target.value as ParamKey)}
          className="rounded-lg border border-card-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
        >
          {params.map((p) => (
            <option key={p.key} value={p.key}>
              {p.label}
            </option>
          ))}
        </select>
        <select
          value={selectedRobot}
          onChange={(e) => setSelectedRobot(e.target.value)}
          className="rounded-lg border border-card-border bg-card px-3 py-2 text-sm text-foreground outline-none focus:border-accent"
        >
          <option value="all">Всички роботи</option>
          {robotIds.map((id) => (
            <option key={id} value={id}>
              {id.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-xl border border-card-border bg-card p-5">
        <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">
          {params.find((p) => p.key === selectedParam)?.label} във времето
        </h3>
        <SensorChart
          readings={filtered}
          parameter={selectedParam}
          color={params.find((p) => p.key === selectedParam)?.color}
          height={350}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {params.map((p) => (
          <div
            key={p.key}
            className={`rounded-xl border p-4 cursor-pointer transition-all ${
              selectedParam === p.key
                ? "border-accent bg-card"
                : "border-card-border bg-card hover:border-accent/30"
            }`}
            onClick={() => setSelectedParam(p.key)}
          >
            <div className="flex items-center gap-2 mb-3">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: p.color }}
              />
              <h4 className="text-sm font-medium text-foreground">
                {p.label}
              </h4>
            </div>
            <SensorChart
              readings={filtered.slice(-20)}
              parameter={p.key}
              color={p.color}
              height={80}
              showAxis={false}
            />
            <div className="mt-3">
              <Stats readings={filtered} label={p.key} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-card-border bg-card p-4">
        <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-3">
          Последни измервания
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-card-border text-muted">
                <th className="text-left py-2 pr-4 font-medium">Час</th>
                <th className="text-left py-2 pr-4 font-medium">Робот</th>
                <th className="text-right py-2 pr-4 font-medium">Темп</th>
                <th className="text-right py-2 pr-4 font-medium">pH</th>
                <th className="text-right py-2 pr-4 font-medium">O₂</th>
                <th className="text-right py-2 font-medium">Мътн</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((r) => (
                <tr
                  key={r.id}
                  className="border-b border-card-border/50 text-foreground"
                >
                  <td className="py-2 pr-4 text-muted">{formatDate(r.timestamp)}</td>
                  <td className="py-2 pr-4 font-medium text-accent">
                    {r.robotId}
                  </td>
                  <td className="py-2 pr-4 text-right">{r.temperature}°C</td>
                  <td className="py-2 pr-4 text-right">{r.pH}</td>
                  <td className="py-2 pr-4 text-right">
                    {r.dissolvedOxygen}
                  </td>
                  <td className="py-2 text-right">{r.turbidity} NTU</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
