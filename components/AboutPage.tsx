import React from 'react';

interface AboutPageProps {
  onNext: () => void;
  userName: string;
}

const AboutPage: React.FC<AboutPageProps> = ({ onNext, userName }) => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="max-w-lg w-full text-center bg-white/70 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/50 animate-fadeInUp">
        <h2 className="text-3xl font-bold text-cyan-600 mb-4">Tentang Aplikasi Ini</h2>
        <p className="text-gray-600 mb-6">
          Halo, {userName}! Aplikasi ini dirancang untuk menjadi asisten strategis Anda dalam menciptakan prompt video yang kaya dan mendetail untuk Veo 3. Terinspirasi oleh kebijaksanaan dan ketenangan Sangonomiya Kokomi, kami membantu Anda mengubah ide sederhana menjadi narasi visual yang menakjubkan.
        </p>
        <button
          onClick={onNext}
          className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-500 hover:to-purple-600 text-white font-bold py-2 px-8 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300"
        >
          Cara Penggunaan
        </button>
      </div>
    </div>
  );
};

export default AboutPage;
