export type ViewState = 'landing' | 'form' | 'result';

export type FireRisk = 'Rendah' | 'Sedang' | 'Tinggi';
export type ChecklistStatus = 'Lengkap' | 'Sebagian' | 'Belum Diuji' | 'Tidak Diketahui' | 'Tidak Ada';

export type EvidenceCategory = 
  | 'APAR' 
  | 'Hydrant' 
  | 'Pompa/Reservoir'
  | 'Alarm Kebakaran'
  | 'Detektor Asap/Panas'
  | 'Jalur Evakuasi' 
  | 'Exit Sign'
  | 'Lampu Darurat'
  | 'Akses Pemadam' 
  | 'Pasokan Air'
  | 'Panel Listrik'
  | 'Denah Lantai' 
  | 'Site Plan' 
  | 'Dokumen Uji';

export interface EvidenceItem {
  id: string;
  fileName: string;
  category: EvidenceCategory;
  locationNotes: string;
}

export interface BuildingData {
  buildingName: string;
  buildingFunction: string;
  totalArea: number;
  floors: number | '';
  occupancy: number | '';
  activityType: string;
  fireRisk: FireRisk;
}

export type AspectKey = 
  | 'apar'
  | 'hydrant'
  | 'pompaReservoir'
  | 'alarm'
  | 'detektor'
  | 'evakuasi'
  | 'exitSign'
  | 'lampuDarurat'
  | 'aksesPemadam'
  | 'pasokanAir'
  | 'panelListrik';

export interface AssessmentData {
  buildingData: BuildingData;
  checklists: Record<AspectKey, ChecklistStatus>;
  fieldNotes: string;
  evidences: EvidenceItem[];
}

export interface TechnicalFinding {
  aspect: string;
  legalBasis: string;
  status: ChecklistStatus;
  evidenceNotes: string;
  technicalEvaluation: string;
  risk: string;
  confidence: 'High' | 'Medium' | 'Low';
  priority: 'P1' | 'P2' | 'P3' | 'P4';
  recommendation: string;
}

export interface MissingData {
  item: string;
  urgency: 'Tinggi' | 'Sedang' | 'Rendah';
}

export interface OwnerRoadmapStep {
  step: number;
  action: string;
  targetTime: string;
}

export interface AssessmentResult {
  readinessScore: number;
  readinessCategory: string;
  riskLevel: string;
  riskScore: number;
  completenessScore: number;
  overallConfidence: 'High' | 'Medium' | 'Low';
  ownerSummary: string;
  findings: TechnicalFinding[];
  missingData: MissingData[];
  ownerRoadmap: OwnerRoadmapStep[];
}
