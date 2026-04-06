export interface DataHall {
  id: string;
  name: string;
  itLoad: number;
  pue: number;
  status: 'Healthy' | 'Warning' | 'Critical';
  utilization: number; // 0 to 1
  isAIHall?: boolean;
}

export interface DataCenter {
  id: string;
  name: string;
  location: string;
  type: 'Enterprise' | 'Colocation' | 'Edge' | 'Hyperscale';
  coolingSystem: string;
  coolingCircuit: string;
  totalPower: number;
  itLoad: number;
  pue: number;
  wue: number;
  cue: number;
  upsSystem: string;
  maxRackDensity: number;
  itLoadPerSqM: number;
  deployRate: number;
  gridCapacity: number;
  tierLevel: number;
  costFactor: number;
  designTemp: number;
  designHumidity: number;
  dataConfidence: 'Audited' | 'Live Meter' | 'Self-Reported' | 'Estimated';
  connectivityType?: 'Secure Gateway' | 'API' | 'Manual';
  isAIReady?: boolean;
  liquidCoolingRatio?: number;
  chipTempTarget?: number;
  
  // Commercial & Granularity additions
  energyCostPerKwh: number; // USD
  waterCostPerM3: number; // USD
  halls?: DataHall[];
  tenantCount?: number; // For Colocation
  slaCompliance: number; // 0 to 1
}
