"use client"

import MetricCard from "@/components/MetricCard"
import LiveFeed from "@/components/LiveFeed"
import SensorChart from "@/components/SensorChart"
import { staticReadings, robots, getLatestReading } from "@/lib/mock-data"

export default function DashboardPage() {
  const latest = staticReadings[staticReadings.length - 1]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Табло</h1>
        <p className="text-sm text-muted mt-1">
          Актуални екологични данни от Черно море
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
        <MetricCard
          label="Температура"
          value={latest.temperature}
          unit="°C"
          icon="🌡️"
          trend="up"
          status={latest.temperature > 25 ? "danger" : "normal"}
        />
        <MetricCard
          label="pH"
          value={latest.pH}
          unit=""
          icon="🧪"
          trend="stable"
        />
        <MetricCard
          label="Разтворен O₂"
          value={latest.dissolvedOxygen}
          unit="mg/L"
          icon="💨"
          trend="down"
          status={latest.dissolvedOxygen < 5 ? "danger" : "normal"}
        />
        <MetricCard
          label="Мътност"
          value={latest.turbidity}
          unit="NTU"
          icon="🌫️"
          trend="up"
          status={latest.turbidity > 4 ? "warning" : "normal"}
        />
        <MetricCard
          label="Соленост"
          value={latest.salinity}
          unit="PSU"
          icon="🧂"
          trend="stable"
        />
        <MetricCard
          label="Дълбочина"
          value={latest.depth}
          unit="m"
          icon="📏"
          trend="up"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-card-border bg-card p-4">
            <h3 className="text-sm font-semibold text-muted uppercase tracking-wider mb-4">
              Температура &mdash; Последни 24 часа
            </h3>
            <SensorChart
              readings={staticReadings}
              parameter="temperature"
              color="#00d4aa"
              height={280}
            />
          </div>
        </div>
        <LiveFeed readings={staticReadings} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {robots.map((robot) => {
          const reading = getLatestReading(staticReadings, robot.id)
          return (
            <div
              key={robot.id}
              className="rounded-xl border border-card-border bg-card p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-foreground">
                  {robot.name}
                </span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    robot.status === "online"
                      ? "bg-accent/10 text-accent"
                      : robot.status === "idle"
                        ? "bg-warning/10 text-warning"
                        : "bg-muted/10 text-muted"
                  }`}
                >
                  {robot.status === "online" ? "онлайн" : robot.status === "idle" ? "неактивен" : "офлайн"}
                </span>
              </div>
              {reading && (
                <SensorChart
                  readings={[reading]}
                  parameter="temperature"
                  color="#00d4aa"
                  height={60}
                  showAxis={false}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
