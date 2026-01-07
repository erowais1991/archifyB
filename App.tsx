
import React, { useState, useRef, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import { ARCHITECTURE_STYLES } from './constants';
import { AppStatus, ProcessingResult, ArchitectureStyle } from './types';
import { generateArchitecturalPlan } from './services/geminiService';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [selectedStyle, setSelectedStyle] = useState<ArchitectureStyle>(ARCHITECTURE_STYLES[0]);
  const [result, setResult] = useState<ProcessingResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processImage = async (file: File) => {
    try {
      setStatus(AppStatus.UPLOADING);
      setError(null);

      // Convert file to base64
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve, reject) => {
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
      });
      reader.readAsDataURL(file);
      const originalBase64 = await base64Promise;

      setStatus(AppStatus.PROCESSING);
      
      const generatedPlan = await generateArchitecturalPlan(originalBase64, selectedStyle.prompt);

      setResult({
        originalImage: originalBase64,
        generatedImage: generatedPlan,
        timestamp: Date.now()
      });
      setStatus(AppStatus.COMPLETED);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred. Please try again.");
      setStatus(AppStatus.ERROR);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImage(file);
    }
  };

  const reset = () => {
    setStatus(AppStatus.IDLE);
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const downloadImage = () => {
    if (!result) return;
    const link = document.createElement('a');
    link.href = result.generatedImage;
    link.download = `archifyb-plan-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen pb-24">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4">
        {status === AppStatus.IDLE && <Hero />}

        {/* Style Selection */}
        {(status === AppStatus.IDLE || status === AppStatus.ERROR) && (
          <div className="max-w-4xl mx-auto mb-12">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 text-center">
              1. Choose your output style
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ARCHITECTURE_STYLES.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    selectedStyle.id === style.id
                      ? 'border-indigo-600 bg-indigo-50 shadow-md ring-1 ring-indigo-600'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold text-slate-900 mb-1">{style.name}</div>
                  <div className="text-xs text-slate-500 leading-tight">{style.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Upload Section */}
        {(status === AppStatus.IDLE || status === AppStatus.ERROR) && (
          <div className="max-w-xl mx-auto">
             <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 text-center">
              2. Upload your sketch
            </h3>
            <div 
              className="relative group border-2 border-dashed border-slate-300 rounded-3xl p-12 text-center bg-white hover:border-indigo-400 hover:bg-slate-50 transition-all cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-indigo-100 transition-transform">
                <svg className="w-8 h-8 text-slate-400 group-hover:text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
              </div>
              <p className="text-lg font-semibold text-slate-900 mb-1">Click to upload sketch</p>
              <p className="text-sm text-slate-500">JPG, PNG or WEBP up to 10MB</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {(status === AppStatus.PROCESSING || status === AppStatus.UPLOADING) && (
          <div className="max-w-2xl mx-auto py-12 text-center">
            <div className="mb-8 relative w-32 h-32 mx-auto">
              <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              {status === AppStatus.UPLOADING ? 'Analyzing sketch...' : 'Generating Blueprint...'}
            </h2>
            <p className="text-slate-500">
              Our AI is interpreting your hand-drawn lines and converting them into a high-precision architectural plan. This usually takes 10-20 seconds.
            </p>
          </div>
        )}

        {/* Error State */}
        {status === AppStatus.ERROR && (
          <div className="max-w-xl mx-auto mt-8 p-4 bg-red-50 border border-red-200 rounded-xl text-center">
            <p className="text-red-600 font-medium mb-2">Error Processing Sketch</p>
            <p className="text-red-500 text-sm mb-4">{error}</p>
            <button 
              onClick={reset}
              className="text-red-700 underline text-sm font-semibold hover:text-red-800"
            >
              Try another sketch
            </button>
          </div>
        )}

        {/* Results Section */}
        {status === AppStatus.COMPLETED && result && (
          <div className="max-w-6xl mx-auto py-12">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              
              {/* Comparison Preview */}
              <div className="w-full md:w-2/3 space-y-8">
                <div className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
                      Generated Architectural Plan
                    </h2>
                    <div className="flex gap-2">
                      <button 
                        onClick={downloadImage}
                        className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md active:scale-95"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4-4v12" />
                        </svg>
                        Download Free
                      </button>
                    </div>
                  </div>
                  <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 relative">
                    <img 
                      src={result.generatedImage} 
                      alt="Generated Plan" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Sidebar Info */}
              <div className="w-full md:w-1/3 space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Original Sketch</h4>
                  <div className="aspect-square bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
                    <img 
                      src={result.originalImage} 
                      alt="Original" 
                      className="w-full h-full object-cover opacity-80"
                    />
                  </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-2xl text-white">
                  <h4 className="font-bold mb-2">What's Next?</h4>
                  <p className="text-sm text-slate-400 mb-4">You can use this plan to consult with a professional architect or import it into CAD software.</p>
                  <button 
                    onClick={reset}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-semibold transition-colors border border-slate-700"
                  >
                    Process New Sketch
                  </button>
                </div>

                <div className="p-4 border-2 border-indigo-100 rounded-2xl bg-indigo-50/30">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-bold">
                      ?
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Not what you expected?</p>
                      <p className="text-xs text-slate-600 mt-1">Try ensuring your sketch has high contrast and clear lines for the best AI interpretation.</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}
      </main>

      {/* Persistent Call-to-Action / Status Bar */}
      {status === AppStatus.COMPLETED && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md px-4 animate-bounce-in">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xl flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="font-semibold text-slate-900">Plan Generated!</p>
            </div>
            <button 
              onClick={downloadImage}
              className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold"
            >
              Save Now
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-24 border-t border-slate-200 py-12 text-center text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2024 ArchifyB.Ai. Professional AI Architectural Solutions.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
