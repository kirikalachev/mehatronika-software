"use client"

import { useEffect, useRef } from "react"
import type { SensorReading, Robot } from "@/lib/types"
import { formatTime } from "@/lib/mock-data"

interface Props {
  readings: SensorReading[]
  robots: Robot[]
}

function getColor(value: number): string {
  if (value > 25) return "#ef4444"
  if (value > 22) return "#f59e0b"
  return "#00d4aa"
}

export default function MapView({ readings, robots }: Props) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)

  useEffect(() => {
    let L: any

    const initMap = async () => {
      L = await import("leaflet")

      if (!mapInstanceRef.current && mapRef.current) {
        mapInstanceRef.current = L.map(mapRef.current, {
          center: [44.16, 28.66],
          zoom: 8,
          zoomControl: true,
          attributionControl: false,
        })

        L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
          subdomains: "abcd",
        }).addTo(mapInstanceRef.current)
      }

      const map = mapInstanceRef.current
      if (!map) return

      const customIcon = (color: string) =>
        L.divIcon({
          className: "custom-marker",
          html: `<div style="
            width: 16px; height: 16px;
            background: ${color};
            border: 2px solid white;
            border-radius: 50%;
            box-shadow: 0 0 12px ${color}88;
          "></div>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8],
        })

      const markers = Object.fromEntries(
        robots.map((r) => [r.id, null as any])
      )

      robots.forEach((robot) => {
        const latest = readings
          .filter((rd) => rd.robotId === robot.id)
          .sort(
            (a, b) =>
              new Date(b.timestamp).getTime() -
              new Date(a.timestamp).getTime()
          )[0]

        if (latest) {
          const color = getColor(latest.temperature)
          if (markers[robot.id]) {
            markers[robot.id].setLatLng([latest.latitude, latest.longitude])
          } else {
            const marker = L.marker([latest.latitude, latest.longitude], {
              icon: customIcon(color),
            }).addTo(map)

            marker.bindPopup(
              `<div style="font-family:sans-serif;font-size:13px;color:#0b0f1a">
                <strong>${robot.name}</strong><br/>
                Temp: ${latest.temperature}°C<br/>
                pH: ${latest.pH}<br/>
                Depth: ${latest.depth}m<br/>
                ${formatTime(latest.timestamp)}
              </div>`
            )
            markers[robot.id] = marker
          }
        }
      })
    }

    initMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [readings, robots])

  return (
    <div className="rounded-xl border border-card-border bg-card overflow-hidden">
      <div ref={mapRef} className="h-[500px] w-full" />
    </div>
  )
}
