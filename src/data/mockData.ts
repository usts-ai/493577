export type Metier =
  | 'Tous'
  | 'Artisanat'
  | 'Beauté'
  | 'Restauration'
  | 'Création'
  | 'Services';

export interface Realisation {
  id: string;
  titre: string;
  description: string;
  image: string;
  metier: Metier;
  ville: string;
  distance: string;
  pro: {
    nom: string;
    avatar: string;
    metierLabel: string;
    note: number;
    avis: number;
    premium: boolean;
  };
  likes: number;
}

export interface Categorie {
  id: Metier;
  label: string;
  couleur: string;
}

export const categories: Categorie[] = [
  { id: 'Tous', label: 'Tout découvrir', couleur: '#003366' },
  { id: 'Artisanat', label: 'Artisanat', couleur: '#FF6600' },
  { id: 'Beauté', label: 'Beauté & bien-être', couleur: '#9C27B0' },
  { id: 'Restauration', label: 'Restauration', couleur: '#4CAF50' },
  { id: 'Création', label: 'Création', couleur: '#00C9FF' },
  { id: 'Services', label: 'Services', couleur: '#FF5252' },
];

export const realisations: Realisation[] = [
  {
    id: '1',
    titre: 'Table en chêne massif sur mesure',
    description: 'Pièce unique réalisée à la main pour une famille lyonnaise.',
    image:
      'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&q=80',
    metier: 'Artisanat',
    ville: 'Lyon',
    distance: '1,2 km',
    pro: {
      nom: 'Marc Duval',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      metierLabel: 'Ébéniste',
      note: 4.9,
      avis: 48,
      premium: true,
    },
    likes: 214,
  },
  {
    id: '2',
    titre: 'Tarte citron meringuée signature',
    description: 'Pâtisserie artisanale du jour, beurre AOP et agrumes frais.',
    image:
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80',
    metier: 'Restauration',
    ville: 'Paris 11e',
    distance: '800 m',
    pro: {
      nom: 'Camille Roux',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      metierLabel: 'Pâtissière',
      note: 4.8,
      avis: 126,
      premium: true,
    },
    likes: 389,
  },
  {
    id: '3',
    titre: 'Coupe balayage naturel',
    description: 'Coloration végétale et coupe structurée pour sublimer le visage.',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80',
    metier: 'Beauté',
    ville: 'Bordeaux',
    distance: '2,4 km',
    pro: {
      nom: 'Léa Martin',
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      metierLabel: 'Coiffeuse',
      note: 4.7,
      avis: 92,
      premium: false,
    },
    likes: 167,
  },
  {
    id: '4',
    titre: 'Vases en grès émaillé',
    description: 'Série limitée tournée au tour, émaux mates et brillants.',
    image:
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80',
    metier: 'Création',
    ville: 'Nantes',
    distance: '3,1 km',
    pro: {
      nom: 'Inès Lambert',
      avatar:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
      metierLabel: 'Céramiste',
      note: 5.0,
      avis: 37,
      premium: true,
    },
    likes: 256,
  },
  {
    id: '5',
    titre: 'Composition florale printanière',
    description: 'Bouquet local de saison pour un événement privé.',
    image:
      'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800&q=80',
    metier: 'Création',
    ville: 'Lille',
    distance: '1,8 km',
    pro: {
      nom: 'Sophie Bernard',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      metierLabel: 'Fleuriste',
      note: 4.9,
      avis: 64,
      premium: false,
    },
    likes: 198,
  },
  {
    id: '6',
    titre: 'Menu découverte du week-end',
    description: 'Cuisine de marché, produits locaux et assiettes généreuses.',
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    metier: 'Restauration',
    ville: 'Toulouse',
    distance: '900 m',
    pro: {
      nom: 'Antoine Perez',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
      metierLabel: 'Chef cuisinier',
      note: 4.6,
      avis: 201,
      premium: true,
    },
    likes: 412,
  },
  {
    id: '7',
    titre: 'Collier artisanal en laiton',
    description: 'Bijou fait main, finition brossée et pierre semi-précieuse.',
    image:
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
    metier: 'Création',
    ville: 'Marseille',
    distance: '2,0 km',
    pro: {
      nom: 'Nora El Amrani',
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
      metierLabel: 'Bijoutière',
      note: 4.8,
      avis: 55,
      premium: true,
    },
    likes: 301,
  },
  {
    id: '8',
    titre: 'Rénovation murale contemporaine',
    description: 'Peinture décorative et enduit à la chaux pour un salon lumineux.',
    image:
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80',
    metier: 'Services',
    ville: 'Rennes',
    distance: '4,5 km',
    pro: {
      nom: 'Julien Moreau',
      avatar:
        'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&q=80',
      metierLabel: 'Peintre décorateur',
      note: 4.7,
      avis: 73,
      premium: false,
    },
    likes: 142,
  },
  {
    id: '9',
    titre: 'Installation plomberie cuisine',
    description: 'Pose soignée, conseils personnalisés et finitions propres.',
    image:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80',
    metier: 'Services',
    ville: 'Strasbourg',
    distance: '3,7 km',
    pro: {
      nom: 'Karim Benali',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      metierLabel: 'Plombier',
      note: 4.5,
      avis: 88,
      premium: false,
    },
    likes: 97,
  },
  {
    id: '10',
    titre: 'Soin visage hydratant signature',
    description: 'Rituel bien-être aux actifs naturels, peau apaisée et éclatante.',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
    metier: 'Beauté',
    ville: 'Nice',
    distance: '1,5 km',
    pro: {
      nom: 'Emma Girard',
      avatar:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
      metierLabel: 'Esthéticienne',
      note: 4.9,
      avis: 110,
      premium: true,
    },
    likes: 275,
  },
  {
    id: '11',
    titre: 'Atelier menuiserie ouverte',
    description: 'Création de meubles sur mesure dans mon atelier de quartier.',
    image:
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80',
    metier: 'Artisanat',
    ville: 'Grenoble',
    distance: '2,9 km',
    pro: {
      nom: 'Thomas Lefèvre',
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
      metierLabel: 'Menuisier',
      note: 4.8,
      avis: 41,
      premium: true,
    },
    likes: 183,
  },
  {
    id: '12',
    titre: 'Bagues sculptées à la main',
    description: 'Collection capsule en argent recyclé, gravures personnalisées.',
    image:
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80',
    metier: 'Création',
    ville: 'Montpellier',
    distance: '1,1 km',
    pro: {
      nom: 'Clara Petit',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      metierLabel: 'Créatrice bijoux',
      note: 5.0,
      avis: 29,
      premium: false,
    },
    likes: 228,
  },
];

export const navItems = [
  { id: 'decouvrir', label: 'Découvrir' },
  { id: 'recherche', label: 'Recherche' },
  { id: 'messages', label: 'Messages' },
  { id: 'profil', label: 'Profil' },
];

export const footerLinks = {
  decouvrir: ['Fil de réalisations', 'Métiers', 'À proximité', 'Avis clients'],
  pros: ['Créer mon profil', 'Publier une réalisation', 'Abonnement Pro', 'Messagerie'],
  legal: ['Mentions légales', 'Politique RGPD', 'CGU', 'Contact'],
};
