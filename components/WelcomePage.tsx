import React from 'react';

interface WelcomePageProps {
  onNext: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onNext }) => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="max-w-md w-full text-center bg-white/70 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/50 animate-fadeInUp">
        <h2 className="text-3xl font-bold text-cyan-600 mb-4">Selamat Datang!</h2>
        <p className="text-gray-600 mb-8">
          Selamat datang di Veo 3 Prompt Generator. Siapkan diri Anda untuk merancang strategi prompt video yang sempurna dengan sentuhan keanggunan.
        </p>
        <button
          onClick={onNext}
          className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-500 hover:to-purple-600 text-white font-bold py-2 px-8 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300"
        >
          Lanjutkan
        </button>
      </div>
    </div>
  );
};

export default WelcomePage;
