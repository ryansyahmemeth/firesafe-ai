/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { AssessmentForm } from './components/AssessmentForm';
import { ResultDashboard } from './components/ResultDashboard';
import { ViewState, AssessmentData, AssessmentResult } from './types';
import { emptyData, dummyIndustrialData } from './lib/dummyData';
import { calculateScore } from './lib/scoring';
import { AppLanguage } from './lib/i18n';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [data, setData] = useState<AssessmentData>(emptyData);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [lang, setLang] = useState<AppLanguage>('en');

  const startEmpty = () => {
    setData(emptyData);
    setView('form');
  };

  const startDemo = () => {
    setData(dummyIndustrialData);
    setView('form');
  };

  const handleAnalyze = (submittedData: AssessmentData) => {
    setData(submittedData);
    const calculatedResult = calculateScore(submittedData);
    setResult(calculatedResult);
    setView('result');
  };

  const reset = () => {
    setView('landing');
    setData(emptyData);
    setResult(null);
  };

  return (
    <>
      <div className="fixed top-4 right-4 z-50 print:hidden">
        <button 
          onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
          className="bg-white border border-slate-200 text-slate-600 px-3 py-1.5 rounded-full text-xs font-bold hover:bg-slate-50 shadow-sm transition-colors"
        >
          {lang === 'id' ? '🇮🇩 ID / en' : '🇬🇧 EN / id'}
        </button>
      </div>
      {view === 'landing' && (
        <LandingPage onStart={startEmpty} onDemo={startDemo} lang={lang} />
      )}
      {view === 'form' && (
        <AssessmentForm 
          initialData={data} 
          onSubmit={handleAnalyze} 
          onBack={() => setView('landing')} 
          lang={lang}
        />
      )}
      {view === 'result' && result && (
        <ResultDashboard 
          result={result} 
          data={data} 
          onReset={reset} 
          lang={lang}
        />
      )}
    </>
  );
}
