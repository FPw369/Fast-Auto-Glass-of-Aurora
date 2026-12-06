export const BUSINESS = {
  name: 'Fast Auto Glass',
  contactPerson: 'Mario',
  phoneDisplay: '(331) 454-1670',
  phoneHref: 'tel:+13314541670',
  whatsappNumber: '13314541670',
  email: 'queca8894@gmail.com',
  facebookUrl: 'https://www.facebook.com/fastautoglass1066/',
  location: 'Aurora, IL',
  sinceYear: '2016',
  serviceAreas: [
    'Aurora',
    'Oswego',
    'Naperville',
    'Montgomery',
    'North Aurora',
    'Sugar Grove',
    'Plainfield',
    'Bolingbrook',
    'Batavia',
    'Joliet',
    'Yorkville',
    'Geneva',
  ],
} as const;

export type GalleryCategory = 'all' | 'cars' | 'trucks' | 'mobile';

export interface GalleryItem {
  id: string;
  src: string;
  category: Exclude<GalleryCategory, 'all'>;
  objectPosition?: string;
  en: {
    title: string;
    caption: string;
    tag: string;
  };
  es: {
    title: string;
    caption: string;
    tag: string;
  };
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'trackhawk-finished',
    src: '/images/trackhawk-finished.jpg',
    category: 'cars',
    objectPosition: 'center center',
    en: {
      title: '2019 Jeep Grand Cherokee Trackhawk',
      caption: 'Completed mobile windshield installation right alongside our white Ford Transit service van.',
      tag: 'SUV / Performance',
    },
    es: {
      title: 'Jeep Grand Cherokee Trackhawk 2019',
      caption: 'Instalación de parabrisas a domicilio terminada junto a nuestra camioneta de servicio móvil.',
      tag: 'SUV / Deportivo',
    },
  },
  {
    id: 'hero-golf-r',
    src: '/images/hero-golf-r.jpg',
    category: 'cars',
    objectPosition: 'center 35%',
    en: {
      title: 'Volkswagen Golf R Windshield Prep',
      caption: 'Careful frame preparation and urethane application before setting a brand-new windshield.',
      tag: 'Car Windshield',
    },
    es: {
      title: 'Preparación de Parabrisas — VW Golf R',
      caption: 'Preparación cuidadosa del marco y aplicación de uretano antes de instalar el parabrisas nuevo.',
      tag: 'Parabrisas de Auto',
    },
  },
  {
    id: 'semi-truck-snow',
    src: '/images/semi-truck-snow.jpg',
    category: 'trucks',
    objectPosition: 'center 35%',
    en: {
      title: 'Volvo Semi-Truck — Winter Mobile Service',
      caption: 'On-site commercial semi-truck windshield installation in Illinois snow. Rain, sun, or snow — we get it done.',
      tag: 'Semi-Truck',
    },
    es: {
      title: 'Tráiler Volvo — Servicio en Invierno',
      caption: 'Instalación de parabrisas para tráiler comercial en la nieve. Trabajando con lluvia, sol o nieve.',
      tag: 'Tráiler / Camión',
    },
  },
  {
    id: 'commercial-truck-oswego',
    src: '/images/commercial-truck-oswego.jpg',
    category: 'trucks',
    objectPosition: 'center 30%',
    en: {
      title: 'Commercial Fleet Truck — Oswego, IL',
      caption: 'On-site mobile glass replacement for heavy commercial trucks and local transport fleets.',
      tag: 'Commercial Fleet',
    },
    es: {
      title: 'Camión Comercial — Oswego, IL',
      caption: 'Reemplazo móvil de parabrisas en sitio para camiones pesados y flotillas comerciales.',
      tag: 'Flotilla Comercial',
    },
  },
  {
    id: 'tucson-roof',
    src: '/images/tucson-roof.jpg',
    category: 'cars',
    objectPosition: 'center 25%',
    en: {
      title: 'Hyundai Tucson Panoramic Roof Glass',
      caption: 'Mario installing and sealing a panoramic roof assembly inside our Aurora service bay.',
      tag: 'Panoramic Roof',
    },
    es: {
      title: 'Techo Panorámico — Hyundai Tucson',
      caption: 'Mario instalando y sellando un techo panorámico en nuestro taller en Aurora.',
      tag: 'Techo Panorámico',
    },
  },
  {
    id: 'classic-car',
    src: '/images/classic-car.jpg',
    category: 'cars',
    objectPosition: 'center center',
    en: {
      title: 'Classic Coupe Windshield Install',
      caption: 'Precision handling with heavy-duty suction tools for vintage and specialty vehicles.',
      tag: 'Classic Car',
    },
    es: {
      title: 'Instalación en Auto Clásico',
      caption: 'Manejo de precisión con herramientas profesionales para vehículos clásicos y especiales.',
      tag: 'Auto Clásico',
    },
  },
  {
    id: 'trackhawk-progress',
    src: '/images/trackhawk-progress.jpg',
    category: 'mobile',
    objectPosition: 'center center',
    en: {
      title: 'Fully Stocked Mobile Service Van',
      caption: 'Our mobile units arrive ready with glass racks, professional tools, and OEM-grade adhesives.',
      tag: 'Mobile Service',
    },
    es: {
      title: 'Unidad Móvil Totalmente Equipada',
      caption: 'Nuestras camionetas llegan listas con cristales, herramientas profesionales y selladores de alta calidad.',
      tag: 'Servicio a Domicilio',
    },
  },
  {
    id: 'urethane-prep',
    src: '/images/urethane-prep.jpg',
    category: 'mobile',
    objectPosition: 'center 25%',
    en: {
      title: 'Precision Urethane Sealing',
      caption: 'Even, factory-spec adhesive bead application on a dedicated glass stand for a watertight seal.',
      tag: 'Craftsmanship',
    },
    es: {
      title: 'Sellado de Precisión con Uretano',
      caption: 'Aplicación uniforme de adhesivo profesional sobre soporte de vidrio para un sello hermético.',
      tag: 'Calidad de Instalación',
    },
  },
  {
    id: 'mario-van',
    src: '/images/mario-van.jpg',
    category: 'mobile',
    objectPosition: 'center 35%',
    en: {
      title: 'Mario & Our Blue Mobile Service Van',
      caption: 'Serving Aurora and nearby suburbs since 2016. Call or text Mario directly at (331) 454-1670.',
      tag: 'Meet Mario',
    },
    es: {
      title: 'Mario y Nuestra Camioneta Azul Móvil',
      caption: 'Sirviendo a Aurora y áreas cercanas desde 2016. Llame o envíe mensaje directo a Mario al (331) 454-1670.',
      tag: 'Conoce a Mario',
    },
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
