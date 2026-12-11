export type Category = 'web' | 'sistemas' | 'ecommerce' | 'biometricos';

export type ProjectImage = {
  src: string;
  alt: string;
  label: string;
  aspectRatio?: string;
};

export type Project = {
  id: string;
  title: string;
  category: Category;
  status: 'production' | 'development' | 'completed';
  description: string;
  features: string[];
  url: string | null;
  color: string;
  images: ProjectImage[];
};

export const CATEGORIES: Record<Category, string> = {
  web: 'Desarrollo web',
  sistemas: 'Sistemas web',
  ecommerce: 'Tiendas online',
  biometricos: 'Control de asistencia',
};

export const STATUS = {
  production: {
    label: 'En producción',
    badgeClass: 'border-emerald-300/30 bg-emerald-400/15 text-emerald-100',
  },
  development: {
    label: 'En desarrollo',
    badgeClass: 'border-amber-300/30 bg-amber-400/15 text-amber-100',
  },
  completed: {
    label: 'Completado',
    badgeClass: 'border-sky-300/30 bg-sky-400/15 text-sky-100',
  },
} as const;

export const PROJECTS: Project[] = [
  {
    id: 'im-shop',
    title: 'IM SHOP',
    category: 'ecommerce',
    status: 'production',
    description:
      'Una plataforma de recargas digitales diseñada para ofrecer una experiencia de compra sencilla, agilizar la gestión de pedidos y centralizar las operaciones del negocio.',
    features: [
      'Catálogo de recargas digitales',
      'Integración con servicios externos',
      'Gestión y validación de pagos',
      'Notificaciones automáticas',
      'Panel administrativo privado',
      'Historial de pedidos',
    ],
    url: 'https://www.imshop.games/',
    color: '#DC2626',
    images: [
      {
        src: '/projects/im-shop/home.webp',
        alt: 'Página principal de IM SHOP',
        label: 'Página principal',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/im-shop/catalog.webp',
        alt: 'Catálogo de productos de IM SHOP',
        label: 'Catálogo de productos',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/im-shop/checkout.webp',
        alt: 'Proceso de compra de IM SHOP',
        label: 'Proceso de compra',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/im-shop/dashboard.webp',
        alt: 'Panel administrativo de IM SHOP',
        label: 'Panel administrativo',
        aspectRatio: '1920 / 900',
      },
    ],
  },
  {
    id: 'killa-digital',
    title: 'Killa Digital Workspace',
    category: 'sistemas',
    status: 'production',
    description:
      'Nuestra propia plataforma de gestión comercial, que conecta la página corporativa con un espacio de trabajo privado para centralizar clientes, solicitudes y presupuestos, con control de acceso y trazabilidad de operaciones.',
    features: [
      'Web corporativa integrada',
      'Dashboard de gestión comercial',
      'Gestión de clientes y solicitudes',
      'Seguimiento de presupuestos',
      'Acceso seguro con doble factor',
      'Historial de actividad',
    ],
    url: 'https://killa.digital/',
    color: '#7C3AED',
    images: [
      {
        src: '/projects/killa-digital/home.webp',
        alt: 'Página corporativa de Killa Digital',
        label: 'Página corporativa',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/killa-digital/dashboard.webp',
        alt: 'Dashboard de Killa Digital Workspace',
        label: 'Dashboard',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/killa-digital/pedidos.webp',
        alt: 'Gestión de solicitudes',
        label: 'Solicitudes',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/killa-digital/clientes.webp',
        alt: 'Gestión de clientes',
        label: 'Clientes',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/killa-digital/actividad.webp',
        alt: 'Historial de actividad',
        label: 'Actividad',
        aspectRatio: '1920 / 900',
      },
    ],
  },
  {
    id: 'icipro-peru',
    title: 'ICIPRO Perú',
    category: 'sistemas',
    status: 'production',
    description:
      'Portal web institucional y aula virtual diseñados para presentar programas de capacitación, facilitar la inscripción de estudiantes y centralizar el acceso a cursos, materiales y gestión académica desde un solo lugar.',
    features: [
      'Portal web institucional',
      'Catálogo de cursos y programas',
      'Aula virtual para estudiantes',
      'Gestión de usuarios y matrículas',
      'Panel administrativo académico',
      'Diseño adaptable y rápido',
    ],
    url: 'https://iciproperu.com/',
    color: '#2563EB',
    images: [
      {
        src: '/projects/icipro-peru/home.png',
        alt: 'Página principal de ICIPRO Perú',
        label: 'Página principal',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/icipro-peru/cursos.png',
        alt: 'Catálogo de cursos y programas de ICIPRO Perú',
        label: 'Cursos y programas',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/icipro-peru/nosotros.png',
        alt: 'Sección institucional Nosotros de ICIPRO Perú',
        label: 'Nosotros',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/icipro-peru/contacto.png',
        alt: 'Sección de contacto e informes de ICIPRO Perú',
        label: 'Contacto e informes',
        aspectRatio: '1920 / 900',
      },
      {
        src: '/projects/icipro-peru/dashboard.png',
        alt: 'Panel de gestión académica de ICIPRO Perú',
        label: 'Panel académico',
        aspectRatio: '1920 / 900',
      },
    ],
  },
];

export const PROJECT_INDEX = new Map(
  PROJECTS.map((project, index) => [project.id, index])
);
