import React from 'react';
import { UserProfile, Language, TRANSLATIONS } from '../types';
import { User, CheckCircle2 } from 'lucide-react';

interface Props {
  profile: UserProfile;
  language: Language;
  onUpdate: (profile: UserProfile) => void;
  onConfirm: () => void;
}

export const ProfileConfirmation: React.FC<Props> = ({ profile, language, onUpdate, onConfirm }) => {
  const t = TRANSLATIONS[language];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as any;
    onUpdate({
      ...profile,
      [name]: type === 'number' ? (value ? Number(value) : null) : 
              type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-emerald-100 mb-4 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-emerald-50 rounded-lg">
          <User className="w-5 h-5 text-emerald-600" />
        </div>
        <h3 className="font-bold text-lg text-gray-900">{t.confirmProfile}</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{t.age}</label>
          <input
            type="number"
            name="age"
            value={profile.age || ''}
            onChange={handleChange}
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{t.gender}</label>
          <select
            name="gender"
            value={profile.gender || ''}
            onChange={handleChange}
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{t.income}</label>
          <input
            type="number"
            name="income"
            value={profile.income || ''}
            onChange={handleChange}
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{t.state}</label>
          <input
            type="text"
            name="state"
            value={profile.state || ''}
            onChange={handleChange}
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{t.caste}</label>
          <select
            name="caste"
            value={profile.caste || ''}
            onChange={handleChange}
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            <option value="">Select</option>
            <option value="General">General</option>
            <option value="OBC">OBC</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{t.occupation}</label>
          <input
            type="text"
            name="occupation"
            value={profile.occupation || ''}
            onChange={handleChange}
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
      </div>

      <button
        onClick={onConfirm}
        className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-200"
      >
        <CheckCircle2 className="w-5 h-5" />
        {t.submit}
      </button>
    </div>
  );
};
