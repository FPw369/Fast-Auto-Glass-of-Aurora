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

export interface GalleryPhoto {
  src: string;
  objectPosition?: string;
}

export interface GalleryJobGroup {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  coverPosition?: string;
  photos: GalleryPhoto[];
  en: {
    title: string;
    caption: string;
    tag: string;
    date: string;
  };
  es: {
    title: string;
    caption: string;
    tag: string;
    date: string;
  };
}

export const GALLERY_GROUPS: GalleryJobGroup[] = [
  {
    id: 'trackhawk',
    category: 'cars',
    coverPosition: 'center center',
    photos: [
      { src: '/images/trackhawk-finished.jpg' },
      { src: '/images/trackhawk-progress.jpg' },
    ],
    en: {
      title: '2019 Jeep Grand Cherokee Trackhawk',
      caption: 'Completed mobile windshield replacement right alongside our white Ford Transit service van.',
      tag: 'SUV / Performance',
      date: 'Nov 2022',
    },
    es: {
      title: 'Jeep Grand Cherokee Trackhawk 2019',
      caption: 'Reemplazo de parabrisas a domicilio junto a nuestra camioneta de servicio móvil.',
      tag: 'SUV / Deportivo',
      date: 'Nov 2022',
    },
  },
  {
    id: 'maserati-ghibli',
    category: 'cars',
    coverPosition: 'center center',
    photos: Array.from({ length: 11 }, (_, i) => ({
      src: `/images/jobs/maserati-${i + 1}.jpg`,
    })),
    en: {
      title: 'Maserati Ghibli Windshield Replacement',
      caption: 'Full in-shop windshield removal, frame prep, and precision installation on a dark gray Maserati Ghibli.',
      tag: 'Luxury Sedan',
      date: 'Jun 2018',
    },
    es: {
      title: 'Parabrisas de Maserati Ghibli',
      caption: 'Retiro completo, preparación del marco e instalación de precisión en nuestro taller para un Maserati Ghibli.',
      tag: 'Auto de Lujo',
      date: 'Jun 2018',
    },
  },
  {
    id: 'kenworth-semi',
    category: 'trucks',
    coverPosition: 'center 30%',
    photos: [
      { src: '/images/commercial-truck-oswego.jpg' },
      ...Array.from({ length: 7 }, (_, i) => ({
        src: `/images/jobs/kenworth-${i + 2}.jpg`,
      })),
    ],
    en: {
      title: 'Kenworth Commercial Semi-Truck',
      caption: 'On-site mobile windshield replacement for a white Kenworth tractor-trailer fleet in the Aurora / Oswego area.',
      tag: 'Semi-Truck / Fleet',
      date: 'Mar 2020',
    },
    es: {
      title: 'Tráiler Comercial Kenworth',
      caption: 'Reemplazo móvil en sitio para un tráiler Kenworth de flotilla comercial en el área de Aurora / Oswego.',
      tag: 'Tráiler / Flotilla',
      date: 'Mar 2020',
    },
  },
  {
    id: 'tucson-panoramic',
    category: 'cars',
    coverPosition: 'center 25%',
    photos: [
      { src: '/images/tucson-roof.jpg' },
      ...Array.from({ length: 6 }, (_, i) => ({
        src: `/images/jobs/tucson-${i + 2}.jpg`,
      })),
    ],
    en: {
      title: 'Hyundai Tucson Panoramic Roof Glass',
      caption: 'Step-by-step removal, cleaning, and watertight sealing of a panoramic sunroof assembly in our Aurora shop.',
      tag: 'Panoramic Roof',
      date: 'Dec 2020',
    },
    es: {
      title: 'Techo Panorámico — Hyundai Tucson',
      caption: 'Retiro, limpieza y sellado hermético paso a paso de un techo panorámico en nuestro taller en Aurora.',
      tag: 'Techo Panorámico',
      date: 'Dic 2020',
    },
  },
  {
    id: 'classic-coupe',
    category: 'cars',
    coverPosition: 'center center',
    photos: [
      { src: '/images/classic-car.jpg' },
      { src: '/images/urethane-prep.jpg' },
      ...Array.from({ length: 7 }, (_, i) => ({
        src: `/images/jobs/classic-${i + 3}.jpg`,
      })),
    ],
    en: {
      title: 'Burgundy Classic Coupe Glass Install',
      caption: 'Careful molding, urethane bead prep, and precision suction-cup placement for a vintage coupe.',
      tag: 'Classic Car',
      date: 'Jun 2020',
    },
    es: {
      title: 'Instalación en Auto Clásico',
      caption: 'Preparación cuidadosa de molduras, uretano y colocación de precisión para un auto clásico.',
      tag: 'Auto Clásico',
      date: 'Jun 2020',
    },
  },
  {
    id: 'ryder-box-truck',
    category: 'trucks',
    coverPosition: 'center center',
    photos: Array.from({ length: 5 }, (_, i) => ({
      src: `/images/jobs/ryder-${i + 1}.jpg`,
    })),
    en: {
      title: 'Ryder Commercial Box Truck',
      caption: 'Commercial cabover box truck windshield replacement completed on-site to keep deliveries moving.',
      tag: 'Box Truck',
      date: 'Sep 2019',
    },
    es: {
      title: 'Camión Comercial Ryder',
      caption: 'Cambio de parabrisas en sitio para camión comercial de carga para evitar retrasos en sus entregas.',
      tag: 'Camión de Carga',
      date: 'Sep 2019',
    },
  },
  {
    id: 'chevy-blazer',
    category: 'cars',
    coverPosition: 'center center',
    photos: Array.from({ length: 7 }, (_, i) => ({
      src: `/images/jobs/blazer-${i + 1}.jpg`,
    })),
    en: {
      title: 'Chevrolet Blazer Rear & Side Glass',
      caption: 'Mobile rear liftgate and quarter-glass cleanup and replacement right on the customer’s property.',
      tag: 'Rear & Side Glass',
      date: 'Nov 2017',
    },
    es: {
      title: 'Vidrio Trasero y Lateral — Chevy Blazer',
      caption: 'Limpieza y reemplazo móvil de vidrio trasero y lateral directamente en la propiedad del cliente.',
      tag: 'Vidrio Trasero / Lateral',
      date: 'Nov 2017',
    },
  },
  {
    id: 'volvo-semi-snow',
    category: 'trucks',
    coverPosition: 'center 35%',
    photos: [
      { src: '/images/semi-truck-snow.jpg' },
      { src: '/images/jobs/semi-snow-2.jpg' },
    ],
    en: {
      title: 'Volvo Semi-Truck — Winter Snow Service',
      caption: 'On-site semi-truck windshield installation in Illinois winter snow. Rain, sun, or snow — we show up.',
      tag: 'Winter Mobile',
      date: 'Feb 2021',
    },
    es: {
      title: 'Tráiler Volvo — Servicio en Nieve',
      caption: 'Instalación de parabrisas para tráiler en plena nieve. Trabajando con lluvia, sol o nieve.',
      tag: 'Móvil en Invierno',
      date: 'Feb 2021',
    },
  },
  {
    id: 'golf-r-and-vans',
    category: 'mobile',
    coverPosition: 'center 35%',
    photos: [
      { src: '/images/hero-golf-r.jpg' },
      { src: '/images/mario-van.jpg' },
    ],
    en: {
      title: 'VW Golf R & Fast Auto Glass Mobile Fleet',
      caption: 'Precision urethane prep on a Volkswagen Golf R plus Mario with our signature blue mobile service van.',
      tag: 'Mobile Service',
      date: 'Sep 2022',
    },
    es: {
      title: 'VW Golf R y Unidades Móviles',
      caption: 'Preparación de uretano en un Volkswagen Golf R y Mario junto a nuestra camioneta azul de servicio.',
      tag: 'Servicio a Domicilio',
      date: 'Sep 2022',
    },
  },
  {
    id: 'winter-lot-prep',
    category: 'mobile',
    coverPosition: 'center 25%',
    photos: [
      { src: '/images/jobs/winter-prep-1.jpg' },
      { src: '/images/jobs/winter-prep-2.jpg' },
    ],
    en: {
      title: 'On-Site Mobile Glass Prep',
      caption: 'Portable glass stand setup outdoors in winter so every replacement windshield is prepped cleanly.',
      tag: 'Mobile Prep',
      date: 'Dec 2016',
    },
    es: {
      title: 'Preparación Móvil en Sitio',
      caption: 'Mesa portátil para preparar cada parabrisas nuevo con limpieza y precisión directamente en su ubicación.',
      tag: 'Preparación Móvil',
      date: 'Dic 2016',
    },
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
