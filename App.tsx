import React from 'react';
import { ShieldCheck, PlayCircle, ArrowRight, ClipboardCheck, BarChart3, BookOpen } from 'lucide-react';
import { AppLanguage, i18n } from '../lib/i18n';

interface Props {
  onStart: () => void;
  onDemo: () => void;
  lang: AppLanguage;
}

export const LandingPage: React.FC<Props> = ({ onStart, onDemo, lang }) => {
  const t = i18n.landingPage[lang];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full space-y-12">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-red-100 p-4 rounded-full">
              <ShieldCheck className="h-16 w-16 text-red-700" />
            </div>
          </div>
          <div className="inline-flex items-center space-x-2 bg-red-50 text-red-700 px-4 py-2 rounded-full font-medium text-sm mb-4 border border-red-200">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
            <span>Evidence-Based Fire Safety Audit</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6">
            FireSafe <span className="text-red-700">AI</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-2">
            {t.subtitle}
          </p>
          <div className="inline-flex items-center mt-2 px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold tracking-wide">
            {t.noLogin}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onStart}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-red-700 hover:bg-red-800 text-white px-8 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-red-700/30 text-lg"
          >
            <span>{t.btnStart}</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          
          <button
            onClick={onDemo}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-8 py-4 rounded-lg font-semibold transition-all shadow-sm text-lg"
          >
            <PlayCircle className="h-5 w-5 text-red-600" />
            <span>{t.btnDemo}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-slate-200">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <BookOpen className="h-10 w-10 text-red-600 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">{t.feat1}</h3>
            <p className="text-slate-600 text-sm">{t.feat1Desc}</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <BarChart3 className="h-10 w-10 text-red-600 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">{t.feat2}</h3>
            <p className="text-slate-600 text-sm">{t.feat2Desc}</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <ClipboardCheck className="h-10 w-10 text-red-600 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">{t.feat3}</h3>
            <p className="text-slate-600 text-sm">{t.feat3Desc}</p>
          </div>
        </div>

      </div>
    </div>
  );
};
