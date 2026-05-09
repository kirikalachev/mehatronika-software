export interface SensorReading {
  id: string
  robotId: string
  timestamp: string
  latitude: number
  longitude: number
  depth: number
  temperature: number
  pH: number
  dissolvedOxygen: number
  turbidity: number
  salinity: number
  conductivity?: number
  notes?: string
}

export interface Robot {
  id: string
  name: string
  status: "online" | "idle" | "offline" | "error"
  battery: number
  lastPing: string
  currentDepth: number
  totalReadings: number
}

export interface Anomaly {
  id: string
  robotId: string
  parameter: keyof SensorReading
  value: number
  threshold: number
  message: string
  timestamp: string
  severity: "low" | "medium" | "high"
}
