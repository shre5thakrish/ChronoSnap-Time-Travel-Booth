import { Scene } from './types';

export const SCENES: Scene[] = [
  {
    id: 'ancient-egypt',
    title: 'Ancient Egypt',
    description: 'The era of pharaohs and pyramids.',
    promptModifier: 'as an Ancient Egyptian nobility, wearing gold jewelry, linen robes, and headdress, standing in front of the Great Pyramids of Giza at sunset, warm golden lighting, cinematic, photorealistic, 8k',
    icon: '🐫',
    color: 'from-yellow-600 to-orange-500'
  },
  {
    id: 'victorian-london',
    title: 'Victorian London',
    description: 'Steam, fog, and industrial elegance.',
    promptModifier: 'dressed in 19th-century Victorian steampunk fashion, standing on a cobblestone street in foggy London with gas lamps, moody atmosphere, industrial aesthetic, detailed textures, photorealistic',
    icon: '🎩',
    color: 'from-slate-600 to-gray-800'
  },
  {
    id: 'cyberpunk-2077',
    title: 'Neo Tokyo 2077',
    description: 'A neon-soaked futuristic metropolis.',
    promptModifier: 'in a futuristic cyberpunk city, wearing high-tech tactical gear with neon accents, rain-slicked streets reflecting neon lights, holographic billboards in background, cinematic sci-fi style, highly detailed',
    icon: '🦾',
    color: 'from-pink-600 to-purple-600'
  },
  {
    id: 'medieval-knight',
    title: 'Medieval Kingdom',
    description: 'Knights, castles, and honor.',
    promptModifier: 'wearing shining silver plate armor as a medieval knight, standing in a castle courtyard, banners flying, stone walls, dramatic lighting, heroic pose, photorealistic, 8k resolution',
    icon: '⚔️',
    color: 'from-red-700 to-red-900'
  },
  {
    id: '1920s-jazz',
    title: 'Roaring 20s',
    description: 'Jazz, flappers, and art deco.',
    promptModifier: 'dressed in 1920s Gatsby style fashion, art deco ballroom background with chandeliers, vintage film grain, elegant, glamorous atmosphere, black and white photography style with selective color',
    icon: '🎷',
    color: 'from-yellow-400 to-yellow-600'
  },
  {
    id: 'wild-west',
    title: 'The Wild West',
    description: 'Cowboys, saloons, and the frontier.',
    promptModifier: 'as a rugged cowboy/cowgirl in the American Wild West, wearing a leather hat, vest, and bandana, wooden saloon background, dusty atmosphere, warm sunlight, western movie aesthetic',
    icon: '🤠',
    color: 'from-orange-700 to-amber-700'
  }
];
