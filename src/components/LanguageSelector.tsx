import React from 'react';
import { Language, TRANSLATIONS } from '../types';
import { Languages } from 'lucide-react';

interface Props {
  onSelect: (lang: Language) => void;
}

export const LanguageSelector: React.FC<Props> = ({ onSelect }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f5f5f0] p-6">
      <div className="bg-white rounded-[32px] shadow-xl p-8 max-w-md w-full text-center border border-black/5">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Languages className="text-emerald-600 w-8 h-8" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">Yojana Setu AI</h1>
        <p className="text-gray-600 mb-8">Select your preferred language to continue</p>
        
        <div className="grid gap-4">
          <button
            onClick={() => onSelect('en')}
            className="w-full py-4 px-6 rounded-2xl border-2 border-emerald-100 hover:border-emerald-500 hover:bg-emerald-50 transition-all text-lg font-medium text-gray-800 flex items-center justify-between"
          >
            <span>English</span>
            <span className="text-sm text-gray-400">English</span>
          </button>
          <button
            onClick={() => onSelect('hi')}
            className="w-full py-4 px-6 rounded-2xl border-2 border-emerald-100 hover:border-emerald-500 hover:bg-emerald-50 transition-all text-lg font-medium text-gray-800 flex items-center justify-between"
          >
            <span>हिन्दी</span>
            <span className="text-sm text-gray-400">Hindi</span>
          </button>
          <button
            onClick={() => onSelect('te')}
            className="w-full py-4 px-6 rounded-2xl border-2 border-emerald-100 hover:border-emerald-500 hover:bg-emerald-50 transition-all text-lg font-medium text-gray-800 flex items-center justify-between"
          >
            <span>తెలుగు</span>
            <span className="text-sm text-gray-400">Telugu</span>
          </button>
        </div>
      </div>
    </div>
  );
};
