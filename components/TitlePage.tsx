import React, { useEffect } from 'react';
import KokomiLogo from './KokomiLogo';

interface TitlePageProps {
  onComplete: () => void;
}

const TitlePage: React.FC<TitlePageProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000); // Tampilkan selama 3 detik
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col justify-center items-center h-screen animate-fadeIn">
      <div className="text-center p-8">
        <KokomiLogo className="w-32 h-32 text-cyan-500 mx-auto animate-shimmer" />
        <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-500 mt-6">
          Veo 3 Prompt Generator
        </h1>
        <p className="text-2xl text-pink-500 font-semibold tracking-wider mt-2">
          Sangonomiya Kokomi Edition
        </p>
      </div>
    </div>
  );
};

export default TitlePage;
