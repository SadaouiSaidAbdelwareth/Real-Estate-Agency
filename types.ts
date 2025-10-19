
export type ApartmentType = 'appartement' | 'duplex' | 'penthouse' | 'local commercial' | 'bureau';
export type ApartmentStatus = 'disponible' | 'réservé' | 'vendu';

export interface Apartment {
  id: string;
  title: string;
  type: ApartmentType;
  residence: string;
  price: number;
  location: string;
  surface: number;
  rooms: number;
  bathrooms: number;
  floor: number;
  features: string[];
  images: string[];
  matterportUrl?: string;
  status: ApartmentStatus;
  description: string;
  createdAt: Date;
  isNew: boolean;
}
