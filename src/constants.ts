export interface Product {
  id: string;
  name: string;
  category: 'Decorative' | 'Technical';
  price: number;
  description: string;
  image: string;
  specs?: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Lustre Aura Gold',
    category: 'Decorative',
    price: 1250,
    description: 'Un lustre majestueux en laiton brossé et cristal, créant une ambiance chaleureuse et sophistiquée.',
    image: 'https://images.unsplash.com/photo-1543198126-a8ad8e47fb21?auto=format&fit=crop&q=80&w=800',
    specs: ['Laiton Brossé', 'Cristal K9', 'LED Intégrée', 'Ø 80cm']
  },
  {
    id: '2',
    name: 'Applique Murale Minimal',
    category: 'Technical',
    price: 210,
    description: 'Éclairage indirect précis pour souligner les textures murales et créer une profondeur architecturale.',
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=800',
    specs: ['Aluminium Noir', 'IP44', '3000K', 'Angle 45°']
  },
  {
    id: '3',
    name: 'Lampe de Table Eclipse',
    category: 'Decorative',
    price: 450,
    description: 'Une pièce sculpturale jouant sur les ombres portées, idéale pour un bureau ou un salon contemporain.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800',
    specs: ['Marbre Noir', 'Verre Opale', 'Variateur tactile']
  },
  {
    id: '4',
    name: 'Spot Encastrable Pro-Light',
    category: 'Technical',
    price: 85,
    description: 'Solution technique haute performance avec un rendu des couleurs exceptionnel (CRI > 95).',
    image: 'https://images.unsplash.com/photo-1553095066-5014bc7b7f2d?auto=format&fit=crop&q=80&w=800',
    specs: ['Anti-éblouissement', 'CRI 97', 'Dimmable DALI']
  },
  {
    id: '5',
    name: 'Suspension Orion',
    category: 'Decorative',
    price: 890,
    description: 'Inspirée par les constellations, cette suspension diffuse une lumière douce et étoilée.',
    image: 'https://images.unsplash.com/photo-1517991104123-1d56a72ad0a2?auto=format&fit=crop&q=80&w=800',
    specs: ['Acier Inoxydable', 'Fibre Optique', 'Ø 60cm']
  },
  {
    id: '6',
    name: 'Projecteur Rail Focus',
    category: 'Technical',
    price: 175,
    description: 'Projecteur orientable sur rail pour galeries d\'art et espaces commerciaux exigeants.',
    image: 'https://images.unsplash.com/photo-1524484485831-a92ffc0bc0bc?auto=format&fit=crop&q=80&w=800',
    specs: ['Zoom Manuel', 'Rotation 360°', 'Filtres inclus']
  }
];
