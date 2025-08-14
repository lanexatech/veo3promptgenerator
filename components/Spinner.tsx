
import React from 'react';
import KokomiLogo from './KokomiLogo';

const Spinner: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-white/50 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="text-center p-8 bg-white rounded-2xl shadow-2xl border border-purple-200">
        <KokomiLogo className="w-20 h-20 text-cyan-500 mx-auto animate-spin" />
        <p className="mt-4 text-xl font-semibold text-purple-600">
          Kokomi sedang meramu strategi...
        </p>
        <p className="text-gray-500">Mohon tunggu sebentar.</p>
      </div>
    </div>
  );
};

export default Spinner;
