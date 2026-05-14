export interface DepthSample {
  depth: number;
  oxygen: number;
  turbidity: number;
  chlorophyll: number;
}

export interface ZoneData {
  oxygen: number;
  chlorophyll: number;
  turbidity: number;
  pollution: number;
  salinity: number;
  temperature: number;
  pH?: number;
  depth_profile: DepthSample[];
  description: string;
}

export interface MonitoringZone {
  id: string;
  name: string;
  lat: number;
  lng: number;
  radius: number;
  type: "industrial" | "eutrophication" | "clean" | "pollution";
  data: ZoneData;
}

export interface MonthlyZoneEntry {
  zoneId: string;
  oxygen: number;
  chlorophyll: number;
  turbidity: number;
  pollution: number;
  salinity: number;
  temperature: number;
}

export interface MonthlyEntry {
  month: string;
  zones: MonthlyZoneEntry[];
}

export interface OxygenHour {
  hour: string;
  value: number;
}

export interface ROVTransmission {
  id: string;
  timestamp: string;
  zoneName: string;
  oxygen: number;
  chlorophyll: number;
  turbidity: number;
  pollution: number;
  depth: number;
  battery: number;
}

export interface ROVSensorStatus {
  o2: boolean;
  ph: boolean;
  turbidity: boolean;
  camera: boolean;
}

export interface ROVData {
  id: string;
  name: string;
  model: string;
  status: "ACTIVE" | "STANDBY" | "CHARGING";
  battery: number;
  depth: number;
  lat: number;
  lng: number;
  mission: string;
  sensors: ROVSensorStatus;
  lastTransmission: string;
}
