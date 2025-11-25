import React, { useState } from 'react';
import { CameraCapture } from './components/CameraCapture';
import { SceneSelector } from './components/SceneSelector';
import { ResultDisplay } from './components/ResultDisplay';
import { generateTimeTravelImage, analyzeImage, generateImageEdit } from './services/geminiService';
import { AppState, Scene, GeneratedImage } from './types';
import { History, Sparkles, AlertCircle, RefreshCw, ScanEye, Wand2 } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('capture');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [selectedScene, setSelectedScene] = useState<Scene | null>(null);
  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // New state for Analysis and Custom Edit
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');

  const handleImageCapture = (imageSrc: string) => {
    setCapturedImage(imageSrc);
    setAppState('select-scene');
    setError(null);
    setAnalysisResult(null);
    setCustomPrompt('');
  };

  const handleSceneSelect = async (scene: Scene) => {
    if (!capturedImage) return;

    setSelectedScene(scene);
    setAppState('processing');
    setLoading(true);
    setError(null);

    try {
      const result = await generateTimeTravelImage(capturedImage, scene);
      setGeneratedImage(result);
      setAppState('result');
    } catch (err) {
      console.error("Generation failed:", err);
      setError("Failed to travel through time. The temporal vortex is unstable. Please try again.");
      setAppState('select-scene');
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!capturedImage) return;
    setIsAnalyzing(true);
    setAnalysisResult(null);
    try {
      const result = await analyzeImage(capturedImage);
      setAnalysisResult(result);
    } catch (err) {
      console.error("Analysis failed:", err);
      // Don't block the UI, just log or maybe small toast
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCustomEdit = async () => {
    if (!capturedImage || !customPrompt.trim()) return;

    const customScene: Scene = {
      id: 'custom-edit',
      title: 'Custom Reality',
      description: 'Your own creation',
      promptModifier: customPrompt,
      icon: '✨',
      color: 'from-blue-600 to-indigo-600'
    };

    setSelectedScene(customScene);
    setAppState('processing');
    setLoading(true);
    setError(null);

    try {
      const result = await generateImageEdit(capturedImage, customPrompt);
      setGeneratedImage(result);
      setAppState('result');
    } catch (err) {
      console.error("Generation failed:", err);
      setError("Failed to create your custom reality. Please try a different prompt.");
      setAppState('select-scene');
    } finally {
      setLoading(false);
    }
  };

  const resetApp = () => {
    setAppState('capture');
    setCapturedImage(null);
    setSelectedScene(null);
    setGeneratedImage(null);
    setError(null);
    setAnalysisResult(null);
    setCustomPrompt('');
  };

  return (
    <div className="min-h-screen flex flex-col retro-grid bg-slate-900 text-slate-100">
      <header className="p-6 border-b border-slate-700/50 backdrop-blur-md sticky top-0 z-50 bg-slate-900/80">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-lg shadow-lg shadow-purple-500/20">
              <History className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
              ChronoSnap
            </h1>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-400">
             {appState !== 'capture' && (
                <button 
                  onClick={resetApp}
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" /> Start Over
                </button>
             )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:p-6 flex flex-col">
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-center gap-3 text-red-200 animate-fade-in">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {appState === 'capture' && (
          <section className="flex-1 flex flex-col items-center justify-center animate-fade-in">
            <div className="w-full max-w-2xl">
              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold mb-4">Step into the Booth</h2>
                <p className="text-slate-400 text-lg">Take a selfie or upload a photo to begin your journey.</p>
              </div>
              <CameraCapture onCapture={handleImageCapture} />
            </div>
          </section>
        )}

        {appState === 'select-scene' && capturedImage && (
          <section className="flex-1 flex flex-col animate-fade-in">
             <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-3">Choose Your Destiny</h2>
                <p className="text-slate-400">Select a time period or create your own reality.</p>
              </div>
            
            <div className="flex flex-col lg:flex-row gap-8 items-start">
               {/* Left Column: Image & Analysis */}
               <div className="w-full lg:w-1/3 flex-shrink-0 flex flex-col gap-6">
                  <div className="sticky top-24 p-4 bg-slate-800/50 border border-slate-700 rounded-2xl backdrop-blur-sm">
                      <p className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wider">Subject</p>
                      <img 
                        src={capturedImage} 
                        alt="Source" 
                        className="w-full h-auto rounded-xl shadow-xl border border-slate-600/50 mb-4" 
                      />
                      
                      <div className="flex gap-2 mb-2">
                        <button 
                          onClick={handleAnalyze}
                          disabled={isAnalyzing}
                          className="flex-1 py-2 px-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 disabled:opacity-50 rounded-lg text-sm font-medium text-white transition-colors flex items-center justify-center gap-2"
                        >
                           {isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin"/> : <ScanEye className="w-4 h-4" />}
                           {isAnalyzing ? 'Analyzing...' : 'Analyze Photo'}
                        </button>
                        <button 
                          onClick={() => setAppState('capture')}
                          className="py-2 px-3 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm font-medium text-slate-200 transition-colors"
                        >
                          Retake
                        </button>
                      </div>

                      {analysisResult && (
                        <div className="mt-4 p-3 bg-slate-900/80 rounded-lg border border-slate-700 text-xs text-slate-300 max-h-48 overflow-y-auto leading-relaxed">
                          <p className="font-semibold text-indigo-400 mb-1">Analysis Report:</p>
                          {analysisResult}
                        </div>
                      )}
                  </div>
               </div>

               {/* Right Column: Custom Edit & Presets */}
               <div className="w-full lg:w-2/3 space-y-8">
                 
                 {/* Custom Edit Section */}
                 <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 p-6 rounded-2xl shadow-xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-blue-600/20 rounded-lg">
                        <Wand2 className="w-5 h-5 text-blue-400" />
                      </div>
                      <h3 className="text-xl font-bold">Custom Edit</h3>
                    </div>
                    <div className="flex gap-3">
                      <input 
                        type="text" 
                        value={customPrompt}
                        onChange={(e) => setCustomPrompt(e.target.value)}
                        placeholder="e.g., 'Add a retro filter', 'Make me a cyberpunk ninja', 'Remove background'"
                        className="flex-1 bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                        onKeyDown={(e) => e.key === 'Enter' && handleCustomEdit()}
                      />
                      <button 
                        onClick={handleCustomEdit}
                        disabled={!customPrompt.trim()}
                        className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-600/20"
                      >
                        Generate
                      </button>
                    </div>
                 </div>

                 <div className="relative">
                   <div className="absolute inset-0 flex items-center" aria-hidden="true">
                     <div className="w-full border-t border-slate-700"></div>
                   </div>
                   <div className="relative flex justify-center">
                     <span className="px-3 bg-slate-900 text-sm text-slate-500 uppercase tracking-widest font-semibold">Or choose a preset</span>
                   </div>
                 </div>

                 <SceneSelector onSelect={handleSceneSelect} />
               </div>
            </div>
          </section>
        )}

        {appState === 'processing' && (
           <div className="flex-1 flex flex-col items-center justify-center text-center animate-pulse">
              <div className="relative w-32 h-32 mb-8">
                <div className="absolute inset-0 border-4 border-purple-500/30 rounded-full animate-[spin_3s_linear_infinite]"></div>
                <div className="absolute inset-2 border-4 border-pink-500/50 rounded-full animate-[spin_2s_linear_infinite_reverse]"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-12 h-12 text-white animate-pulse" />
                </div>
              </div>
              <h2 className="text-3xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
                Warping Reality...
              </h2>
              <p className="text-slate-400 text-lg">
                {selectedScene?.id === 'custom-edit' ? 'Applying your custom edits...' : `Inserting you into ${selectedScene?.title}...`}
              </p>
           </div>
        )}

        {appState === 'result' && generatedImage && (
          <ResultDisplay 
            result={generatedImage} 
            originalImage={capturedImage!}
            scene={selectedScene!}
            onReset={resetApp} 
          />
        )}
      </main>

      <footer className="p-6 text-center text-slate-600 text-sm">
        <p>Powered by Gemini 2.5 Flash Image & Gemini 3 Pro</p>
      </footer>
    </div>
  );
};

export default App;