import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Camera, Upload, X, Smartphone, AlertCircle } from 'lucide-react';

interface CameraCaptureProps {
  onCapture: (imageSrc: string) => void;
}

export const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [mode, setMode] = useState<'camera' | 'upload' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      setStream(mediaStream);
      setMode('camera');
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      console.error("Error accessing camera:", err);
      // Specific error handling for better UX
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setError("Camera permission was denied. Please allow camera access in your browser settings to continue.");
      } else if (err.name === 'NotFoundError') {
        setError("No camera found on this device.");
      } else if (err.name === 'NotReadableError') {
        setError("Camera is currently in use by another application.");
      } else {
        setError("Unable to access camera. Please check permissions or use the upload option.");
      }
    }
  };

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  }, [stream]);

  // Clean up on unmount
  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Flip horizontally for a mirror effect if using front camera
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        const imageSrc = canvas.toDataURL('image/jpeg', 0.9);
        stopCamera();
        onCapture(imageSrc);
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          onCapture(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  if (mode === 'camera') {
    return (
      <div className="relative w-full max-w-lg mx-auto bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="w-full h-auto transform -scale-x-100" // Mirror CSS
        />
        <canvas ref={canvasRef} className="hidden" />
        
        <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-6">
          <button 
            onClick={() => { stopCamera(); setMode(null); }}
            className="p-4 bg-slate-800/80 hover:bg-slate-700 backdrop-blur rounded-full text-white transition-all"
          >
            <X className="w-6 h-6" />
          </button>
          <button 
            onClick={capturePhoto}
            className="p-6 bg-white hover:bg-slate-100 rounded-full text-slate-900 shadow-lg shadow-white/20 transform hover:scale-105 transition-all border-4 border-slate-200"
          >
            <Camera className="w-8 h-8" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full grid gap-6 grid-cols-1 sm:grid-cols-2">
      <div 
        onClick={startCamera}
        className="group cursor-pointer p-8 rounded-2xl bg-slate-800/50 border-2 border-slate-700 hover:border-purple-500 hover:bg-slate-800 transition-all flex flex-col items-center justify-center gap-4 text-center min-h-[240px]"
      >
        <div className="p-4 rounded-full bg-slate-700 group-hover:bg-purple-500/20 group-hover:text-purple-400 transition-colors">
          <Camera className="w-10 h-10" />
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">Take a Photo</h3>
          <p className="text-slate-400 text-sm">Use your webcam to snap a quick selfie.</p>
        </div>
      </div>

      <div className="relative group p-8 rounded-2xl bg-slate-800/50 border-2 border-slate-700 hover:border-pink-500 hover:bg-slate-800 transition-all flex flex-col items-center justify-center gap-4 text-center min-h-[240px]">
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileUpload}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className="p-4 rounded-full bg-slate-700 group-hover:bg-pink-500/20 group-hover:text-pink-400 transition-colors">
          <Upload className="w-10 h-10" />
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">Upload Image</h3>
          <p className="text-slate-400 text-sm">Select an existing photo from your device.</p>
        </div>
      </div>

      {error && (
        <div className="sm:col-span-2 text-center text-red-200 bg-red-900/30 p-4 rounded-xl border border-red-800/50 flex items-center justify-center gap-2">
          <AlertCircle className="w-5 h-5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};