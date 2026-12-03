import logoFungHua from './logofunghua.png';
import foto1 from './foto1.webp';
import foto2 from './foto2.webp';
import foto3 from './foto3.webp';
import foto4 from './foto4.webp';
import foto5 from './foto5.webp';
import foto6 from './foto6.webp';

export const MEDIA_ASSETS = {
  logo: logoFungHua,
  heroDish: foto2,
  facade: foto3,
  featuredDishes: {
    'oferta-2a': foto1,
    'esp-3': foto4,
    'esp-4': foto5,
    'car-1': foto2,
    'dientes-dragon': foto6,
  },
  gallery: [
    { id: 'g1', src: foto3, alt: 'Fachada de Restaurant Fung Hua en Antofagasta' },
    { id: 'g2', src: foto4, alt: 'Nido crocante de la casa servido en mesa' },
    { id: 'g3', src: foto2, alt: 'Salteado al wok servido al momento' },
    { id: 'g4', src: foto6, alt: 'Preparación tradicional con vegetales' },
  ],
};