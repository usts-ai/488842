export type EventCategory = 'concert' | 'soiree' | 'festival';

export interface NoctisEvent {
  id: string;
  title: string;
  venue: string;
  date: string;
  time: string;
  category: EventCategory;
  rating: number;
  reviews: number;
  distance: string;
  image: string;
  featured?: boolean;
  price: string;
}

export interface Venue {
  id: string;
  name: string;
  type: string;
  rating: number;
  image: string;
  openUntil: string;
}

export const categories: { id: EventCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'concert', label: 'Concerts' },
  { id: 'soiree', label: 'Soirées' },
  { id: 'festival', label: 'Festivals' },
];

export const events: NoctisEvent[] = [
  {
    id: '1',
    title: 'Nuit Électro — Rooftop Session',
    venue: 'Le Perchoir Marais',
    date: 'Ven. 29 Août',
    time: '22h00',
    category: 'soiree',
    rating: 4.8,
    reviews: 234,
    distance: '0,8 km',
    image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f962e?w=800&q=80',
    featured: true,
    price: 'Gratuit',
  },
  {
    id: '2',
    title: 'Jazz & Cocktails au Sunset',
    venue: 'Blue Note Paris',
    date: 'Sam. 30 Août',
    time: '20h30',
    category: 'concert',
    rating: 4.6,
    reviews: 189,
    distance: '1,2 km',
    image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35b28a?w=800&q=80',
    price: '25 €',
  },
  {
    id: '3',
    title: 'Festival Nuit Blanche',
    venue: 'Parc de la Villette',
    date: 'Dim. 31 Août',
    time: '18h00',
    category: 'festival',
    rating: 4.9,
    reviews: 512,
    distance: '3,5 km',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80',
    price: '45 €',
  },
  {
    id: '4',
    title: 'DJ Set — Deep House Vibes',
    venue: 'Concrete Paris',
    date: 'Ven. 29 Août',
    time: '23h30',
    category: 'soiree',
    rating: 4.7,
    reviews: 367,
    distance: '2,1 km',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
    price: '18 €',
  },
  {
    id: '5',
    title: 'Live Indie — Scène Ouverte',
    venue: 'La Cigale',
    date: 'Jeu. 28 Août',
    time: '21h00',
    category: 'concert',
    rating: 4.5,
    reviews: 98,
    distance: '1,8 km',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    price: '15 €',
  },
  {
    id: '6',
    title: 'Neon Nights — Techno Warehouse',
    venue: 'Glazart',
    date: 'Sam. 30 Août',
    time: '00h00',
    category: 'festival',
    rating: 4.4,
    reviews: 276,
    distance: '4,2 km',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
    price: '22 €',
  },
];

export const venues: Venue[] = [
  {
    id: 'v1',
    name: 'Rex Club',
    type: 'Club électro',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1566737230860-fdf831a5f313?w=400&q=80',
    openUntil: '06h00',
  },
  {
    id: 'v2',
    name: 'Social Club',
    type: 'Bar & Live',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1572116469696-31de277f1a10?w=400&q=80',
    openUntil: '04h00',
  },
  {
    id: 'v3',
    name: 'Wanderlust',
    type: 'Rooftop & Terrasse',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&q=80',
    openUntil: '02h00',
  },
];

export const navItems = [
  { id: 'home', label: 'Accueil' },
  { id: 'explore', label: 'Explorer' },
  { id: 'messages', label: 'Messages' },
  { id: 'profile', label: 'Profil' },
];
