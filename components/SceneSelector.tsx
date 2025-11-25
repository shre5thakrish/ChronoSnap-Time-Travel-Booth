import React from 'react';
import { Scene } from '../types';
import { SCENES } from '../constants';

interface SceneSelectorProps {
  onSelect: (scene: Scene) => void;
}

export const SceneSelector: React.FC<SceneSelectorProps> = ({ onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {SCENES.map((scene) => (
        <button
          key={scene.id}
          onClick={() => onSelect(scene)}
          className="relative group overflow-hidden rounded-2xl bg-slate-800 border border-slate-700 hover:border-slate-500 text-left transition-all hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1"
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${scene.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
          
          <div className="p-6 relative z-10 flex items-start gap-4">
            <div className="text-4xl bg-slate-900/50 w-16 h-16 flex items-center justify-center rounded-2xl backdrop-blur-sm shadow-inner border border-white/5">
              {scene.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-1 text-slate-100 group-hover:text-white transition-colors">
                {scene.title}
              </h3>
              <p className="text-sm text-slate-400 group-hover:text-slate-300">
                {scene.description}
              </p>
            </div>
          </div>
          
          {/* Decorative stripe */}
          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${scene.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
        </button>
      ))}
    </div>
  );
};
