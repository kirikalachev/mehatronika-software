import {
  MonitoringZone,
  MonthlyEntry,
  OxygenHour,
  ROVTransmission,
  ROVData,
} from "./types";

export const monitoringZones: MonitoringZone[] = [
  {
    id: "zone-1",
    name: "Varna Port Industrial Zone",
    lat: 43.195,
    lng: 27.935,
    radius: 1200,
    type: "industrial",
    data: {
      oxygen: 4.2,
      chlorophyll: 18.5,
      turbidity: 42,
      pollution: 7.8,
      salinity: 17.2,
      temperature: 22.4,
      pH: 7.8,
      depth_profile: [
        { depth: 0, oxygen: 6.1, turbidity: 28, chlorophyll: 14 },
        { depth: 5, oxygen: 5.2, turbidity: 35, chlorophyll: 17 },
        { depth: 10, oxygen: 4.2, turbidity: 42, chlorophyll: 18.5 },
        { depth: 15, oxygen: 3.1, turbidity: 51, chlorophyll: 12 },
        { depth: 20, oxygen: 2.4, turbidity: 58, chlorophyll: 6 },
        { depth: 30, oxygen: 1.8, turbidity: 61, chlorophyll: 2 },
      ],
      description:
        "Heavy industrial activity detected. Elevated turbidity and low dissolved oxygen suggest significant organic pollution from port operations. Chlorophyll spike at 10m indicates early-stage eutrophication. ROV sample collected 2024-06-12.",
    },
  },
  {
    id: "zone-2",
    name: "Varna Lake Estuary",
    lat: 43.22,
    lng: 27.885,
    radius: 900,
    type: "eutrophication",
    data: {
      oxygen: 3.8,
      chlorophyll: 34.2,
      turbidity: 28,
      pollution: 5.1,
      salinity: 9.4,
      temperature: 24.1,
      pH: 8.2,
      depth_profile: [
        { depth: 0, oxygen: 7.2, turbidity: 12, chlorophyll: 28 },
        { depth: 3, oxygen: 5.8, turbidity: 18, chlorophyll: 34 },
        { depth: 6, oxygen: 3.8, turbidity: 22, chlorophyll: 34.2 },
        { depth: 9, oxygen: 2.1, turbidity: 30, chlorophyll: 20 },
        { depth: 12, oxygen: 1.4, turbidity: 38, chlorophyll: 8 },
      ],
      description:
        "Severe eutrophication detected. Extremely high chlorophyll concentration (34.2 µg/L) indicates algal bloom. Hypoxic conditions below 6m depth. Likely caused by agricultural runoff from Varna Lake tributaries. Oxygen crash risk in coming weeks.",
    },
  },
  {
    id: "zone-3",
    name: "North Beach Monitoring Zone",
    lat: 43.23,
    lng: 27.955,
    radius: 700,
    type: "clean",
    data: {
      oxygen: 8.1,
      chlorophyll: 3.2,
      turbidity: 8,
      pollution: 1.2,
      salinity: 18.1,
      temperature: 21.8,
      pH: 8.0,
      depth_profile: [
        { depth: 0, oxygen: 8.5, turbidity: 6, chlorophyll: 3 },
        { depth: 5, oxygen: 8.1, turbidity: 7, chlorophyll: 3.2 },
        { depth: 10, oxygen: 7.9, turbidity: 9, chlorophyll: 2.8 },
        { depth: 15, oxygen: 7.4, turbidity: 11, chlorophyll: 2.1 },
      ],
      description:
        "Good water quality. All parameters within normal range. Low turbidity and healthy oxygen saturation. Minimal anthropogenic impact detected. Suitable as baseline reference zone for comparative analysis.",
    },
  },
  {
    id: "zone-4",
    name: "Asparuhovo Industrial Outflow",
    lat: 43.178,
    lng: 27.918,
    radius: 800,
    type: "pollution",
    data: {
      oxygen: 3.1,
      chlorophyll: 8.4,
      turbidity: 78,
      pollution: 9.2,
      salinity: 14.8,
      temperature: 23.5,
      pH: 6.9,
      depth_profile: [
        { depth: 0, oxygen: 5.2, turbidity: 55, chlorophyll: 7 },
        { depth: 5, oxygen: 4.1, turbidity: 68, chlorophyll: 8.4 },
        { depth: 10, oxygen: 3.1, turbidity: 78, chlorophyll: 7.8 },
        { depth: 15, oxygen: 2.2, turbidity: 82, chlorophyll: 4.2 },
        { depth: 20, oxygen: 1.6, turbidity: 89, chlorophyll: 1.8 },
      ],
      description:
        "Critical pollution levels. Turbidity at 78 NTU — extreme sediment or chemical discharge detected. Very low oxygen (3.1 mg/L) at surface, dropping to near-anoxic below 15m. Suspected heavy metal contamination from industrial outflow pipe. Urgent further investigation required.",
    },
  },
];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const rand = seededRandom(42);

function r(min: number, max: number): number {
  return Math.round((min + rand() * (max - min)) * 10) / 10;
}

const zoneIds = ["zone-1", "zone-2", "zone-3", "zone-4"];

