export interface BiomarkerItem {
  id: string;
  name: string;
  role: string;
  targetCancer: string;
  expressionProfile: string;
  studyPhase: string;
  detectionThreshold: string;
  status: "Primario" | "Exploratorio";
  color: string;
}

export interface TelemetryMetric {
  label: string;
  value: string;
  unit: string;
  status: string;
  description: string;
}

export interface ClinicalTrialStat {
  metric: string;
  value: string;
  description: string;
  baseline: string;
}
