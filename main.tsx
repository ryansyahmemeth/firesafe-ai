import React from 'react';
import { AssessmentResult, AssessmentData } from '../types';
import { Download, Copy, RotateCcw, AlertTriangle, CheckCircle, Info, Activity } from 'lucide-react';
import { AppLanguage, i18n } from '../lib/i18n';

interface Props {
  result: AssessmentResult;
  data: AssessmentData;
  onReset: () => void;
  lang: AppLanguage;
}

export const ResultDashboard: React.FC<Props> = ({ result, data, onReset, lang }) => {
  const [showToast, setShowToast] = React.useState(false);
  const [showPrintToast, setShowPrintToast] = React.useState(false);

  const t = i18n.result[lang];

  const handleCopy = () => {
    const text = `
FIRE SAFETY ASSESSMENT REPORT
=============================

IDENTITAS BANGUNAN
- Nama: ${data.buildingData.buildingName}
- Fungsi: ${data.buildingData.buildingFunction}
- Area: ${data.buildingData.totalArea} m2
- Jumlah Lantai: ${data.buildingData.floors}
- Estimasi Penghuni: ${data.buildingData.occupancy}
- Aktivitas: ${data.buildingData.activityType}
- Risiko Awal: ${data.buildingData.fireRisk}

HASIL ASSESMENT
- Readiness Score: ${result.readinessScore}/100 (${result.readinessCategory})
- Risk Level: ${result.riskLevel}
- Data Completeness: ${result.completenessScore}% (Confidence: ${result.overallConfidence})

EXECUTIVE SUMMARY
${result.ownerSummary}

DASAR PENILAIAN
PP Nomor 16 Tahun 2021, Permen PU Nomor 26/PRT/M/2008, Permen PUPR Nomor 14/PRT/M/2017, Checklist internal pra-audit

TEMUAN TEKNIS
${result.findings.map(f => `- ${f.aspect}: [${f.status}] ${f.technicalEvaluation} (Risk: ${f.risk}, Priority: ${f.priority}, Confidence: ${f.confidence})\n  Bukti/Data: ${f.evidenceNotes}`).join('\n')}

MISSING DATA
${result.missingData.map(m => `- ${m.item} (Urgensi: ${m.urgency})`).join('\n')}

ACTION ROADMAP
${result.ownerRoadmap.map(r => `Tahap ${r.step} (${r.targetTime}): ${r.action}`).join('\n')}

Disclaimer: Hasil analisis FireSafe AI merupakan asesmen awal berbasis data masukan. Tidak menggantikan pemeriksaan lapangan oleh tenaga ahli resmi.
    `.trim();
    
    navigator.clipboard.writeText(text);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handlePrint = () => {
    window.print();
    setShowPrintToast(true);
    setTimeout(() => setShowPrintToast(false), 8000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 print:py-0 print:bg-white print:text-black">
      <div className="max-w-6xl mx-auto space-y-6 relative">
        
        {/* Toast Copy */}
        {showToast && (
          <div className="fixed bottom-4 right-4 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center space-x-2 z-50 animate-in slide-in-from-bottom-5 print:hidden">
            <CheckCircle className="h-5 w-5 text-green-400" />
            <span className="font-medium text-sm">{lang === 'id' ? 'Laporan teknis berhasil disalin.' : 'Technical report copied.'}</span>
          </div>
        )}

        {/* Toast Print */}
        {showPrintToast && (
          <div className="fixed bottom-4 right-4 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl flex items-start space-x-3 z-50 animate-in slide-in-from-bottom-5 max-w-sm print:hidden">
            <span className="flex-shrink-0 text-blue-400 mt-0.5 text-xl leading-none">ℹ</span>
            <div className="font-medium text-sm">
              <span className="block font-bold mb-1">{lang === 'id' ? 'Cetak Laporan' : 'Print Report'}</span>
              {lang === 'id' ? 'Jika dialog print tidak muncul, silakan buka aplikasi di tab baru atau tekan Ctrl+P / Cmd+P' : 'If the print dialog does not appear, please open in a new tab or press Ctrl+P / Cmd+P'}
            </div>
          </div>
        )}
        
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2 print:hidden">
          <button onClick={onReset} className="flex items-center text-slate-500 hover:text-slate-800 font-medium">
            <RotateCcw className="h-4 w-4 mr-2" /> {t.reset}
          </button>
          <div className="flex gap-3 w-full sm:w-auto">
            <button onClick={handleCopy} className="flex-1 sm:flex-none flex items-center justify-center bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-50 font-medium">
              <Copy className="h-4 w-4 mr-2" /> {t.copy}
            </button>
            <button onClick={handlePrint} className="flex-1 sm:flex-none flex items-center justify-center bg-red-700 text-white px-4 py-2 rounded-lg hover:bg-red-800 font-medium">
              <Download className="h-4 w-4 mr-2" /> {t.print}
            </button>
          </div>
        </div>

        {/* Dashboard Title */}
        <div className="border-b-2 border-slate-900 pb-4 mb-8 text-center print:border-b-2 print:border-gray-300">
           <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Fire Safety Assessment Report</h1>
           <p className="text-slate-500 font-mono mt-1">{t.subtitle}</p>
        </div>

        {/* Top Section: Score & Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center print:border-gray-300">
             <div className="w-full flex justify-between text-xs font-bold tracking-wider text-slate-500 uppercase mb-4 border-b pb-2">
                <div>{t.completeness}: {result.completenessScore}%</div>
                <div>Conf: {result.overallConfidence}</div>
             </div>
             <div className="text-sm font-bold tracking-wider text-slate-500 uppercase mb-4">{t.readiness}</div>
             <div className="relative inline-flex items-center justify-center">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                  <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" 
                    className={result.readinessScore > 50 ? "text-green-500" : "text-red-600"}
                    strokeDasharray="351"
                    strokeDashoffset={351 - (351 * result.readinessScore) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-4xl font-black text-slate-800">{result.readinessScore}</span>
             </div>
             <div className={`mt-6 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest ${result.readinessScore > 50 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
               {result.readinessCategory}
             </div>
             <div className="mt-2 text-slate-500 text-sm font-medium border-b border-slate-100 pb-4 w-full">{t.riskLevel}: <span className="text-slate-800">{result.riskLevel}</span></div>
             <p className="mt-4 text-xs text-slate-500 leading-relaxed text-left px-2">
               <span className="font-semibold text-slate-600">Catatan:</span> {
                 result.readinessCategory === 'Moderate' && result.findings.some(f => f.priority === 'P1') 
                   ? "Meskipun Readiness Score berada pada kategori Moderate, masih terdapat temuan prioritas tinggi."
                   : result.readinessScore <= 50
                   ? "Readiness Score rendah menunjukkan banyak komponen utama belum tersedia."
                   : "Readiness Score tinggi, pastikan pemeliharaan berkala."
               }
             </p>
          </div>
          
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm print:border-gray-300">
               <h3 className="text-sm font-bold tracking-wider text-slate-500 uppercase mb-3 flex items-center"><Activity className="h-4 w-4 mr-2"/> {t.execSum}</h3>
               <p className="text-slate-800 text-lg leading-relaxed">{result.ownerSummary}</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between print:border-gray-300 gap-4">
               <div>
                 <h4 className="text-xs font-bold text-slate-500 uppercase">Nama Bangunan</h4>
                 <div className="font-semibold text-slate-900 mt-1">{data.buildingData.buildingName}</div>
               </div>
               <div>
                 <h4 className="text-xs font-bold text-slate-500 uppercase">Fungsi / Luas</h4>
                 <div className="font-semibold text-slate-900 mt-1">{data.buildingData.buildingFunction} / {data.buildingData.totalArea} m²</div>
               </div>
               <div>
                 <h4 className="text-xs font-bold text-slate-500 uppercase">Aktivitas Utama</h4>
                 <div className="font-semibold text-slate-900 mt-1 truncate max-w-xs">{data.buildingData.activityType}</div>
               </div>
            </div>
          </div>
        </div>

        {/* Middle Section: Technical Findings */}
        <div className="bg-white border text-center p-4 rounded-lg border-slate-200 bg-slate-50 mt-8 mb-4 shadow-sm print:border-gray-300">
          <p className="text-sm font-medium text-slate-600 mb-1">
            {t.legal}: <span className="font-semibold text-slate-800">PP Nomor 16 Tahun 2021, Permen PU Nomor 26/PRT/M/2008</span>
          </p>
          <p className="text-xs text-slate-500">{t.legalNote}</p>
        </div>

        <h3 className="text-2xl font-bold text-slate-900 mt-8 mb-4">{t.findings}</h3>
        
        {/* Desktop Table View */}
        <div className="hidden md:block print:block bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm print:shadow-none print:border-gray-300 print:text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold w-1/6">Aspek</th>
                <th className="p-4 font-semibold w-24">Status</th>
                <th className="p-4 font-semibold w-1/4">Bukti / Data</th>
                <th className="p-4 font-semibold w-1/3">Evaluasi Teknis & Rekomendasi</th>
                <th className="p-4 font-semibold text-center w-24">Risk</th>
                <th className="p-4 font-semibold text-center w-24">Conf.</th>
                <th className="p-4 font-semibold text-center w-24">Priority</th>
              </tr>
            </thead>
            <tbody className="text-sm text-slate-800">
              {result.findings.map((f, i) => (
                <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors break-inside-avoid">
                  <td className="p-4 font-medium align-top">{f.aspect}</td>
                  <td className="p-4 align-top">
                    <span className={`inline-flex px-2 py-1 rounded text-xs font-bold ${
                      f.status === 'Lengkap' ? 'bg-green-100 text-green-800' :
                      f.status === 'Tidak Ada' ? 'bg-red-100 text-red-800' :
                      f.status === 'Belum Diuji' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>{f.status}</span>
                  </td>
                  <td className="p-4 align-top">
                    <div>{f.evidenceNotes}</div>
                  </td>
                  <td className="p-4 align-top">
                    <div className="text-slate-800">{f.technicalEvaluation}</div>
                    <div className="mt-2 py-1 px-2 bg-slate-50 rounded text-xs text-slate-600 border border-slate-100 flex items-start">
                       <CheckCircle className="h-3 w-3 mr-1 mt-0.5 inline flex-shrink-0 text-slate-400" />
                       <span className="leading-tight">{f.recommendation}</span>
                    </div>
                  </td>
                  <td className="p-4 text-center align-top font-semibold text-slate-600">{f.risk}</td>
                  <td className="p-4 text-center align-top font-semibold text-slate-600">{f.confidence}</td>
                  <td className="p-4 text-center align-top font-bold text-red-700">{f.priority}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden print:hidden space-y-4">
          {result.findings.map((f, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm break-inside-avoid">
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-bold text-slate-900 w-2/3">{f.aspect}</h4>
                <div className="flex flex-col items-end space-y-1">
                  <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                      f.status === 'Lengkap' ? 'bg-green-100 text-green-800' :
                      f.status === 'Tidak Ada' ? 'bg-red-100 text-red-800' :
                      f.status === 'Belum Diuji' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-slate-100 text-slate-800'
                    }`}>{f.status}</span>
                  <span className="bg-red-100 text-red-800 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">{f.priority}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 mb-3 bg-slate-50 p-2 rounded">
                <div><span className="font-semibold block">Risk:</span> {f.risk}</div>
                <div><span className="font-semibold block">Confidence:</span> {f.confidence}</div>
                <div className="col-span-2"><span className="font-semibold block">Bukti/Data:</span> {f.evidenceNotes}</div>
                <div className="col-span-2"><span className="font-semibold block">Dasar Penilaian:</span> {f.legalBasis}</div>
              </div>
              <p className="text-sm text-slate-700 mb-3"><span className="font-semibold block text-xs underline decoration-slate-200 mb-1">Evaluasi:</span>{f.technicalEvaluation}</p>
              <div className="bg-white p-3 rounded-lg text-xs border border-slate-100">
                <span className="font-semibold block mb-1 text-slate-600"><CheckCircle className="h-3 w-3 inline mr-1" />Rekomendasi:</span>
                {f.recommendation}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section: Missing Data & Roadmap */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div>
             <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-yellow-500" /> {t.missing}
             </h3>
             <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm print:border-gray-300">
                <ul className="divide-y divide-slate-100">
                  {result.missingData.map((d, i) => (
                    <li key={i} className="p-4 flex justify-between items-center text-sm">
                      <span className="text-slate-700 font-medium">{d.item}</span>
                      <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                        d.urgency === 'Tinggi' ? 'text-red-700 bg-red-50' : 'text-slate-600 bg-slate-100'
                      }`}>{d.urgency}</span>
                    </li>
                  ))}
                </ul>
             </div>
          </div>
          
          <div className="break-inside-avoid">
             <h3 className="text-xl font-bold text-slate-900 mb-4">{t.roadmap}</h3>
             <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm print:border-gray-300">
                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                  {result.ownerRoadmap.map((r, i) => (
                    <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 text-slate-500 font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                        {r.step}
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-100 bg-slate-50 shadow-sm print:border-gray-300">
                        <div className="flex items-center justify-between mb-1">
                           <h4 className="font-bold text-slate-800 text-sm">{r.targetTime}</h4>
                        </div>
                        <div className="text-slate-600 text-xs sm:text-sm">{r.action}</div>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 bg-slate-800 text-slate-300 p-6 rounded-2xl text-sm flex items-start print:border print:border-gray-400 print:text-black print:bg-white break-inside-avoid">
          <Info className="h-6 w-6 mr-3 flex-shrink-0 text-slate-400 print:text-gray-600" />
          <p className="leading-relaxed">
            <span className="font-bold text-white print:text-black">Disclaimer:</span> {t.disclaimer}
          </p>
        </div>

      </div>
    </div>
  );
};
