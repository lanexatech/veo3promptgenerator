import React, { useState } from 'react';

interface OutputAreaProps {
  indonesianPrompt: string;
  onIndonesianChange: (value: string) => void;
  englishPrompt: string;
  englishJsonPrompt: string;
  englishNoScenesPrompt: string;
  englishJsonNoScenesPrompt: string;
}

const OutputArea: React.FC<OutputAreaProps> = ({ 
  indonesianPrompt, 
  onIndonesianChange, 
  englishPrompt,
  englishJsonPrompt,
  englishNoScenesPrompt,
  englishJsonNoScenesPrompt,
}) => {
  const [copiedStates, setCopiedStates] = useState({
    narrative: false,
    json: false,
    noScenesNarrative: false,
    noScenesJson: false,
  });

  const handleCopy = (text: string, type: keyof typeof copiedStates) => {
    navigator.clipboard.writeText(text);
    setCopiedStates(prev => ({ ...prev, [type]: true }));
    setTimeout(() => setCopiedStates(prev => ({ ...prev, [type]: false })), 2000);
  };

  return (
    <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/50 space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-cyan-600 mb-4">Langkah 2: Hasil Akhir Prompt</h2>
        <label htmlFor="indonesian-output" className="block text-lg font-semibold text-purple-600 mb-2">
          Prompt Bahasa Indonesia (Dapat Diedit)
        </label>
        <textarea
          id="indonesian-output"
          value={indonesianPrompt}
          onChange={(e) => onIndonesianChange(e.target.value)}
          className="w-full h-80 p-4 border-2 border-purple-200 rounded-lg bg-white/80 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition"
          placeholder="Hasil prompt dalam Bahasa Indonesia akan muncul di sini..."
        />
      </div>
      
      <div>
        <h3 className="text-xl font-bold text-cyan-600 mb-4 border-b-2 border-cyan-200 pb-2">Hasil dengan Adegan</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label htmlFor="english-output" className="block text-lg font-semibold text-pink-600 mb-2">
              Prompt Naratif (Final)
            </label>
            <div className="relative">
              <textarea
                id="english-output"
                value={englishPrompt}
                readOnly
                className="w-full h-96 p-4 border-2 border-pink-200 rounded-lg bg-gray-50/80 font-mono text-sm"
              />
              <button
                onClick={() => handleCopy(englishPrompt, 'narrative')}
                className="absolute top-3 right-3 bg-pink-400 text-white px-3 py-1 rounded-full text-sm hover:bg-pink-500 transition"
              >
                {copiedStates.narrative ? 'Tersalin!' : 'Salin'}
              </button>
            </div>
          </div>
          <div>
            <label htmlFor="json-output" className="block text-lg font-semibold text-teal-600 mb-2">
              Prompt JSON (Final)
            </label>
            <div className="relative">
              <textarea
                id="json-output"
                value={englishJsonPrompt}
                readOnly
                className="w-full h-96 p-4 border-2 border-teal-200 rounded-lg bg-gray-50/80 font-mono text-sm"
              />
              <button
                onClick={() => handleCopy(englishJsonPrompt, 'json')}
                className="absolute top-3 right-3 bg-teal-400 text-white px-3 py-1 rounded-full text-sm hover:bg-teal-500 transition"
              >
                {copiedStates.json ? 'Tersalin!' : 'Salin'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-cyan-600 mb-4 border-b-2 border-cyan-200 pb-2">Hasil Tanpa Adegan (Lengkap)</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <label htmlFor="english-no-scenes-output" className="block text-lg font-semibold text-pink-600 mb-2">
              Prompt Naratif (Lengkap)
            </label>
            <div className="relative">
              <textarea
                id="english-no-scenes-output"
                value={englishNoScenesPrompt}
                readOnly
                className="w-full h-96 p-4 border-2 border-pink-200 rounded-lg bg-gray-50/80 font-mono text-sm"
              />
              <button
                onClick={() => handleCopy(englishNoScenesPrompt, 'noScenesNarrative')}
                className="absolute top-3 right-3 bg-pink-400 text-white px-3 py-1 rounded-full text-sm hover:bg-pink-500 transition"
              >
                {copiedStates.noScenesNarrative ? 'Tersalin!' : 'Salin'}
              </button>
            </div>
          </div>
          <div>
            <label htmlFor="json-no-scenes-output" className="block text-lg font-semibold text-teal-600 mb-2">
              Prompt JSON (Lengkap)
            </label>
            <div className="relative">
              <textarea
                id="json-no-scenes-output"
                value={englishJsonNoScenesPrompt}
                readOnly
                className="w-full h-96 p-4 border-2 border-teal-200 rounded-lg bg-gray-50/80 font-mono text-sm"
              />
              <button
                onClick={() => handleCopy(englishJsonNoScenesPrompt, 'noScenesJson')}
                className="absolute top-3 right-3 bg-teal-400 text-white px-3 py-1 rounded-full text-sm hover:bg-teal-500 transition"
              >
                {copiedStates.noScenesJson ? 'Tersalin!' : 'Salin'}
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default OutputArea;