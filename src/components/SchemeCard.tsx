import React from 'react';
import { Scheme, Language, TRANSLATIONS } from '../types';
import { ExternalLink, FileText, CheckCircle, AlertCircle, XCircle, Volume2 } from 'lucide-react';

interface Props {
  scheme: Scheme;
  language: Language;
}

export const SchemeCard: React.FC<Props> = ({ scheme, language }) => {
  const t = TRANSLATIONS[language];

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'Fully Eligible': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Likely Eligible': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-red-100 text-red-700 border-red-200';
    }
  };

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'Fully Eligible': return <CheckCircle className="w-4 h-4" />;
      case 'Likely Eligible': return <AlertCircle className="w-4 h-4" />;
      default: return <XCircle className="w-4 h-4" />;
    }
  };

  const speak = () => {
    const text = `${scheme.name}. ${scheme.description}. ${t.documents}: ${scheme.documents}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'hi' ? 'hi-IN' : language === 'te' ? 'te-IN' : 'en-IN';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-4 hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900">{scheme.name}</h3>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1 ${getStatusColor(scheme.status)}`}>
              {getStatusIcon(scheme.status)}
              {scheme.status === 'Fully Eligible' ? t.eligible : 
               scheme.status === 'Likely Eligible' ? t.likelyEligible : t.notEligible}
            </div>
            <button 
              onClick={speak}
              className="p-2 bg-gray-50 rounded-full hover:bg-emerald-50 text-emerald-600 transition-colors"
              title={t.listen}
            >
              <Volume2 size={16} />
            </button>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">{scheme.description}</p>

        <div className="space-y-4">
          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${scheme.score! >= 100 ? 'bg-emerald-500' : scheme.score! >= 60 ? 'bg-amber-500' : 'bg-red-500'}`}
              style={{ width: `${scheme.score}%` }}
            />
          </div>

          {scheme.reasons && scheme.reasons.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">{t.whyEligible}</h4>
              <ul className="space-y-1">
                {scheme.reasons.map((reason, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {scheme.missing && scheme.missing.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-2">{t.missingCriteria}</h4>
              <ul className="space-y-1">
                {scheme.missing.map((item, i) => (
                  <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 border-t border-gray-50">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">
              <FileText className="w-3 h-3" />
              {t.documents}
            </h4>
            <p className="text-sm text-gray-600 italic">{scheme.documents}</p>
          </div>
        </div>
      </div>
      
      <a 
        href={scheme.link} 
        target="_blank" 
        rel="noopener noreferrer"
        className="block w-full py-4 bg-gray-50 text-center text-emerald-700 font-bold hover:bg-emerald-50 transition-colors border-t border-gray-100 flex items-center justify-center gap-2"
      >
        {t.applyNow}
        <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  );
};
