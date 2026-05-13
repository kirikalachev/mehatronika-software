"use client"

import type { Robot, SensorReading } from "@/lib/types"
import { formatTime } from "@/lib/mock-data"

interface Props {
  robot: Robot
  latestReading?: SensorReading
}

export default function RobotPanel({ robot, latestReading }: Props) {
  const statusColor: Record<string, string> = {
    online: "bg-accent shadow-[0_0_8px_#00d4aa66]",
    idle: "bg-warning shadow-[0_0_8px_#f59e0b66]",
    offline: "bg-muted",
    error: "bg-danger shadow-[0_0_8px_#ef444466]",
  }

  const batteryColor =
    robot.battery > 60
      ? "text-accent"
      : robot.battery > 30
        ? "text-warning"
        : "text-danger"

  return (
    <div className="rounded-xl border border-card-border bg-card p-5 transition-all hover:border-accent/30">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🛸</span>
          <div>
            <h3 className="font-semibold text-foreground">{robot.name}</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span
                className={`inline-block h-2 w-2 rounded-full ${statusColor[robot.status]}`}
              />
              <span className="text-xs text-muted">
                {robot.status === "online" ? "онлайн" : robot.status === "idle" ? "неактивен" : robot.status === "offline" ? "офлайн" : "грешка"}
              </span>
            </div>
          </div>
        </div>
        <span className={`text-sm font-medium ${batteryColor}`}>
          {robot.battery}%
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div>
          <span className="text-muted text-xs">Последен сигнал</span>
          <p className="text-foreground font-medium">
            {formatTime(robot.lastPing)}
          </p>
        </div>
        <div>
          <span className="text-muted text-xs">Дълбочина</span>
          <p className="text-foreground font-medium">{robot.currentDepth}m</p>
        </div>
        <div>
          <span className="text-muted text-xs">Измервания</span>
          <p className="text-foreground font-medium">
            {robot.totalReadings}
          </p>
        </div>
        <div>
          <span className="text-muted text-xs">Батерия</span>
          <p className={`font-medium ${batteryColor}`}>{robot.battery}%</p>
        </div>
      </div>

      {latestReading && (
        <div className="border-t border-card-border pt-3 mt-1">
          <p className="text-xs text-muted mb-2 uppercase tracking-wider">
            Последно измерване
          </p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Темп</span>
              <span className="text-foreground font-medium">
                {latestReading.temperature}°C
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">pH</span>
              <span className="text-foreground font-medium">
                {latestReading.pH}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">O₂</span>
              <span className="text-foreground font-medium">
                {latestReading.dissolvedOxygen} mg/L
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Мътн</span>
              <span className="text-foreground font-medium">
                {latestReading.turbidity} NTU
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
