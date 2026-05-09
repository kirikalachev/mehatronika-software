import type { SensorReading, Robot, Anomaly } from "./types"

const now = new Date()

function minutesAgo(n: number): string {
  const d = new Date(now.getTime() - n * 60000)
  return d.toISOString()
}

export const robots: Robot[] = [
  {
    id: "rov-1",
    name: "ROV-1",
    status: "online",
    battery: 78,
    lastPing: minutesAgo(0),
    currentDepth: 12.4,
    totalReadings: 84,
  },
  {
    id: "rov-2",
    name: "ROV-2",
    status: "idle",
    battery: 92,
    lastPing: minutesAgo(2),
    currentDepth: 0,
    totalReadings: 32,
  },
  {
    id: "rov-3",
    name: "ROV-3",
    status: "online",
    battery: 54,
    lastPing: minutesAgo(0),
    currentDepth: 8.2,
    totalReadings: 61,
  },
]

const baseLat = 44.16
const baseLng = 28.66

function vary(value: number, pct: number): number {
  return value + (Math.random() - 0.5) * 2 * pct * value
}

export function generateReadings(count: number = 50): SensorReading[] {
  const readings: SensorReading[] = []
  for (let i = 0; i < count; i++) {
    const age = i * 3
    const robotId = robots[i % robots.length].id
    readings.push({
      id: `r-${i}`,
      robotId,
      timestamp: minutesAgo(age),
      latitude: vary(baseLat + (i % 3) * 0.02, 0.01),
      longitude: vary(baseLng + (i % 3) * 0.03, 0.01),
      depth: +vary(10 + (i % 3) * 4, 0.15).toFixed(1),
      temperature: +vary(22, 0.08).toFixed(1),
      pH: +vary(8.1, 0.03).toFixed(2),
      dissolvedOxygen: +vary(6.8, 0.1).toFixed(2),
      turbidity: +vary(2.1, 0.2).toFixed(2),
      salinity: +vary(18.2, 0.05).toFixed(1),
      conductivity: +vary(38000, 0.05).toFixed(0),
    })
  }
  return readings
}

export const staticReadings: SensorReading[] = generateReadings(50)

export const anomalies: Anomaly[] = [
  {
    id: "a-1",
    robotId: "rov-1",
    parameter: "temperature",
    value: 28.3,
    threshold: 26.0,
    message: "High temperature detected at ROV-1",
    timestamp: minutesAgo(5),
    severity: "high",
  },
  {
    id: "a-2",
    robotId: "rov-3",
    parameter: "turbidity",
    value: 5.8,
    threshold: 4.0,
    message: "Elevated turbidity near ROV-3",
    timestamp: minutesAgo(12),
    severity: "medium",
  },
  {
    id: "a-3",
    robotId: "rov-2",
    parameter: "pH",
    value: 7.2,
    threshold: 7.5,
    message: "pH below normal range at ROV-2",
    timestamp: minutesAgo(20),
    severity: "low",
  },
]

export function getLatestReading(
  readings: SensorReading[],
  robotId: string
): SensorReading | undefined {
  return readings
    .filter((r) => r.robotId === robotId)
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )[0]
}

export function getReadingsByRobot(
  readings: SensorReading[],
  robotId: string
): SensorReading[] {
  return readings
    .filter((r) => r.robotId === robotId)
    .sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    )
}

export function formatTime(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  })
}
