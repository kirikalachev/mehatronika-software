"use client"

import RobotPanel from "@/components/RobotPanel"
import DataEntryForm from "@/components/DataEntryForm"
import LiveFeed from "@/components/LiveFeed"
import { robots, staticReadings, getLatestReading } from "@/lib/mock-data"

export default function ROVPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Състояние на ROV</h1>
        <p className="text-sm text-muted mt-1">
          Наблюдение и управление на подводни роботи
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {robots.map((robot) => (
          <RobotPanel
            key={robot.id}
            robot={robot}
            latestReading={getLatestReading(staticReadings, robot.id)}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DataEntryForm />
        <LiveFeed readings={staticReadings} />
      </div>
    </div>
  )
}
