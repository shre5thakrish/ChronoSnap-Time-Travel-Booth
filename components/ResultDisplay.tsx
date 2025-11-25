import React from 'react';
import { GeneratedImage, Scene } from '../types';
import { Download, Share2, RefreshCw, ArrowRight } from 'lucide-react';

interface ResultDisplayProps {
  result: GeneratedImage;
  originalImage: string;
  scene: Scene;
  onReset: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, originalImage, scene, onReset }) => {
  
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = result.imageUrl;
    link.download = `chronosnap-${scene.id}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="animate-fade-in space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
          Arrival Confirmed: {scene.title}
        </h2>
        <p className="text-slate-400">Your temporal displacement was successful.</p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8">
        
        {/* Main Result */}
        <div className="relative group w-full max-w-lg">
           <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
           <div className="relative rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-900 shadow-2xl">
             <img 
              src={result.imageUrl} 
              alt="Generated Time Travel" 
              className="w-full h-auto"
            />
           </div>
           
           <div className="absolute top-4 right-4 flex gap-2">
             <span className="px-3 py-1 bg-black/60 backdrop-blur rounded-full text-xs font-medium text-white border border-white/10">
               Gemini 2.5 Flash
             </span>
           </div>
        </div>

        {/* Side Controls & Original */}
        <div className="flex flex-col gap-6 w-full max-w-xs">
          
          <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
             <div className="flex items-center justify-between mb-3">
               <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Source Identity</span>
             </div>
             <div className="flex items-center gap-4">
               <img src={originalImage} className="w-16 h-16 rounded-lg object-cover border border-slate-600" alt="Original" />
               <ArrowRight className="text-slate-500" />
               <div className="text-2xl">{scene.icon}</div>
             </div>
          </div>

          <button 
            onClick={handleDownload}
            className="w-full py-4 bg-white text-slate-900 rounded-xl font-bold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-white/10"
          >
            <Download className="w-5 h-5" /> Download Photo
          </button>
          
          <button 
            onClick={onReset}
            className="w-full py-4 bg-slate-800 text-white rounded-xl font-semibold hover:bg-slate-700 transition-colors flex items-center justify-center gap-2 border border-slate-700"
          >
            <RefreshCw className="w-5 h-5" /> Travel Again
          </button>

        </div>
      </div>
    </div>
  );
};
