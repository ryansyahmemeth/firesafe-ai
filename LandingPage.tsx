import { AssessmentData, AssessmentResult, TechnicalFinding, MissingData, ChecklistStatus, AspectKey, OwnerRoadmapStep } from '../types';

const statusToRiskValue: Record<ChecklistStatus, number> = {
  'Lengkap': 10,
  'Sebagian': 40,
  'Belum Diuji': 55,
  'Tidak Diketahui': 60,
  'Tidak Ada': 85,
};

const aspectWeights: Record<AspectKey, number> = {
  apar: 15,
  hydrant: 20,
  pompaReservoir: 20,
  alarm: 10,
  detektor: 10,
  evakuasi: 5,
  exitSign: 5,
  lampuDarurat: 5,
  aksesPemadam: 5,
  pasokanAir: 3,
  panelListrik: 2
}; // Total: 100

export const aspectLabels: Record<AspectKey, string> = {
  apar: 'APAR (Alat Pemadam Api Ringan)',
  hydrant: 'Sistem Hydrant',
  pompaReservoir: 'Pompa & Reservoir Air',
  alarm: 'Alarm Kebakaran',
  detektor: 'Detektor Asap/Panas',
  evakuasi: 'Jalur Evakuasi',
  exitSign: 'Exit Sign / Penunjuk Arah',
  lampuDarurat: 'Lampu Darurat',
  aksesPemadam: 'Akses Mobil Pemadam',
  pasokanAir: 'Pasokan Air Luar',
  panelListrik: 'Proteksi Panel Listrik'
};

const aspectRecommendations: Record<AspectKey, string> = {
  apar: 'Lengkapi jumlah dan sebaran APAR, rambu APAR, label inspeksi, APAR CO₂ pada area panel listrik',
  hydrant: 'Verifikasi koneksi pompa, reservoir, jaringan pipa, uji tekanan, uji debit, dan flushing',
  pompaReservoir: 'Periksa jockey pump, main pump, standby/diesel pump, kapasitas reservoir, power backup',
  alarm: 'Pasang/verifikasi FACP, MCP, alarm bell/sounder, dan koneksi sistem',
  detektor: 'Pasang smoke detector/heat detector sesuai area risiko',
  evakuasi: 'Pastikan jalur bebas hambatan, exit sign jelas, emergency lamp, denah evakuasi, dan titik kumpul',
  exitSign: 'Pasang exit sign mudah terlihat dan arah keluar jelas',
  lampuDarurat: 'Pasang emergency lamp dengan backup power dan lakukan tes berkala',
  aksesPemadam: 'Pastikan akses bebas hambatan, ada penandaan, titik berhenti, dan jalur menuju sumber air',
  pasokanAir: 'Sediakan reservoir/sumber air pemadam dan suction point yang dapat dijangkau mobil pemadam',
  panelListrik: 'Sediakan APAR CO₂, rambu bahaya listrik, kebersihan area, dan bebas material mudah terbakar'
};

