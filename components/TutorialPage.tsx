import React from 'react';

interface TutorialPageProps {
  onStart: () => void;
}

const TutorialPage: React.FC<TutorialPageProps> = ({ onStart }) => {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="max-w-lg w-full bg-white/70 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/50 animate-fadeInUp">
        <h2 className="text-3xl font-bold text-cyan-600 mb-4 text-center">Cara Penggunaan</h2>
        <ul className="space-y-4 text-gray-700 list-inside list-disc">
          <li>
            <strong>Mulai dengan Ide:</strong> Tuliskan ide dasar video Anda di kolom "Ide Prompt".
          </li>
          <li>
            <strong>Kembangkan Otomatis:</strong> Gunakan tombol "Kembangkan dari Teks" atau unggah gambar dan klik "Kembangkan dari Gambar" untuk mengisi semua detail secara otomatis.
          </li>
           <li>
            <strong>Sempurnakan Detail:</strong> Tinjau dan sesuaikan setiap kolom yang telah diisi untuk memastikan semuanya sesuai dengan visi Anda.
          </li>
          <li>
            <strong>Buat Prompt Akhir:</strong> Klik tombol "Buat Prompt Akhir" untuk menghasilkan narasi video 10 adegan dalam Bahasa Indonesia dan Inggris.
          </li>
          <li>
            <strong>Salin & Gunakan:</strong> Salin prompt Bahasa Inggris yang sudah final dan siap digunakan untuk Veo 3!
          </li>
        </ul>
        <div className="text-center mt-8">
            <button
              onClick={onStart}
              className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white font-bold py-3 px-10 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300"
            >
              Mulai Merancang!
            </button>
        </div>
      </div>
    </div>
  );
};

export default TutorialPage;
