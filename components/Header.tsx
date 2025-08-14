
import React from 'react';
import KokomiLogo from './KokomiLogo';

const Header: React.FC = () => {
  return (
    <header className="text-center mb-8 p-6 bg-white/60 backdrop-blur-md rounded-2xl shadow-lg border border-white/50">
      <div className="flex justify-center items-center gap-4">
        <KokomiLogo className="w-16 h-16 text-cyan-500" />
        <div>
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-purple-500">
            Veo 3 Prompt Generator
          </h1>
          <p className="text-lg text-pink-500 font-semibold tracking-wider">Sangonomiya Kokomi Edition</p>
        </div>
      </div>
      <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
        Rangkai strategi prompt video Anda dengan kebijaksanaan dari Watatsumi Island. Masukkan ide, kembangkan detailnya, dan biarkan kami menyusun prompt yang sempurna.
      </p>
    </header>
  );
};

export default Header;
