"use client";

import dynamic from "next/dynamic";
import { rovData } from "@/lib/mockData";
import DataUploadPanel from "@/components/Robots/DataUploadPanel";
import TransmissionLog from "@/components/Robots/TransmissionLog";

const RobotCard = dynamic(
  () => import("@/components/Robots/RobotCard"),
  { ssr: false }
);

export default function RobotsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-xl font-bold text-white">
          ROV Fleet Status
        </h1>
        <span className="flex items-center gap-2 text-[10px] font-mono text-emerald">
          <span className="w-1.5 h-1.5 bg-emerald rounded-full pulse-dot" />
          Live
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {rovData.map((robot) => (
          <RobotCard key={robot.id} robot={robot} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6">
        <DataUploadPanel />
        <TransmissionLog />
      </div>
    </div>
  );
}
