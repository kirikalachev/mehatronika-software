"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { monitoringZones } from "@/lib/mockData";
import OxygenGauge from "@/components/Dashboard/OxygenGauge";
import SensorCards from "@/components/Dashboard/SensorCards";

const DashboardMap = dynamic(
  () => import("@/components/Map"),
  { ssr: false }
);

export default function DashboardPage() {
  const [overlay, setOverlay] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
      <DashboardMap overlay={overlay} onOverlayChange={setOverlay} />

      <div className="grid grid-cols-[1fr_2fr] gap-6">
        <OxygenGauge zones={monitoringZones} />
        <SensorCards />
      </div>
    </div>
  );
}
