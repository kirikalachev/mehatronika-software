"use client"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Area,
  AreaChart,
} from "recharts"
import type { SensorReading } from "@/lib/types"
import { formatTime } from "@/lib/mock-data"

interface Props {
  readings: SensorReading[]
  parameter: keyof Pick<
    SensorReading,
    "temperature" | "pH" | "dissolvedOxygen" | "turbidity" | "salinity"
  >
  color?: string
  height?: number
  showAxis?: boolean
}

const labels: Record<string, string> = {
  temperature: "°C",
  pH: "",
  dissolvedOxygen: "mg/L",
  turbidity: "NTU",
  salinity: "PSU",
}

export default function SensorChart({
  readings,
  parameter,
  color = "#00d4aa",
  height = 180,
  showAxis = true,
}: Props) {
  const data = [...readings]
    .sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    )
    .map((r) => ({
      time: formatTime(r.timestamp),
      value: r[parameter] as number,
    }))

  if (!showAxis) {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="grad-spark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.2} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.5}
            fill="url(#grad-spark)"
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <XAxis
          dataKey="time"
          tick={{ fill: "#94a3b8", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          tick={{ fill: "#94a3b8", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          width={40}
          domain={["dataMin - 1", "dataMax + 1"]}
        />
        <Tooltip
          contentStyle={{
            background: "#131a2b",
            border: "1px solid #1e293b",
            borderRadius: 8,
            fontSize: 12,
            color: "#f1f5f9",
          }}
          labelStyle={{ color: "#94a3b8" }}
          formatter={(value: any) => [
            `${value} ${labels[parameter] ?? ""}`,
            parameter,
          ]}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4, fill: color }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
