export interface SiteConfig {
  agencyName: string;
  logo: string; // URL or base64
  heroSlides: { image: string; alt: string }[];
  galleryItems: { src: string; title: string; year: number; location: string }[];
}

// Default Logo (SVG converted to data URI to be self-contained)
const defaultLogo = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIwIDBMMCAxMFYzMEwyMCA0MEw0MCAzMFYxMEwyMCAwWiIgZmlsbD0iI0ZCQkYyNCIvPgo8cGF0aCBkPSJNMTAgMTVWMjVMMjAgMzBMMzAgMjVWMTVMMjAgMjBMMTAgMTVaIiBmaWxsPSIjMUUyOTNCIi8+Cjwvc3ZnPgo=`;


export const defaultConfig: SiteConfig = {
  agencyName: "Agence Immobilière M2R",
  logo: defaultLogo,
  heroSlides: [
    {
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      alt: 'Villa moderne avec piscine'
    },
    {
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      alt: 'Façade de maison moderne'
    },
    {
      image: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      alt: 'Intérieur de salon luxueux'
    },
    {
      image: 'https://images.unsplash.com/photo-1598228723793-52759bba239c?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      alt: 'Maison de luxe avec éclairage nocturne'
    }
  ],
  galleryItems: [
    { src: "https://picsum.photos/seed/gal1/500/800", title: "Résidence El Yasmine", year: 2023, location: "Hydra" },
    { src: "https://picsum.photos/seed/gal2/500/600", title: "Les Jardins d'Eden", year: 2022, location: "Cheraga" },
    { src: "https://picsum.photos/seed/gal3/500/700", title: "Villa sur le Toit", year: 2024, location: "Ben Aknoun" },
    { src: "https://picsum.photos/seed/gal4/500/500", title: "Business Park", year: 2021, location: "Dely Ibrahim" },
    { src: "https://picsum.photos/seed/gal5/500/750", title: "Résidence La Perle", year: 2022, location: "El Biar" },
    { src: "https://picsum.photos/seed/gal6/500/550", title: "Le Carré d'Or", year: 2023, location: "Alger Centre" },
  ]
};
