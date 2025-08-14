import React, { useState, useCallback } from 'react';
import { PromptData } from './types';
import { INITIAL_PROMPT_DATA, PROMPT_FIELDS } from './constants';
import { developPrompt, finalizeAndTranslatePrompt } from './services/geminiService';
import Header from './components/Header';
import InputCard from './components/InputCard';
import OutputArea from './components/OutputArea';
import Spinner from './components/Spinner';
import TitlePage from './components/TitlePage';
import WelcomePage from './components/WelcomePage';
import LoginPage from './components/LoginPage';
import AboutPage from './components/AboutPage';
import TutorialPage from './components/TutorialPage';
import Clock from './components/Clock';

type View = 'title' | 'welcome' | 'login' | 'about' | 'tutorial' | 'generator';

const App: React.FC = () => {
  const [promptData, setPromptData] = useState<PromptData>(INITIAL_PROMPT_DATA);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [finalIndonesianPrompt, setFinalIndonesianPrompt] = useState('');
  const [finalEnglishPrompt, setFinalEnglishPrompt] = useState('');
  const [finalEnglishJsonPrompt, setFinalEnglishJsonPrompt] = useState('');
  const [finalEnglishNoScenesPrompt, setFinalEnglishNoScenesPrompt] = useState('');
  const [finalEnglishJsonNoScenesPrompt, setFinalEnglishJsonNoScenesPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [currentView, setCurrentView] = useState<View>('title');
  const [userName, setUserName] = useState('');

  const handleInputChange = useCallback((field: keyof PromptData, value: string) => {
    setPromptData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDevelop = async (fromImage: boolean) => {
    if (!promptData.ide_prompt) {
      setError("Harap masukkan ide prompt terlebih dahulu.");
      return;
    }
    if (fromImage && !imageBase64) {
      setError("Harap unggah gambar terlebih dahulu untuk mengembangkan dari gambar.");
      return;
    }
    
    setIsLoading(true);
    setError(null);

    try {
      const developedData = await developPrompt(promptData.ide_prompt, fromImage ? imageBase64 : null);
      setPromptData(developedData);
    } catch (err) {
      console.error(err);
      setError("Gagal mengembangkan prompt. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateFinal = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const results = await finalizeAndTranslatePrompt(promptData);
      setFinalIndonesianPrompt(results.indonesian);
      setFinalEnglishPrompt(results.englishWithScenes);
      setFinalEnglishJsonPrompt(results.englishJsonWithScenes);
      setFinalEnglishNoScenesPrompt(results.englishNoScenes);
      setFinalEnglishJsonNoScenesPrompt(results.englishJsonNoScenes);
    } catch (err) {
      console.error(err);
      setError("Gagal menghasilkan prompt akhir. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderGenerator = () => {
    const idePromptField = PROMPT_FIELDS.find(f => f.id === 'ide_prompt');
    const gridFields = PROMPT_FIELDS.filter(f => f.id !== 'ide_prompt');

    return (
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-4 animate-fadeInUp">
          <p className="text-xl text-gray-600 font-medium">
            Selamat merancang, <span className="font-bold text-pink-500">{userName}</span>!
          </p>
        </div>
        <Clock />
        <Header />

        {error && (
          <div className="bg-red-200 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-lg shadow-md" role="alert">
            <p className="font-bold">Terjadi Kesalahan</p>
            <p>{error}</p>
          </div>
        )}

        <main className="space-y-8">
          <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/50">
            <h2 className="text-2xl font-bold text-cyan-600 mb-4">Langkah 1: Isi Detail Prompt</h2>
            <div className="space-y-5">
              
              {idePromptField && (
                 <InputCard
                    key={idePromptField.id}
                    label={idePromptField.label}
                    color={idePromptField.color}
                 >
                    <textarea
                      id={idePromptField.id}
                      value={promptData[idePromptField.id]}
                      onChange={(e) => handleInputChange(idePromptField.id, e.target.value)}
                      className="w-full p-2 border-0 rounded-md bg-white/50 focus:ring-2 focus:ring-pink-400 transition"
                      rows={4}
                      placeholder="Contoh: Seorang gadis penyihir menemukan buku kuno di hutan ajaib."
                    />
                    <div className="mt-3 space-y-2">
                       <div className="flex items-center justify-center p-2 border-2 border-dashed rounded-lg border-blue-300 bg-blue-50">
                         <input type="file" accept="image/*" onChange={handleFileChange} className="text-sm text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-200 file:text-blue-700 hover:file:bg-blue-300 cursor-pointer"/>
                       </div>
                       <button onClick={() => handleDevelop(true)} disabled={isLoading || !imageBase64} className="w-full text-sm bg-blue-400 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg transition disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center">
                         Kembangkan dari Gambar
                       </button>
                       <button onClick={() => handleDevelop(false)} disabled={isLoading} className="w-full text-sm bg-pink-400 hover:bg-pink-500 text-white font-bold py-2 px-4 rounded-lg transition disabled:bg-gray-300 disabled:cursor-not-allowed">
                         Kembangkan dari Teks
                       </button>
                    </div>
                 </InputCard>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                 {gridFields.map((fieldInfo) => (
                    <InputCard
                        key={fieldInfo.id}
                        label={fieldInfo.label}
                        color={fieldInfo.color}
                    >
                      <textarea
                          id={fieldInfo.id}
                          value={promptData[fieldInfo.id]}
                          onChange={(e) => handleInputChange(fieldInfo.id, e.target.value)}
                          className="w-full p-2 border-0 rounded-md bg-white/50 focus:ring-2 focus:ring-pink-400 transition resize-none"
                          rows={2}
                          disabled={fieldInfo.id === 'negative_prompt'}
                      />
                    </InputCard>
                 ))}
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <button
              onClick={handleGenerateFinal}
              disabled={isLoading}
              className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-500 hover:to-purple-600 text-white font-bold py-3 px-10 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Buat Prompt Akhir
            </button>
          </div>
          
          {(finalIndonesianPrompt || finalEnglishPrompt) && (
            <OutputArea
              indonesianPrompt={finalIndonesianPrompt}
              onIndonesianChange={setFinalIndonesianPrompt}
              englishPrompt={finalEnglishPrompt}
              englishJsonPrompt={finalEnglishJsonPrompt}
              englishNoScenesPrompt={finalEnglishNoScenesPrompt}
              englishJsonNoScenesPrompt={finalEnglishJsonNoScenesPrompt}
            />
          )}

        </main>
      </div>
    );
  };

  const renderContent = () => {
    switch (currentView) {
      case 'title':
        return <TitlePage onComplete={() => setCurrentView('welcome')} />;
      case 'welcome':
        return <WelcomePage onNext={() => setCurrentView('login')} />;
      case 'login':
        return <LoginPage onLogin={(name) => { setUserName(name); setCurrentView('about'); }} />;
      case 'about':
        return <AboutPage onNext={() => setCurrentView('tutorial')} userName={userName} />;
      case 'tutorial':
        return <TutorialPage onStart={() => setCurrentView('generator')} />;
      case 'generator':
        return renderGenerator();
      default:
        return <TitlePage onComplete={() => setCurrentView('welcome')} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 text-gray-700 p-4 sm:p-6 lg:p-8">
      {isLoading && <Spinner />}
      {renderContent()}
    </div>
  );
};

export default App;