export type AppState = 'capture' | 'select-scene' | 'processing' | 'result';

export interface Scene {
  id: string;
  title: string;
  description: string;
  promptModifier: string;
  icon: string; // URL or emoji
  color: string;
}

export interface GeneratedImage {
  imageUrl: string;
  timestamp: number;
}