export function calculateScore(data: AssessmentData): AssessmentResult {
  let totalRiskScore = 0;
  let totalWeight = 0;

  for (const [key, status] of Object.entries(data.checklists)) {
    const k = key as AspectKey;
    const weight = aspectWeights[k];
    const riskValue = statusToRiskValue[status];
    totalRiskScore += riskValue * (weight / 100);
    totalWeight += weight;
  }

  if (totalWeight > 0) {
    totalRiskScore = (totalRiskScore / totalWeight) * 100;
  }

  const riskScore = Math.round(totalRiskScore);
  const readinessScore = 100 - riskScore;

  let riskLevel = '';
  if (riskScore <= 25) riskLevel = 'Low Risk';
  else if (riskScore <= 50) riskLevel = 'Medium Risk';
  else if (riskScore <= 75) riskLevel = 'High Risk';
  else riskLevel = 'Critical Risk';

  let readinessStatus = '';
  if (readinessScore >= 76) readinessStatus = 'Good / Ready with Minor Notes';
  else if (readinessScore >= 51) readinessStatus = 'Moderate';
  else if (readinessScore >= 26) readinessStatus = 'Low Readiness';
  else readinessStatus = 'Critical';

  // Data Completeness & Overall Confidence Logic
  let completenessScore = 0;
  
  // 1. Data bangunan lengkap (+25%)
  const hasBuildingInfo = data.buildingData.buildingName && data.buildingData.buildingFunction && data.buildingData.totalArea && data.buildingData.activityType && data.buildingData.floors !== '' && data.buildingData.occupancy !== '';
  if (hasBuildingInfo) completenessScore += 25;
  else completenessScore += 15; // partial

  // 2. Checklist lengkap (+35%)
  const checklistValues = Object.values(data.checklists);
  const knownChecklists = checklistValues.filter(c => c !== 'Tidak Diketahui').length;
  completenessScore += Math.round((knownChecklists / checklistValues.length) * 35);

  // 3. Catatan lapangan (+10%)
  if (data.fieldNotes && data.fieldNotes.trim().length > 0) completenessScore += 10;

  // 4. Evidence upload (+15%)
  if (data.evidences && data.evidences.length > 0) completenessScore += 15;

  // 5. Dokumen uji (+15%)
  if (data.evidences && data.evidences.some(e => e.category === 'Dokumen Uji')) completenessScore += 15;

  if (completenessScore > 100) completenessScore = 100;

  let overallConfidence: 'High' | 'Medium' | 'Low' = 'Low';
  if (completenessScore >= 85) overallConfidence = 'High';
  else if (completenessScore >= 60) overallConfidence = 'Medium';
  
  if (data.evidences.length === 0 && overallConfidence === 'High') {
     overallConfidence = 'Medium';
  }
  
  // If many "Tidak Diketahui", lower confidence
  if (knownChecklists < checklistValues.length / 2) {
      overallConfidence = 'Low';
  }

  const criticalAspects: string[] = [];

  const findings: TechnicalFinding[] = Object.keys(data.checklists).map((key) => {
    const k = key as AspectKey;
    const status = data.checklists[k];
    
    // Priority Logic P1 - P4 based on PRD v2.0
    let priority: 'P1' | 'P2' | 'P3' | 'P4' = 'P4';
    const isHighRiskIndustry = data.buildingData.buildingFunction === 'Industri' && data.buildingData.fireRisk === 'Tinggi';

    if (status === 'Tidak Ada' || status === 'Tidak Diketahui') {
       if (['alarm', 'detektor', 'pasokanAir', 'evakuasi', 'hydrant', 'pompaReservoir'].includes(k)) {
          priority = 'P1';
       } else if (k === 'exitSign' || k === 'lampuDarurat') {
          priority = isHighRiskIndustry ? 'P1' : 'P2';
       } else {
          priority = 'P2';
       }
    } else if (status === 'Belum Diuji') {
       if (['hydrant', 'pompaReservoir', 'pasokanAir'].includes(k)) {
          priority = 'P1';
       } else {
          priority = 'P2';
       }
    } else if (status === 'Sebagian') {
       priority = 'P2';
       if (isHighRiskIndustry && ['exitSign', 'lampuDarurat'].includes(k)) {
          priority = 'P1';
       }
    } else if (status === 'Lengkap') {
       priority = 'P4';
    }

    if (priority === 'P1') {
       criticalAspects.push(aspectLabels[k]);
    }

    // Map strict categories to aspects
    const aspectCategoryMap: Record<AspectKey, string> = {
      apar: 'APAR',
      hydrant: 'Hydrant',
      pompaReservoir: 'Pompa/Reservoir',
      alarm: 'Alarm Kebakaran',
      detektor: 'Detektor Asap/Panas',
      evakuasi: 'Jalur Evakuasi',
      exitSign: 'Exit Sign',
      lampuDarurat: 'Lampu Darurat',
      aksesPemadam: 'Akses Pemadam',
      pasokanAir: 'Pasokan Air',
      panelListrik: 'Panel Listrik'
    };

    const targetCategory = aspectCategoryMap[k];
    
    // Find matching evidences
    const directEvidences = data.evidences.filter(e => e.category === targetCategory);
    const supportingEvidences = data.evidences.filter(e => 
       (e.category === 'Denah Lantai' || e.category === 'Site Plan') && 
       ['evakuasi', 'exitSign', 'aksesPemadam', 'apar', 'hydrant', 'alarm', 'detektor'].includes(k)
    );
    const allMatchingEvidences = [...directEvidences, ...supportingEvidences];

    let evidenceNotes = '';
    if (allMatchingEvidences.length > 0) {
       const evidenceDetails = allMatchingEvidences.map(e => `${e.fileName} (${e.category}${e.locationNotes ? ` - ${e.locationNotes}` : ''})`).join(', ');
       evidenceNotes = `Terdapat ${allMatchingEvidences.length} bukti terkait: ${evidenceDetails}.`;
    } else {
       evidenceNotes = 'Tidak ada bukti terkait. Perlu verifikasi lapangan.';
    }

    // Risk Logic
    let risk = '';
    if (status === 'Tidak Ada') risk = 'Kritis';
    else if (status === 'Tidak Diketahui' || status === 'Belum Diuji') risk = 'Tinggi';
    else if (status === 'Sebagian') risk = 'Sedang';
    else risk = 'Rendah';

    // Confidence Logic
    let confidence: 'High' | 'Medium' | 'Low' = 'Low';
    const hasMatch = allMatchingEvidences.length > 0;
    
    if (status === 'Lengkap') confidence = hasMatch ? 'High' : 'Medium';
    else if (status === 'Sebagian') confidence = 'Medium';
    else if (status === 'Belum Diuji') confidence = 'Medium';
    else if (status === 'Tidak Diketahui') confidence = 'Low';
    else if (status === 'Tidak Ada') confidence = hasMatch ? 'High' : 'Medium';

    let technicalEvaluation = '';
    if (status === 'Tidak Ada') technicalEvaluation = `Komponen tidak tersedia sama sekali di lapangan.`;
    else if (status === 'Sebagian') technicalEvaluation = `Komponen tersedia sebagian atau belum menjangkau seluruh area.`;
    else if (status === 'Belum Diuji') technicalEvaluation = `Komponen tersedia namun belum dilakukan pengujian fungsi secara formal.`;
    else if (status === 'Tidak Diketahui') technicalEvaluation = `Data tidak tersedia, perlu verifikasi lapangan mendalam.`;
    else technicalEvaluation = `Komponen terpasang dan dinilai memadai secara visual.`;

    const legalBasis = `PP Nomor 16 Tahun 2021, Permen PU Nomor 26/PRT/M/2008, Permen PUPR Nomor 14/PRT/M/2017, Checklist internal pra-audit`;

    return {
      aspect: aspectLabels[k],
      legalBasis,
      status,
      evidenceNotes,
      technicalEvaluation,
      risk,
      confidence,
      priority,
      recommendation: aspectRecommendations[k]
    };
  });

  // Missing Data Generator based on strictly PRD rules
  const missingData: MissingData[] = [];
  if (!data.buildingData.floors || !data.buildingData.occupancy) {
     missingData.push({ item: 'Jumlah lantai dan penghuni minimum/maksimum', urgency: 'Sedang' });
  }
  if (data.checklists.hydrant === 'Belum Diuji' || data.checklists.hydrant === 'Tidak Diketahui' || data.checklists.hydrant === 'Sebagian') {
    missingData.push({ item: 'Data uji tekanan dan debit hydrant', urgency: 'Tinggi' });
  }
  if (data.checklists.pompaReservoir === 'Belum Diuji' || data.checklists.pompaReservoir === 'Tidak Diketahui') {
    missingData.push({ item: 'Kapasitas reservoir', urgency: 'Tinggi' });
    missingData.push({ item: 'Spesifikasi pompa hydrant', urgency: 'Tinggi' });
  }
  if (data.checklists.alarm === 'Tidak Ada' || data.checklists.alarm === 'Tidak Diketahui') {
     missingData.push({ item: 'Spesifikasi dan layout fire alarm', urgency: 'Tinggi' });
  }
  if (data.checklists.detektor === 'Tidak Ada' || data.checklists.detektor === 'Tidak Diketahui' || data.checklists.detektor === 'Sebagian') {
     missingData.push({ item: 'Layout detektor asap/panas', urgency: 'Tinggi' });
  }
  if (data.checklists.evakuasi === 'Sebagian' || data.checklists.exitSign === 'Tidak Ada' || data.checklists.exitSign === 'Sebagian') {
     missingData.push({ item: 'Denah jalur evakuasi dan titik exit sign', urgency: 'Tinggi' });
  }
  if (data.checklists.apar === 'Sebagian' || data.checklists.apar === 'Belum Diuji') {
     missingData.push({ item: 'Denah titik APAR, jenis APAR, label inspeksi, sertifikat isi ulang', urgency: 'Sedang' });
  }
  if (data.checklists.lampuDarurat === 'Tidak Ada' || data.checklists.lampuDarurat === 'Sebagian') {
     missingData.push({ item: 'Data backup power emergency lamp', urgency: 'Sedang' });
  }
  if (data.checklists.panelListrik === 'Sebagian' || data.checklists.panelListrik === 'Tidak Diketahui') {
     missingData.push({ item: 'Data APAR CO2 dan proteksi area panel', urgency: 'Sedang' });
  }

  // Generic document check
  if (data.evidences.length === 0) {
     missingData.push({ item: 'Foto lapangan pendukung tiap komponen prioritas', urgency: 'Tinggi' });
  } else if (!data.evidences.some(e => e.category === 'Dokumen Uji')) {
     missingData.push({ item: 'Dokumen pemeliharaan dan inspeksi rutin', urgency: 'Sedang' });
  }

  const ownerRoadmap: OwnerRoadmapStep[] = [
    { step: 1, action: 'Review hasil dan validasi data awal bersama pengelola gedung/HSE.', targetTime: 'Minggu 1' },
    { step: 2, action: 'Lengkapi data uji, denah, dan bukti lapangan.', targetTime: 'Minggu 2' },
    { step: 3, action: 'Lakukan audit teknis lapangan, uji tekanan/debit hydrant, inspeksi alarm, dan jalur evakuasi.', targetTime: 'Minggu 3-4' },
    { step: 4, action: 'Susun RAB dan spesifikasi teknis perbaikan proteksi kebakaran.', targetTime: 'Bulan 2' },
    { step: 5, action: 'Implementasi perbaikan, uji fungsi, dokumentasi, dan persiapan SLF/evaluasi internal.', targetTime: 'Bulan 3+' }
  ];

  const p1List = criticalAspects.length > 0 ? criticalAspects.join(', ') : 'Tidak ada temuan kritis utama.';
  const ownerSummary = `Bangunan ${data.buildingData.buildingName} memiliki Readiness Score ${readinessScore}/100 dengan kategori ${readinessStatus} dan Risk Level ${riskLevel}. Komponen prioritas utama meliputi: ${p1List}. Diperlukan verifikasi lapangan, uji fungsi, dan perbaikan prioritas sebelum hasil ini digunakan sebagai dasar kesiapan proteksi kebakaran.`;

  return {
    readinessScore,
    readinessCategory: readinessStatus,
    riskLevel,
    riskScore,
    completenessScore,
    overallConfidence,
    ownerSummary,
    findings,
    missingData,
    ownerRoadmap
  };
}
