import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (name: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin(name.trim());
    }
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleSubmit} className="max-w-md w-full text-center bg-white/70 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/50 animate-fadeInUp">
        <h2 className="text-3xl font-bold text-cyan-600 mb-4">Siapakah Nama Anda?</h2>
        <p className="text-gray-600 mb-6">
          Mari kita saling mengenal. Nama Anda akan membantu kami menyapa Anda dengan lebih akrab.
        </p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border-2 border-purple-200 rounded-lg bg-white/80 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition text-center"
          placeholder="Masukkan nama Anda di sini..."
          required
        />
        <button
          type="submit"
          className="mt-6 bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-500 hover:to-purple-600 text-white font-bold py-2 px-8 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300"
        >
          Masuk
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
