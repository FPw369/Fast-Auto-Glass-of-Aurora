export const BUSINESS = {
  name: 'Fast Auto Glass',
  contactPerson: 'Mario',
  phoneDisplay: '(331) 454-1670',
  phoneHref: 'tel:+13314541670',
  whatsappNumber: '13314541670',
  email: 'FastAutoGlassAurora@gmail.com',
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

export type GalleryCategory = 'all' | 'cars' | 'trucks';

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
    photos: [3, 4, 5, 7, 9, 10, 1].map((n) => ({
      src: `/images/jobs/maserati-${n}.jpg`,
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
      { src: '/images/jobs/kenworth-3.jpg' },
      { src: '/images/commercial-truck-oswego.jpg' },
      { src: '/images/jobs/kenworth-6.jpg' },
      { src: '/images/jobs/kenworth-8.jpg' },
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
      ...[3, 4, 5, 6, 7].map((n) => ({
        src: `/images/jobs/tucson-${n}.jpg`,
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
      { src: '/images/jobs/classic-4.jpg' },
      { src: '/images/classic-car.jpg' },
      { src: '/images/urethane-prep.jpg' },
      { src: '/images/jobs/classic-3.jpg' },
      { src: '/images/jobs/classic-5.jpg' },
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
    id: 'classic-mustang',
    category: 'cars',
    coverPosition: 'center center',
    photos: [
      { src: '/images/jobs/classic-7.jpg' },
      { src: '/images/jobs/classic-8.jpg' },
      { src: '/images/jobs/classic-9.jpg' },
    ],
    en: {
      title: 'Classic Ford Mustang Convertible Soft-Top',
      caption: 'Convertible soft-top and glass work for a classic red Ford Mustang with careful trim and paint protection.',
      tag: 'Classic Convertible',
      date: 'Jun 2020',
    },
    es: {
      title: 'Ford Mustang Clásico Convertible',
      caption: 'Trabajo en capota convertible y vidrios para un Ford Mustang clásico rojo con cuidado especial de molduras y pintura.',
      tag: 'Convertible Clásico',
      date: 'Jun 2020',
    },
  },
  {
    id: 'ryder-box-truck',
    category: 'trucks',
    coverPosition: 'center center',
    photos: Array.from({ length: 4 }, (_, i) => ({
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
    photos: Array.from({ length: 6 }, (_, i) => ({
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
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
