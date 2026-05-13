"use client"

import { motion } from "framer-motion"

interface MetricCardProps {
  label: string
  value: string | number
  unit: string
  icon: string
  trend?: "up" | "down" | "stable"
  status?: "normal" | "warning" | "danger"
}

export default function MetricCard({
  label,
  value,
  unit,
  icon,
  trend,
  status = "normal",
}: MetricCardProps) {
  const statusColor = {
    normal: "border-card-border",
    warning: "border-warning/50",
    danger: "border-danger/50",
  }

  const trendIcon = trend === "up" ? "↑" : trend === "down" ? "↓" : "→"

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border ${statusColor[status]} bg-card p-4 backdrop-blur-sm transition-all hover:border-accent/30`}
    >
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-muted">{label}</span>
        <span className="text-lg">{icon}</span>
      </div>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="text-3xl font-bold tracking-tight text-foreground">
          {value}
        </span>
        <span className="text-sm text-muted">{unit}</span>
      </div>
      {trend && (
        <div className="mt-1 flex items-center gap-1">
          <span
            className={`text-xs ${
              trend === "up"
                ? status === "danger"
                  ? "text-danger"
                  : "text-accent"
                : trend === "down"
                  ? status === "danger"
                    ? "text-accent"
                    : "text-danger"
                  : "text-muted"
            }`}
          >
            {trendIcon}
          </span>
          <span className="text-xs text-muted">Последни 24ч</span>
        </div>
      )}
    </motion.div>
  )
}
