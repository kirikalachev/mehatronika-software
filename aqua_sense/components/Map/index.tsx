"use client";

import { useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Circle,
  Marker,
  Popup,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import OverlaySelector from "./OverlaySelector";
import ZonePopup from "./ZonePopup";
import { monitoringZones, rovData } from "@/lib/mockData";
import { getZoneColor, getIndicatorValue } from "@/lib/colorScales";
import { MonitoringZone } from "@/lib/types";

function createPulsingIcon(): L.DivIcon {
  return L.divIcon({
    className: "",
    html: `
      <div style="position:relative;width:24px;height:24px">
        <div style="position:absolute;inset:0;border-radius:50%;background:rgba(34,211,238,0.15);animation:pulse-ring 2s ease-out infinite;border:2px solid #22d3ee;"></div>
        <div style="position:absolute;inset:4px;border-radius:50%;background:#22d3ee;box-shadow:0 0 8px #22d3ee;"></div>
        <div style="position:absolute;bottom:-14px;left:50%;transform:translateX(-50%);font-size:8px;color:#22d3ee;white-space:nowrap;font-family:monospace;">ROV-01</div>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
}

function createBuoyIcon(): L.DivIcon {
  return L.divIcon({
    className: "",
    html: `
      <div style="position:relative;width:20px;height:20px">
        <div style="font-size:18px;filter:drop-shadow(0 0 4px rgba(14,165,233,0.5));">🏊</div>
      </div>
    `,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -10],
  });
}

function ZoneCircle({
  zone,
  overlay,
}: {
  zone: MonitoringZone;
  overlay: string | null;
}) {
  const value = overlay ? getIndicatorValue(zone as unknown as { data: Record<string, number> }, overlay) : 0;
  const color = overlay ? getZoneColor(overlay, value) : "#0ea5e9";

  return (
    <Circle
      center={[zone.lat, zone.lng]}
      radius={zone.radius}
      pathOptions={{
        color,
        fillColor: color,
        fillOpacity: overlay ? 0.35 : 0.15,
        weight: 2,
      }}
    >
      <Popup>
        <ZonePopup zone={zone} overlay={overlay} />
      </Popup>
    </Circle>
  );
}

function MapContent({ overlay }: { overlay: string | null }) {
  const pulsingIcon = useMemo(() => createPulsingIcon(), []);
  const buoyIcon = useMemo(() => createBuoyIcon(), []);

  return (
    <>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      {monitoringZones.map((zone) => (
        <ZoneCircle key={zone.id} zone={zone} overlay={overlay} />
      ))}
      <Marker
        position={[rovData[0].lat, rovData[0].lng]}
        icon={pulsingIcon}
      >
        <Popup>
          <div className="font-heading min-w-[180px]">
            <div className="text-sm font-bold text-cyan">ROV-01</div>
            <div className="text-xs text-gray-400 mt-1">
              Status: <span className="text-emerald">Active</span>
            </div>
            <div className="text-xs text-gray-400">
              Depth: {rovData[0].depth}m | Battery: {rovData[0].battery}%
            </div>
          </div>
        </Popup>
      </Marker>
      <Marker position={[43.245, 27.96]} icon={buoyIcon}>
        <Popup>
          <div className="font-heading min-w-[180px]">
            <div className="text-sm font-bold text-cyan">Weather Buoy</div>
            <div className="text-xs text-gray-400 mt-1">
              Surface conditions monitoring station
            </div>
          </div>
        </Popup>
      </Marker>
    </>
  );
}

interface DashboardMapProps {
  overlay: string | null;
  onOverlayChange: (id: string | null) => void;
}

export default function DashboardMap({
  overlay,
  onOverlayChange,
}: DashboardMapProps) {
  return (
    <div className="relative w-full h-[60vh] min-h-[500px] rounded-xl overflow-hidden border border-white/10">
      <MapContainer
        center={[43.2141, 27.9147]}
        zoom={11}
        className="w-full h-full"
        zoomControl={true}
      >
        <MapContent overlay={overlay} />
      </MapContainer>
      <OverlaySelector selected={overlay} onSelect={onOverlayChange} />
    </div>
  );
}
