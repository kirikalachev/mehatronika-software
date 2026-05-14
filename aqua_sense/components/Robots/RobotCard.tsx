"use client";

import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { ROVData } from "@/lib/types";

function createRobotIcon(status: string): L.DivIcon {
  return L.divIcon({
    className: "",
    html: `
      <div style="position:relative;width:16px;height:16px">
        <div style="position:absolute;inset:0;border-radius:50%;background:${
          status === "ACTIVE" ? "#22d3ee" : "#f59e0b"
        };box-shadow:0 0 6px ${
      status === "ACTIVE" ? "#22d3ee" : "#f59e0b"
    };"></div>
      </div>
    `,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });
}

function MiniMap({ robot, className }: { robot: ROVData; className?: string }) {
  const icon = useMemo(() => createRobotIcon(robot.status), [robot.status]);

  return (
    <div className={`rounded-lg overflow-hidden border border-white/10 ${className ?? ""}`}>
      <MapContainer
        center={[robot.lat, robot.lng]}
        zoom={13}
        className="w-full"
        style={{ height: 150 }}
        zoomControl={false}
        dragging={false}
        scrollWheelZoom={false}
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <Marker position={[robot.lat, robot.lng]} icon={icon}>
          <Popup>
            <div className="text-xs font-mono text-navy">{robot.name}</div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

const sensorLabels: Record<string, { label: string; ok: boolean }> = {
  o2: { label: "O₂ sensor", ok: true },
  ph: { label: "pH sensor", ok: true },
  turbidity: { label: "Turbidity", ok: true },
  camera: { label: "Camera", ok: false },
};

function getMinutesAgo(ts: string): number {
  const then = new Date(ts).getTime();
  const now = Date.now();
  return Math.max(0, Math.floor((now - then) / 60000));
}

interface RobotCardProps {
  robot: ROVData;
}

export default function RobotCard({ robot }: RobotCardProps) {
  const [minutes, setMinutes] = useState(() => getMinutesAgo(robot.lastTransmission));

  useEffect(() => {
    const id = setInterval(() => {
      setMinutes(getMinutesAgo(robot.lastTransmission));
    }, 30000);
    return () => clearInterval(id);
  }, [robot.lastTransmission]);

  const statusColor = robot.status === "ACTIVE" ? "#10b981" : robot.status === "STANDBY" ? "#f59e0b" : "#94a3b8";

  return (
    <div className="glass-card p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-heading font-bold text-sm text-white">
            {robot.name}
          </h3>
          <span className="text-[10px] text-gray-500 font-mono">{robot.model}</span>
        </div>
        <span
          className="text-[10px] font-bold px-2 py-0.5 rounded font-mono"
          style={{
            background: `${statusColor}22`,
            color: statusColor,
            border: `1px solid ${statusColor}44`,
          }}
        >
          {robot.status}
        </span>
      </div>

      <MiniMap robot={robot} className="w-full" />

      <div className="space-y-2">
        <div>
          <div className="flex items-center justify-between text-[10px] text-gray-500 mb-1">
            <span>Battery</span>
            <span className="font-mono">{robot.battery}%</span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${robot.battery}%`,
                background: robot.battery > 60 ? "#10b981" : robot.battery > 20 ? "#f59e0b" : "#ef4444",
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
          <div>
            <span className="text-gray-500">Depth: </span>
            <span className="text-white">{robot.depth}m</span>
          </div>
          <div>
            <span className="text-gray-500">Coords: </span>
            <span className="text-white">
              {robot.lat.toFixed(3)}, {robot.lng.toFixed(3)}
            </span>
          </div>
        </div>

        <div className="text-[10px] font-mono">
          <span className="text-gray-500">Mission: </span>
          <span className="text-cyan">{robot.mission}</span>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {Object.entries(robot.sensors).map(([key, ok]) => {
            const info = sensorLabels[key];
            return (
              <span
                key={key}
                className="text-[9px] font-mono px-1.5 py-0.5 rounded"
                style={{
                  background: ok ? "rgba(16,185,129,0.15)" : "rgba(245,158,11,0.15)",
                  color: ok ? "#10b981" : "#f59e0b",
                  border: `1px solid ${ok ? "rgba(16,185,129,0.3)" : "rgba(245,158,11,0.3)"}`,
                }}
              >
                {ok ? "✅" : "⚠️"} {info.label}
              </span>
            );
          })}
        </div>

        <div className="text-[9px] text-gray-600 font-mono">
          Last transmission: {minutes} min ago
        </div>
      </div>
    </div>
  );
}