export const monthlyData: MonthlyEntry[] = [
  { month: "Jan 2024", zones: zoneIds.map((id) => ({ zoneId: id, oxygen: r(7.2, 8.5), chlorophyll: r(2.1, 5.3), turbidity: r(5, 15), pollution: r(1.5, 3.0), salinity: r(16, 18), temperature: r(6, 8) })) },
  { month: "Feb 2024", zones: zoneIds.map((id) => ({ zoneId: id, oxygen: r(7.0, 8.2), chlorophyll: r(2.5, 6.0), turbidity: r(8, 18), pollution: r(1.8, 3.5), salinity: r(16, 18), temperature: r(6, 9) })) },
  { month: "Mar 2024", zones: zoneIds.map((id) => ({ zoneId: id, oxygen: r(6.5, 7.8), chlorophyll: r(4.0, 10.0), turbidity: r(12, 25), pollution: r(2.5, 4.5), salinity: r(15, 17), temperature: r(9, 12) })) },
  { month: "Apr 2024", zones: zoneIds.map((id) => ({ zoneId: id, oxygen: r(5.8, 7.0), chlorophyll: r(8.0, 20.0), turbidity: r(18, 35), pollution: r(3.5, 6.0), salinity: r(15, 17), temperature: r(12, 16) })) },
  { month: "May 2024", zones: zoneIds.map((id) => ({ zoneId: id, oxygen: r(5.0, 6.5), chlorophyll: r(12.0, 30.0), turbidity: r(22, 45), pollution: r(4.0, 7.5), salinity: r(16, 18), temperature: r(17, 21) })) },
  { month: "Jun 2024", zones: zoneIds.map((id) => ({ zoneId: id, oxygen: r(4.2, 5.8), chlorophyll: r(15.0, 34.2), turbidity: r(25, 55), pollution: r(5.0, 9.2), salinity: r(17, 19), temperature: r(21, 25) })) },
];

export const oxygenHistory24h: OxygenHour[] = (() => {
  const hours: OxygenHour[] = [];
  let val = 6.5;
  for (let i = 0; i < 24; i++) {
    const h = String(i).padStart(2, "0");
    hours.push({ hour: `${h}:00`, value: Math.round(val * 10) / 10 });
    val -= 0.08 + rand() * 0.04;
  }
  return hours;
})();

const zoneNames: Record<string, string> = {
  "zone-1": "Varna Port Industrial Zone",
  "zone-2": "Varna Lake Estuary",
  "zone-3": "North Beach Monitoring Zone",
  "zone-4": "Asparuhovo Industrial Outflow",
};

export const rovTransmissions: ROVTransmission[] = Array.from(
  { length: 10 },
  (_, i) => {
    const hours = String(8 + Math.floor(i * 1.2)).padStart(2, "0");
    const mins = String((i * 13) % 60).padStart(2, "0");
    const zoneId = zoneIds[i % 4];
    return {
      id: `tx-${100 + i}`,
      timestamp: `2024-06-12T${hours}:${mins}:00`,
      zoneName: zoneNames[zoneId],
      oxygen: r(3.0, 8.5),
      chlorophyll: r(2, 35),
      turbidity: r(5, 80),
      pollution: r(1, 10),
      depth: r(2, 25),
      battery: Math.max(20, 100 - i * 7),
    };
  }
);

export const rovData: ROVData[] = [
  {
    id: "rov-1",
    name: "ROV-01",
    model: "AquaSense MK-1",
    status: "ACTIVE",
    battery: 74,
    depth: 8.3,
    lat: 43.2,
    lng: 27.93,
    mission: "Active Survey — Zone 1 Industrial",
    sensors: { o2: true, ph: true, turbidity: true, camera: false },
    lastTransmission: "2024-06-12T14:23:00",
  },
  {
    id: "rov-2",
    name: "ROV-02",
    model: "AquaSense MK-1",
    status: "STANDBY",
    battery: 92,
    depth: 2.1,
    lat: 43.215,
    lng: 27.91,
    mission: "Standby — Base Station",
    sensors: { o2: true, ph: true, turbidity: true, camera: true },
    lastTransmission: "2024-06-12T13:47:00",
  },
];

export function getZoneNameById(id: string): string {
  return zoneNames[id] ?? id;
}

export function getAverageOxygen(zones: MonitoringZone[]): number {
  const sum = zones.reduce((acc, z) => acc + z.data.oxygen, 0);
  return Math.round((sum / zones.length) * 10) / 10;
}

export function generateNewTransmission(): ROVTransmission {
  const now = new Date();
  const ts = now.toISOString().replace("T", "T").slice(0, 19);
  const zoneId = zoneIds[Math.floor(rand() * 4)];
  return {
    id: `tx-${Math.floor(rand() * 10000)}`,
    timestamp: ts,
    zoneName: zoneNames[zoneId],
    oxygen: r(3.0, 8.5),
    chlorophyll: r(2, 35),
    turbidity: r(5, 80),
    pollution: r(1, 10),
    depth: r(2, 25),
    battery: Math.max(20, Math.floor(rand() * 100)),
  };
}
